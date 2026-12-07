"""Homepage browser regression. Uses its own tab on the specified Chrome CDP port.

Start an isolated Chrome with --remote-debugging-port=19439, start the site, then:
uv run --with websocket-client python scripts/check-home-browser.py --output E:/tmp/pi-home-check
Only the temporary tab created by this check is closed.
"""
import argparse
import base64
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path
import websocket

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:18468/')
parser.add_argument('--cdp-port', type=int, default=19439)
parser.add_argument('--output', type=Path, required=True)
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
endpoint = f'http://127.0.0.1:{args.cdp_port}'
request = urllib.request.Request(endpoint + '/json/new?about:blank', method='PUT')
page = json.load(urllib.request.urlopen(request))
connection = websocket.create_connection(page['webSocketDebuggerUrl'], suppress_origin=True, timeout=30)
sequence = 0
reports = []
events = []

def call(method, params=None):
    global sequence
    sequence += 1
    connection.send(json.dumps({'id': sequence, 'method': method, 'params': params or {}}))
    while True:
        response = json.loads(connection.recv())
        if response.get('id') == sequence:
            if 'error' in response:
                raise RuntimeError(response['error'])
            return response.get('result', {})
        if 'method' in response:
            events.append(response)

def evaluate(expression):
    result = call('Runtime.evaluate', {'expression': expression, 'awaitPromise': True, 'returnByValue': True})
    if 'exceptionDetails' in result:
        raise RuntimeError(result['exceptionDetails'])
    return result['result'].get('value')

def wait(expression, seconds=12):
    until = time.monotonic() + seconds
    while time.monotonic() < until:
        try:
            if evaluate('Boolean(' + expression + ')'):
                return
        except RuntimeError:
            # Navigation can replace the execution context between two polls.
            pass
        time.sleep(.06)
    raise TimeoutError(expression)

def check(name, value, detail=None):
    reports.append({'check': name, 'pass': bool(value), **({'detail': detail} if detail else {})})

def viewport(width, height=1000):
    call('Emulation.setDeviceMetricsOverride', {'width': width, 'height': height, 'deviceScaleFactor': 1, 'mobile': width < 600})

def navigate(url):
    response = call('Page.navigate', {'url': url})
    if response.get('errorText'):
        raise RuntimeError(response['errorText'])
    wait("document.documentElement.classList.contains('js-ready')")

def screenshot(name, full=False):
    evaluate("document.fonts.ready")
    params = {'format': 'png', 'captureBeyondViewport': full}
    if full:
        size = evaluate('({width:innerWidth,height:document.documentElement.scrollHeight})')
        params['clip'] = {'x': 0, 'y': 0, **size, 'scale': 1}
    image = call('Page.captureScreenshot', params)
    (args.output / name).write_bytes(base64.b64decode(image['data']))

def press(key, code=None, virtual=None, modifiers=0):
    params = {'key': key, 'code': code or key, 'modifiers': modifiers}
    if virtual:
        params['windowsVirtualKeyCode'] = virtual
    call('Input.dispatchKeyEvent', {'type': 'keyDown', **params})
    call('Input.dispatchKeyEvent', {'type': 'keyUp', **params})

def search(query):
    evaluate("(() => {const input=document.getElementById('global-search-input');input.value=" + json.dumps(query) + ";input.dispatchEvent(new Event('input',{bubbles:true}));})()")
    wait("document.getElementById('global-search-results').getAttribute('aria-busy')!=='true'")

try:
    call('Page.enable')
    call('Runtime.enable')
    call('Network.enable')
    viewport(1440)
    navigate(args.url)
    check('initial load: documentation is lazy', not any(event['method'] == 'Network.requestWillBeSent' and 'docs-data.js' in event['params']['request']['url'] for event in events))
    check('production page: no concept controls', evaluate("!document.querySelector('.prototype-dock') && !document.body.dataset.variant"))
    check('production page: metadata version', evaluate("/^v\\d+\\.\\d+\\.\\d+/.test(document.querySelector('[data-version]').textContent)"))
    evaluate("if(document.documentElement.lang==='en')document.querySelector('[data-language-toggle]').click();document.querySelectorAll('img').forEach(e=>e.loading='eager')")
    wait("[...document.images].filter(e=>e.getAttribute('src')).every(e=>e.complete&&e.naturalWidth>0)")
    check('product screenshots: available and described', evaluate("[...document.images].filter(e=>e.getAttribute('src')).every(e=>e.complete&&e.naturalWidth>0&&e.hasAttribute('alt'))"))
    check('legacy incoming anchors', evaluate("['top','overview','workspace','cockpit','collaboration','modes','features','plugins','themes','guide','install','deploy'].every(id=>!!document.getElementById(id))"))
    check('links: no empty targets', evaluate("[...document.querySelectorAll('a[href]')].every(a=>a.getAttribute('href') && a.getAttribute('href')!=='#' && !a.getAttribute('href').startsWith('javascript:'))"))
    missing = []
    for href in set(evaluate("[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))")):
        if href.startswith(('https:', 'http:', '#', 'mailto:')):
            continue
        destination = urllib.parse.urldefrag(urllib.parse.urljoin(args.url, href))[0]
        try:
            with urllib.request.urlopen(destination, timeout=5) as response:
                if response.status != 200:
                    missing.append(href)
        except Exception:
            missing.append(href)
    check('links: local destinations', not missing, missing)
    tab_checks = evaluate('''(() => { const out=[]; for(const group of document.querySelectorAll('[data-tabs]')){const tabs=[...group.querySelectorAll('[data-tab]')];if(tabs.length<2)continue;tabs.at(-1).click();const visible=[...group.querySelectorAll('[data-panel]')].filter(e=>!e.hidden);out.push(visible.length===1 && visible[0].dataset.panel===tabs.at(-1).dataset.tab);tabs[0].focus();tabs[0].dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));out.push(document.activeElement===tabs.at(-1) && tabs.at(-1).getAttribute('aria-selected')==='true');tabs[0].click();}return out;})()''')
    check('product and mode tabs: mouse and keyboard', bool(tab_checks) and all(tab_checks), tab_checks)
    evaluate("document.querySelector('[data-studio-open-media]').focus();document.querySelector('[data-studio-open-media]').click()")
    wait("document.querySelector('[data-studio-media-dialog]').open")
    check('screenshot viewer: original size', evaluate("const toggle=document.querySelector('[data-studio-size-toggle]');const before=toggle.getAttribute('aria-pressed');toggle.click();toggle.getAttribute('aria-pressed')!==before"))
    press('Escape', virtual=27)
    check('screenshot viewer: Escape and focus return', evaluate("!document.querySelector('[data-studio-media-dialog]').open && document.activeElement.hasAttribute('data-studio-open-media')"))
    for language in ['zh', 'en']:
        if evaluate('document.documentElement.lang') != ('zh-CN' if language == 'zh' else 'en'):
            evaluate("document.querySelector('[data-language-toggle]').click()")
        check('language: ' + language, evaluate("document.documentElement.lang==='" + ('zh-CN' if language == 'zh' else 'en') + "'"))
        for width in [1440, 1024, 840, 768, 390, 320]:
            viewport(width, 1000 if width > 600 else 844)
            time.sleep(.08)
            size = evaluate('({pass:document.documentElement.scrollWidth<=innerWidth,width:innerWidth,scroll:document.documentElement.scrollWidth})')
            check(f'{language}: {width}px layout', size['pass'], size if not size['pass'] else None)
        if language == 'en':
            check('English hero and document title', evaluate("!/[\\u4e00-\\u9fff]/.test(document.querySelector('h1').innerText) && document.title.includes('Good ideas')"))
    evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});document.querySelector('.s-header a[href=\"#top\"]').click()")
    wait('window.scrollY<5')
    check('navigation: brand returns to document top', True)
    evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.__copiedInstall=text}}});document.querySelector('[data-copy]').click()")
    wait("typeof window.__copiedInstall==='string' && !document.getElementById('copy-status').hidden")
    check('installation: copy command and feedback', evaluate("window.__copiedInstall==='npm install -g keel-agent@latest'+String.fromCharCode(10)+'keel .' && document.getElementById('copy-status').textContent.length>0"))
    evaluate("document.querySelector('#demo-video summary').click()")
    check('product video: user opens without autoplay', evaluate("document.getElementById('demo-video').open && document.querySelector('#demo-video video').paused && document.querySelector('#demo-video video').getAttribute('preload')==='none'"))
    evaluate("document.querySelector('#demo-video summary').click()")
    viewport(390, 844)
    evaluate("document.querySelector('[data-menu-toggle]').click()")
    check('mobile menu: opens', evaluate("!document.getElementById('mobile-nav').hidden && document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded')==='true'"))
    press('Escape', virtual=27)
    check('mobile menu: Escape and focus return', evaluate("document.getElementById('mobile-nav').hidden && document.activeElement.hasAttribute('data-menu-toggle')"))
    evaluate("document.querySelector('[data-language-toggle]').click()")
    viewport(1440)
    press('k', code='KeyK', virtual=75, modifiers=2)
    wait("document.getElementById('search-dialog').open && document.querySelector('.home-search-result')")
    check('search: Ctrl K and lazy guides', evaluate("document.activeElement.id==='global-search-input' && !!document.querySelector('.home-search-result')"))
    for query, route in [('画布', 'canvas-guide'), ('canvas', 'canvas-guide'), ('KEEL_PORT', 'cli-and-env'), ('bash', 'tools-and-markers'), ('github', 'plugins-marketplace')]:
        search(query)
        check('search: ' + query, evaluate("!!document.querySelector('.home-search-result[href=\"./docs.html#" + route + "\"]')"))
    search('zzzz_no_matching_pi_site_term_937')
    check('search: empty state', evaluate("document.querySelectorAll('.home-search-result').length===0 && document.getElementById('home-search-status').textContent.length>0"))
    search('<img src=x onerror=window.__searchInjected=true>')
    check('search: user text is safe', evaluate("!window.__searchInjected && !document.querySelector('#global-search-results img')"))
    search('画布')
    search_input = "document.getElementById('global-search-input')"
    evaluate(search_input + '.focus()')
    press('ArrowDown', virtual=40)
    check('search: keyboard selection', evaluate("document.activeElement.classList.contains('home-search-result')"))
    press('Escape', virtual=27)
    check('search: Escape', evaluate("!document.getElementById('search-dialog').open"))
    evaluate("document.getElementById('collaboration').scrollIntoView({behavior:'instant'});document.querySelector('#flow-demo [data-play]').click()")
    wait("document.getElementById('flow-demo').dataset.state==='running'")
    time.sleep(.35)
    evaluate("document.querySelector('#flow-demo [data-play]').click()")
    stage = evaluate("document.getElementById('flow-demo').dataset.stage")
    time.sleep(.55)
    check('workflow: pause preserves progress', evaluate("document.getElementById('flow-demo').dataset.state==='paused' && document.getElementById('flow-demo').dataset.stage==='" + stage + "'"))
    evaluate("document.querySelector('#flow-demo [data-play]').click()")
    wait("document.getElementById('flow-demo').dataset.state==='waiting'", seconds=9)
    check('workflow: stops for human review', evaluate("document.querySelector('#flow-demo [data-approve]').disabled && document.getElementById('flow-demo').dataset.stage==='human'"))
    evaluate("[...document.querySelectorAll('#flow-demo [data-criterion]')].slice(0,2).forEach(e=>e.click())")
    check('workflow: partial checklist cannot approve', evaluate("document.querySelector('#flow-demo [data-approve]').disabled"))
    evaluate("document.querySelectorAll('#flow-demo [data-criterion]')[2].click()")
    check('workflow: full checklist enables approval', evaluate("!document.querySelector('#flow-demo [data-approve]').disabled"))
    evaluate("document.querySelector('#flow-demo [data-approve]').click()")
    check('workflow: explicit acceptance', evaluate("document.getElementById('flow-demo').dataset.state==='complete'"))
    evaluate("document.querySelector('#flow-demo [data-tab=\"groups\"]').click()")
    check('workflow: groups mode preserves accepted result', evaluate("document.getElementById('flow-demo').dataset.mode==='groups' && document.getElementById('flow-demo').dataset.state==='complete'"))
    evaluate("document.querySelector('#flow-demo [data-reset]').click()")
    check('workflow: explicit reset', evaluate("document.getElementById('flow-demo').dataset.state==='idle' && [...document.querySelectorAll('#flow-demo [data-criterion]')].every(input=>!input.checked)"))
    evaluate("document.querySelector('#flow-demo [data-node=\"plan\"]').click()")
    check('workflow: inspect a role', evaluate("document.getElementById('flow-demo').dataset.selected==='plan'"))
    evaluate("document.querySelector('#flow-demo [data-tab=\"canvas\"]').click();document.querySelector('#flow-demo [data-reset]').click()")
    call('Emulation.setEmulatedMedia', {'features': [{'name': 'prefers-reduced-motion', 'value': 'reduce'}]})
    time.sleep(.08)
    check('reduced motion: no hidden sections or smooth scrolling', evaluate("getComputedStyle(document.documentElement).scrollBehavior!=='smooth' && [...document.querySelectorAll('[data-reveal]')].every(e=>getComputedStyle(e).opacity==='1')"))
    call('Emulation.setEmulatedMedia', {'features': []})
    evaluate("document.activeElement.blur();document.documentElement.dataset.capture='';window.scrollTo({top:0,behavior:'instant'})")
    time.sleep(.2)
    screenshot('desktop.png')
    screenshot('desktop-full.png', full=True)
    evaluate("document.getElementById('collaboration').scrollIntoView({behavior:'instant'})")
    screenshot('collaboration.png')
    viewport(390, 844)
    evaluate("window.scrollTo({top:0,behavior:'instant'})")
    time.sleep(.2)
    screenshot('mobile.png')
    viewport(1440)
    evaluate("document.querySelector('[data-language-toggle]').click();document.querySelector('[data-open-search]').click()")
    search('canvas')
    evaluate("document.getElementById('global-search-input').focus()")
    press('Enter', virtual=13)
    wait("location.hash==='#canvas-guide' && !!document.querySelector('.doc-body')")
    check('search: Enter opens the chosen guide', evaluate("location.pathname.endsWith('/docs.html') && location.hash==='#canvas-guide'"))
    check('language: homepage preference reaches documentation', evaluate("document.documentElement.lang==='en' && document.querySelector('main h1').textContent.includes('Canvas')"))
    check('runtime: no JavaScript exceptions', not [event for event in events if event['method'] == 'Runtime.exceptionThrown'])
    failed_resources = [event['params']['response']['url'] for event in events if event['method'] == 'Network.responseReceived' and event['params']['response']['status'] >= 400]
    check('runtime: no failed resources', not failed_resources, failed_resources)
finally:
    connection.close()
    urllib.request.urlopen(endpoint + '/json/close/' + page['id']).close()

(args.output / 'checks.json').write_text(json.dumps(reports, ensure_ascii=False, indent=2), encoding='utf-8')
failed = [report for report in reports if not report['pass']]
print(json.dumps(failed, ensure_ascii=False, indent=2))
print(f'{len(reports) - len(failed)}/{len(reports)} homepage browser checks passed.')
if failed:
    raise SystemExit(1)
