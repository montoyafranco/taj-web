#!/usr/bin/env python3
"""
Multi-viewport visual, layout, asset, anchor and interactive E2E audit
for taj-web (dist/ served via astro preview).

Usage:
  python3 scripts/viewport-audit.py
  python3 scripts/viewport-audit.py --base-url http://127.0.0.1:4321
"""

from __future__ import annotations

import argparse
import os
import signal
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dist"
DEFAULT_PORT = 4321
VIEWPORTS = [
    (375, 812),
    (390, 844),
    (768, 1024),
    (1280, 800),
    (1440, 900),
]


def discover_routes() -> list[str]:
    if not DIST_DIR.exists():
        raise FileNotFoundError("dist/ not found. Run `npm run build` first.")
    routes: list[str] = []
    for html_file in sorted(DIST_DIR.rglob("*.html")):
        rel = html_file.relative_to(DIST_DIR).as_posix()
        route = "/" + rel[:-5]
        if route == "/index":
            route = "/"
        routes.append(route)
    return routes


def wait_for_server(base_url: str, timeout_s: float = 20.0) -> None:
    deadline = time.time() + timeout_s
    last_err = None
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(base_url, timeout=2) as resp:
                if resp.status < 500:
                    return
        except Exception as exc:  # pragma: no cover
            last_err = exc
            time.sleep(0.25)
    raise RuntimeError(f"Preview server did not start at {base_url}: {last_err}")


def start_preview_server(port: int) -> subprocess.Popen[bytes]:
    cmd = ["npx", "astro", "preview", "--host", "127.0.0.1", "--port", str(port)]
    proc = subprocess.Popen(
        cmd,
        cwd=str(ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        preexec_fn=os.setsid,
    )
    wait_for_server(f"http://127.0.0.1:{port}/")
    return proc


def stop_preview_server(proc: subprocess.Popen[bytes]) -> None:
    try:
        os.killpg(os.getpgid(proc.pid), signal.SIGTERM)
        proc.wait(timeout=5)
    except Exception:
        try:
            os.killpg(os.getpgid(proc.pid), signal.SIGKILL)
        except Exception:
            pass


def audit_page_viewport(page, base_url: str, route: str, width: int, height: int) -> list[str]:
    issues: list[str] = []
    console_errors: list[str] = []
    page_errors: list[str] = []
    bad_local_responses: list[str] = []

    def on_console(msg):
        if msg.type == "error":
            text = msg.text
            # Ignore expected 404 resource log strictly for /404 document load
            if route == "/404" and "status of 404" in text:
                return
            console_errors.append(text)

    def on_pageerror(err):
        page_errors.append(str(err))

    def on_response(resp):
        if resp.status >= 400 and base_url in resp.url:
            if route == "/404" and resp.url.rstrip("/") == f"{base_url.rstrip('/')}/404":
                return
            if "/_vercel/insights/" in resp.url:
                return
            bad_local_responses.append(f"{resp.status} {resp.url}")

    page.on("console", on_console)
    page.on("pageerror", on_pageerror)
    page.on("response", on_response)

    try:
        page.set_viewport_size({"width": width, "height": height})
        url = f"{base_url.rstrip('/')}{route}"
        resp = page.goto(url, wait_until="networkidle", timeout=20000)
        if resp is None:
            issues.append(f"{route} @{width}x{height}: no HTTP response")
            return issues
        if route == "/404":
            if resp.status not in (200, 404):
                issues.append(f"{route} @{width}x{height}: unexpected status {resp.status}")
        elif resp.status != 200:
            issues.append(f"{route} @{width}x{height}: HTTP {resp.status}")

        # Let layout & client scripts settle (lazy images scrolled in)
        page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")

        # Scroll down and back up to trigger lazy-loaded images
        img_check = page.evaluate(
            """async () => {
                const imgs = Array.from(document.querySelectorAll('img'));
                for (const img of imgs) {
                    img.scrollIntoView({ behavior: 'instant', block: 'center' });
                    if (!img.complete) {
                        await new Promise((resolve) => {
                            img.addEventListener('load', resolve, { once: true });
                            img.addEventListener('error', resolve, { once: true });
                            setTimeout(resolve, 4000);
                        });
                    }
                }
                window.scrollTo({ top: 0, behavior: 'instant' });
                return imgs
                    .filter((img) => !img.complete || img.naturalWidth === 0)
                    .map((img) => img.getAttribute('src') || img.alt || '<img without src>');
            }"""
        )
        for bad_img in img_check:
            issues.append(f"{route} @{width}x{height}: broken image '{bad_img}'")

        # Overflow check + offenders
        overflow = page.evaluate(
            """() => {
                const docW = document.documentElement.scrollWidth;
                const winW = window.innerWidth;
                if (docW <= winW) return { docW, winW, offenders: [] };
                const offenders = [];
                for (const el of document.querySelectorAll('body *')) {
                    const rect = el.getBoundingClientRect();
                    if (rect.width > 0 && rect.right > winW + 1) {
                        const style = getComputedStyle(el);
                        if (style.position === 'fixed') continue;
                        offenders.push({
                            tag: el.tagName.toLowerCase(),
                            id: el.id || '',
                            cls: (el.className || '').toString().slice(0, 60),
                            right: Math.round(rect.right),
                            winW,
                        });
                        if (offenders.length >= 5) break;
                    }
                }
                return { docW, winW, offenders };
            }"""
        )
        if overflow["docW"] > overflow["winW"]:
            issues.append(
                f"{route} @{width}x{height}: horizontal overflow {overflow['docW']}px > {overflow['winW']}px "
                f"offenders={overflow['offenders']}"
            )

        # Mobile table cards checks
        if width in (375, 390):
            table_issues = page.evaluate(
                """() => {
                    const errs = [];
                    const cells = document.querySelectorAll('.guide-table.guide-table-cards tbody td');
                    for (const td of cells) {
                        const cs = getComputedStyle(td);
                        if (cs.display !== 'block') {
                            errs.push(`td display=${cs.display}`);
                            break;
                        }
                        if (td.hasAttribute('data-label')) {
                            const bs = getComputedStyle(td, '::before');
                            const mb = parseFloat(bs.marginBottom || '0');
                            if (bs.content !== 'none' && mb < 3.9) {
                                errs.push(`td::before margin-bottom=${bs.marginBottom}`);
                                break;
                            }
                        }
                    }
                    return errs;
                }"""
            )
            for err in table_issues:
                issues.append(f"{route} @{width}x{height}: table card issue ({err})")

        # Desktop 2-column table clipping check on /impuestos and /presupuesto
        if width in (1280, 1440) and route in ("/impuestos", "/presupuesto"):
            dt_issues = page.evaluate(
                """() => {
                    const errs = [];
                    for (const grid of document.querySelectorAll('.grid.md\\\\:grid-cols-2, .grid.lg\\\\:grid-cols-2')) {
                        for (const wrap of grid.querySelectorAll('.guide-table-wrap')) {
                            const tbl = wrap.querySelector('table');
                            if (tbl && tbl.scrollWidth > wrap.clientWidth + 2) {
                                errs.push(`2-col table scrollWidth=${tbl.scrollWidth} > wrap=${wrap.clientWidth}`);
                            }
                        }
                    }
                    return errs;
                }"""
            )
            for err in dt_issues:
                issues.append(f"{route} @{width}x{height}: {err}")

        # Laptop 1280x800 desktop sidebar check (no horizontal overflow / double scrollbars)
        if width == 1280 and height == 800:
            sidebar_issues = page.evaluate(
                """() => {
                    const errs = [];
                    const aside = document.querySelector('aside[data-guide-desktop-toc]');
                    if (!aside) return errs;
                    if (aside.scrollWidth > aside.clientWidth + 2) {
                        errs.push(`sidebar horizontal overflow ${aside.scrollWidth} > ${aside.clientWidth}`);
                    }
                    const scrollables = Array.from(aside.querySelectorAll('*')).filter((el) => {
                        const cs = getComputedStyle(el);
                        const hasOverflowY = cs.overflowY === 'auto' || cs.overflowY === 'scroll';
                        return hasOverflowY && el.scrollHeight > el.clientHeight + 2;
                    });
                    if (scrollables.length > 1) {
                        errs.push(`sidebar nested double scrollbar count=${scrollables.length}`);
                    }
                    return errs;
                }"""
            )
            for err in sidebar_issues:
                issues.append(f"{route} @{width}x{height}: {err}")

        # CountryVisaSelector TOC exclusion check on /working-holiday-japon
        if route == "/working-holiday-japon" and width in (390, 1280):
            toc_leak = page.evaluate(
                """() => {
                    const selectorHeading = document.querySelector('#selector-pais h2');
                    if (!selectorHeading) return '';
                    const text = selectorHeading.textContent.trim();
                    const tocLinks = Array.from(document.querySelectorAll('[data-toc-list] a, [data-desktop-toc-list] a, [data-mobile-toc-list] a, #guideMobileTocDrawer a'));
                    const leaked = tocLinks.find((a) => a.textContent.trim().includes(text) || a.getAttribute('href') === '#selector-pais');
                    return leaked ? leaked.textContent.trim() : '';
                }"""
            )
            if toc_leak:
                issues.append(f"{route} @{width}x{height}: CountryVisaSelector h2 leaked into TOC: '{toc_leak}'")

        for blr in bad_local_responses:
            issues.append(f"{route} @{width}x{height}: bad local response: {blr}")
        for ce in console_errors:
            issues.append(f"{route} @{width}x{height}: console.error: {ce}")
        for pe in page_errors:
            issues.append(f"{route} @{width}x{height}: pageerror: {pe}")
    finally:
        page.remove_listener("console", on_console)
        page.remove_listener("pageerror", on_pageerror)
        page.remove_listener("response", on_response)

    return issues


def run_anchor_checks(page, base_url: str) -> tuple[list[str], list[str]]:
    issues: list[str] = []
    passed: list[str] = []
    page.set_viewport_size({"width": 390, "height": 844})

    for target in ["/primeros-tramites-japon#banco", "/impuestos#nenkin-exencion"]:
        page.goto(f"{base_url.rstrip('/')}{target}", wait_until="networkidle", timeout=20000)
        hash_id = target.split("#")[1]
        res = page.evaluate(
            """(id) => {
                const el = document.getElementById(id);
                const tocWrap = document.getElementById('guideMobileTocWrap');
                if (!el) return { ok: false, reason: 'missing target element' };
                el.scrollIntoView({ behavior: 'instant', block: 'start' });
                const rect = el.getBoundingClientRect();
                const tocBottom = tocWrap ? tocWrap.getBoundingClientRect().bottom : 64;
                return {
                    ok: rect.top >= tocBottom - 2,
                    rectTop: Math.round(rect.top),
                    tocBottom: Math.round(tocBottom),
                };
            }""",
            hash_id,
        )
        if not res["ok"]:
            issues.append(f"Anchor {target} @390x844 occluded: rectTop={res.get('rectTop')} < tocBottom={res.get('tocBottom')}")
        else:
            passed.append(f"Anchor {target} @390x844 clear (rectTop={res['rectTop']}px >= headerBottom={res['tocBottom']}px)")
    return passed, issues


def run_e2e_checks(browser, base_url: str) -> tuple[list[str], list[str]]:
    issues: list[str] = []
    passed: list[str] = []
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    ctx.route(
        "**/_vercel/insights/*",
        lambda route: route.fulfill(status=200, content_type="application/javascript", body=""),
    )
    ctx.route(
        "https://www.googletagmanager.com/gtag/js*",
        lambda route: route.fulfill(status=200, content_type="application/javascript", body=""),
    )
    page = ctx.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"console.error: {m.text}") if m.type == "error" else None)

    try:
        # 1. Home: CookieBanner + CountrySwitcher + Mobile Hamburger
        page.goto(f"{base_url}/", wait_until="networkidle")
        banner = page.locator("#taj-cookie-banner")
        if banner.count() == 0 or not banner.is_visible():
            issues.append("E2E Home: #taj-cookie-banner was not visible on clean context")
        else:
            deny_btn = banner.locator("[data-cookie-action='denied']")
            deny_btn.click()
            page.wait_for_timeout(200)
            consent_after_deny = page.evaluate("() => window.localStorage.getItem('taj_cookie_consent')")
            if banner.is_visible() or consent_after_deny != "denied":
                issues.append(f"E2E Home: CookieBanner deny failed (visible={banner.is_visible()}, storage={consent_after_deny})")
            else:
                # Re-open cookie banner via footer prefs button & accept
                prefs_btn = page.locator("[data-cookie-preferences]").first
                prefs_btn.scroll_into_view_if_needed()
                prefs_btn.click()
                page.wait_for_timeout(200)
                if not banner.is_visible():
                    issues.append("E2E Home: CookieBanner did not re-open via footer preferences button")
                else:
                    banner.locator("[data-cookie-action='granted']").click()
                    page.wait_for_timeout(200)
                    consent_after_grant = page.evaluate("() => window.localStorage.getItem('taj_cookie_consent')")
                    if banner.is_visible() or consent_after_grant != "granted":
                        issues.append(f"E2E Home: CookieBanner grant failed (visible={banner.is_visible()}, storage={consent_after_grant})")
                    else:
                        passed.append("E2E Home: CookieBanner deny -> reopen -> accept verified with localStorage")

        # CountrySwitcher on Home
        page.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
        badge = page.locator("#homeCountryBadge")
        if badge.count() > 0:
            badge.click()
            page.wait_for_timeout(250)
            chile_opt = page.locator("[data-country-option='CL'], button:has-text('Chile')").first
            if chile_opt.count() > 0:
                chile_opt.click()
                page.wait_for_timeout(250)
                name_text = page.locator("[data-home-badge-name]").inner_text().strip()
                if "Chile" in name_text:
                    passed.append("E2E Home: CountrySwitcher updated badge to Chile")
                else:
                    issues.append(f"E2E Home: CountrySwitcher expected Chile, got '{name_text}'")
            else:
                issues.append("E2E Home: CountrySwitcher Chile option not found")

        # Home mobile menu at 375x812
        page.set_viewport_size({"width": 375, "height": 812})
        page.wait_for_timeout(150)
        nav_toggle = page.locator("#navToggle")
        nav_links = page.locator("#navLinks")
        nav_toggle.click()
        page.wait_for_timeout(200)
        if nav_toggle.get_attribute("aria-expanded") != "true" or not nav_links.is_visible():
            issues.append("E2E Home @375: mobile menu did not open")
        else:
            nav_toggle.click()
            page.wait_for_timeout(200)
            if nav_toggle.get_attribute("aria-expanded") != "false":
                issues.append("E2E Home @375: mobile menu did not close")
            else:
                passed.append("E2E Home @375: mobile hamburger open/close works")

        # 2. /presupuesto calculator at 375x812 and 1280x800
        for vw, vh in [(375, 812), (1280, 800)]:
            page.set_viewport_size({"width": vw, "height": vh})
            page.goto(f"{base_url}/presupuesto", wait_until="networkidle")
            calc = page.locator("[data-budget-calc], #budgetCalc, #calculadora").first
            if calc.count() == 0:
                calc = page.locator("main")
            # Change any select/number inputs inside BudgetCalculator
            selects = calc.locator("select")
            for i in range(min(selects.count(), 3)):
                sel = selects.nth(i)
                if sel.is_visible():
                    opts = sel.locator("option").count()
                    if opts > 1:
                        sel.select_option(index=1)
                        page.wait_for_timeout(100)
            city_btns = calc.locator("[data-city], [data-budget-city]")
            if city_btns.count() > 1:
                city_btns.nth(1).click()
                page.wait_for_timeout(100)
            ranges = calc.locator("input[type='range'], input[type='number']")
            if ranges.count() > 0 and ranges.first.is_visible():
                el_type = ranges.first.get_attribute("type")
                if el_type == "number":
                    ranges.first.fill("4000")
                    ranges.first.dispatch_event("input")
                else:
                    ranges.first.evaluate("(el) => { el.value = el.max; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }")
                page.wait_for_timeout(150)
            body_text = page.locator("main").inner_text()
            if "NaN" in body_text or "undefined" in body_text:
                issues.append(f"E2E /presupuesto @{vw}x{vh}: NaN/undefined in rendered output")
            sw = page.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")
            if not sw:
                issues.append(f"E2E /presupuesto @{vw}x{vh}: horizontal overflow after calc interaction")
            else:
                passed.append(f"E2E /presupuesto @{vw}x{vh}: calc recalculates cleanly without NaN/overflow")

        # 3. /uber-eats-japon simulator
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(f"{base_url}/uber-eats-japon", wait_until="networkidle")
        sim_inputs = page.locator("main select, main input[type='range'], main input[type='number']")
        for i in range(min(sim_inputs.count(), 3)):
            inp = sim_inputs.nth(i)
            if inp.is_visible():
                tag = inp.evaluate("e => e.tagName.toLowerCase()")
                if tag == "select" and inp.locator("option").count() > 1:
                    inp.select_option(index=1)
                elif inp.get_attribute("type") == "range":
                    inp.evaluate("(el) => { el.value = Math.min(Number(el.max), Number(el.min) + (Number(el.max) - Number(el.min)) * 0.7); el.dispatchEvent(new Event('input', { bubbles: true })); }")
                elif inp.get_attribute("type") == "number":
                    inp.fill("35")
                    inp.dispatch_event("input")
                page.wait_for_timeout(100)
        mode_btns = page.locator("main [data-sim-mode], main [data-mode]")
        if mode_btns.count() > 1:
            mode_btns.nth(1).click()
            page.wait_for_timeout(150)
        sim_text = page.locator("main").inner_text()
        if "NaN" in sim_text or "undefined" in sim_text:
            issues.append("E2E /uber-eats-japon: NaN/undefined after simulator interaction")
        else:
            passed.append("E2E /uber-eats-japon: simulator recalculates cleanly without NaN/undefined")

        # 4. Guides: FaqAccordion + GuideMobileToc
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(f"{base_url}/primeros-tramites-japon", wait_until="networkidle")
        first_faq = page.locator("details.taj-accordion summary").first
        if first_faq.count() > 0:
            first_faq.scroll_into_view_if_needed()
            first_faq.click()
            page.wait_for_timeout(150)
            is_open = page.locator("details.taj-accordion").first.evaluate("el => el.hasAttribute('open')")
            first_faq.click()
            page.wait_for_timeout(150)
            is_closed = page.locator("details.taj-accordion").first.evaluate("el => !el.hasAttribute('open')")
            if is_open and is_closed:
                passed.append("E2E Guide: FaqAccordion opens and closes cleanly")
            else:
                issues.append(f"E2E Guide: FaqAccordion state failed (open={is_open}, closed={is_closed})")
        else:
            issues.append("E2E Guide: FaqAccordion not found on /primeros-tramites-japon")

        page.evaluate("() => window.scrollTo({ top: 300, behavior: 'instant' })")
        page.wait_for_timeout(100)
        toc_btn = page.locator("#guideMobileTocToggle")
        toc_drawer = page.locator("#guideMobileTocDrawer")
        if toc_btn.count() > 0 and toc_btn.is_visible():
            toc_btn.click()
            page.wait_for_timeout(200)
            if not toc_drawer.is_visible():
                issues.append("E2E Guide @390: GuideMobileToc drawer did not open")
            else:
                toc_link = toc_drawer.locator("a[href^='#']").first
                if toc_link.count() > 0:
                    toc_link.click()
                    page.wait_for_timeout(250)
                    body_ov = page.evaluate("() => getComputedStyle(document.body).overflow")
                    if toc_drawer.is_visible():
                        issues.append("E2E Guide @390: GuideMobileToc drawer stayed open after navigation")
                    elif body_ov == "hidden":
                        issues.append("E2E Guide @390: body scroll locked (overflow: hidden) after mobile TOC click")
                    else:
                        passed.append("E2E Guide @390: GuideMobileToc opens, navigates, closes and keeps body scrollable")
                else:
                    issues.append("E2E Guide @390: GuideMobileToc drawer had zero links")
        else:
            issues.append("E2E Guide @390: #guideMobileTocToggle not found/visible")

        # Also test CountryVisaSelector tab switch on /working-holiday-japon
        page.set_viewport_size({"width": 1280, "height": 800})
        page.goto(f"{base_url}/working-holiday-japon", wait_until="networkidle")
        es_tab = page.locator("#tab-espana")
        if es_tab.count() > 0:
            es_tab.click()
            page.wait_for_timeout(150)
            selected = es_tab.get_attribute("aria-selected")
            panel_visible = page.locator("#panel-espana").is_visible()
            if selected == "true" and panel_visible:
                passed.append("E2E /working-holiday-japon: CountryVisaSelector switches to España cleanly")
            else:
                issues.append(f"E2E /working-holiday-japon: CountryVisaSelector tab failed (selected={selected}, visible={panel_visible})")

        # 5. /404 navigation back to Home
        page.goto(f"{base_url}/404", wait_until="networkidle")
        home_link = page.locator("main a[href='/']").first
        if home_link.count() > 0:
            home_link.click()
            page.wait_for_load_state("networkidle")
            if page.url.rstrip("/") == base_url.rstrip("/"):
                passed.append("E2E /404: renders cleanly and navigates back to Home")
            else:
                issues.append(f"E2E /404: expected Home URL, got {page.url}")
        else:
            issues.append("E2E /404: missing link back to /")

        if errors:
            for e in errors:
                issues.append(f"E2E runtime error: {e}")
    finally:
        ctx.close()

    return passed, issues


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="", help="Existing preview server URL (optional)")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT)
    args = parser.parse_args()

    routes = discover_routes()
    server_proc = None
    base_url = args.base_url.rstrip("/") or f"http://127.0.0.1:{args.port}"

    try:
        if not args.base_url:
            server_proc = start_preview_server(args.port)

        chrome_path = "/usr/bin/google-chrome"
        launch_kwargs = {"headless": True}
        if os.path.exists(chrome_path):
            launch_kwargs["executable_path"] = chrome_path

        all_issues: list[str] = []
        total_combos = 0

        with sync_playwright() as p:
            browser = p.chromium.launch(**launch_kwargs)
            try:
                ctx = browser.new_context()
                ctx.route(
                    "**/_vercel/insights/*",
                    lambda route: route.fulfill(status=200, content_type="application/javascript", body=""),
                )
                page = ctx.new_page()
                for route in routes:
                    for vw, vh in VIEWPORTS:
                        total_combos += 1
                        all_issues.extend(audit_page_viewport(page, base_url, route, vw, vh))

                anchor_passed, anchor_issues = run_anchor_checks(page, base_url)
                all_issues.extend(anchor_issues)
                ctx.close()

                e2e_passed, e2e_issues = run_e2e_checks(browser, base_url)
                all_issues.extend(e2e_issues)
            finally:
                browser.close()

        print(f"VIEWPORT AUDIT: checked {len(routes)} routes x {len(VIEWPORTS)} viewports = {total_combos} combinations")
        for msg in anchor_passed:
            print(f"  PASS {msg}")
        for msg in e2e_passed:
            print(f"  PASS {msg}")

        if all_issues:
            print(f"\nFAIL: {len(all_issues)} issue(s) found:")
            for iss in all_issues:
                print(f"  - {iss}")
            return 1

        print("\nVIEWPORT AUDIT OK: 0 failures across all 150 route/viewport combinations + anchors + E2E.")
        return 0
    finally:
        if server_proc is not None:
            stop_preview_server(server_proc)


if __name__ == "__main__":
    sys.exit(main())
