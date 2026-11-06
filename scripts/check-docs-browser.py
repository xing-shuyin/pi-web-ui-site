"""Optional browser regression check. Requires Chrome CDP and websocket-client.
Start the site first: PORT=4198 npm run dev (or equivalent environment on Windows).
Only the temporary browser tab created by this check is closed.
"""
import argparse
import base64
import json
import urllib.request
from pathlib import Path
import websocket

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:4198/docs.html')
parser.add_argument('--cdp-port', type=int, default=9333)
parser.add_argument('--output', type=Path, default=Path(__file__).resolve().parent.parent / 'proposals' / 'docs-redesign')
args = parser.parse_args()
endpoint = f'http://127.0.0.1:{args.cdp_port}'
request = urllib.request.Request(endpoint + '/json/new?about:blank', method='PUT')
page = json.load(urllib.request.urlopen(request))
ws = websocket.create_connection(page['webSocketDebuggerUrl'], suppress_origin=True)
seq = 0

def call(method, params=None):
    global seq
    seq += 1
    ws.send(json.dumps({'id': seq, 'method': method, 'params': params or {}}))
    while True:
        response = json.loads(ws.recv())
        if response.get('id') == seq:
            if 'error' in response:
                raise RuntimeError(response['error'])
            return response.get('result', {})

def evaluate(expression):
    result = call('Runtime.evaluate', {'expression': expression, 'awaitPromise': True, 'returnByValue': True})
    if 'exceptionDetails' in result:
        raise RuntimeError(result['exceptionDetails'])
    return result['result'].get('value')

root = args.output
root.mkdir(parents=True, exist_ok=True)
reports = []
original_preferences = None
try:
    call('Page.enable')
    call('Runtime.enable')
    call('Emulation.setDeviceMetricsOverride', {'width': 1440, 'height': 1000, 'deviceScaleFactor': 1, 'mobile': False})
    call('Page.navigate', {'url': args.url})
    evaluate("new Promise((resolve,reject)=>{let n=0;const poll=()=>{if(document.querySelector('.topic-card'))resolve(true);else if(n++>100)reject('Document failed to initialize');else setTimeout(poll,50)};poll()})")
    original_preferences = evaluate("Object.fromEntries(['pi-site-lang','pi-docs-theme'].map(key=>[key,localStorage.getItem(key)]))")
    evaluate("if(document.documentElement.lang==='en')document.querySelector('#language-toggle').click()")
    report = evaluate("""(async()=>{
      const out=[];const pause=()=>new Promise(r=>setTimeout(r,80));
      const links=[...document.querySelectorAll('.sidebar section>a')].map(a=>a.hash);
      for(const hash of links){location.hash=hash;await pause();const main=document.querySelector('main');out.push({chapter:hash,pass:(main.querySelector('.doc-body')?.textContent.trim().length||0)>100&&main.scrollWidth<=main.clientWidth&&document.documentElement.scrollWidth<=innerWidth,headings:main.querySelectorAll('h2[id]').length});}
      location.hash='tools-and-markers';await pause();out.push({test:'dynamic catalog',pass:!!document.querySelector('[data-dynamic-table] table tbody tr')});location.hash='cli-and-env';await pause();
      const heading=document.querySelector('.toc [data-heading]');const id=heading.dataset.heading;heading.click();await pause();out.push({test:'heading deep link',pass:decodeURIComponent(location.hash.slice(1))===id&&!!document.getElementById(id)});
      document.querySelector('.search-trigger').click();const input=document.querySelector('#search-input');input.value='PI_WEB_PORT';input.dispatchEvent(new Event('input'));out.push({test:'search generated tables',pass:!!document.querySelector('.search-result[href="#cli-and-env"]')});document.querySelector('.search-result[href="#cli-and-env"]').click();await pause();out.push({test:'search navigation',pass:!document.querySelector('#search-dialog').open&&location.hash==='#cli-and-env'});
      document.querySelector('#language-toggle').click();out.push({test:'English',pass:document.documentElement.lang==='en'&&document.querySelector('main h1').textContent==='Startup flags & /setup'});for(const hash of links){location.hash=hash;await pause();out.push({english:hash,pass:(document.querySelector('.doc-body')?.textContent.trim().length||0)>100&&document.querySelector('main').scrollWidth<=document.querySelector('main').clientWidth&&document.documentElement.scrollWidth<=innerWidth});}document.querySelector('#language-toggle').click();
      const before=document.documentElement.dataset.theme;document.querySelector('#theme-toggle').click();out.push({test:'theme',pass:document.documentElement.dataset.theme!==before});document.querySelector('#theme-toggle').click();
      location.hash='overview';await pause();const img=document.querySelector('.image-zoom');if(img){img.click();out.push({test:'image viewer',pass:document.querySelector('#image-dialog').open});document.querySelector('#image-dialog').close();}
      location.hash='';await pause();return out;
    })()""")
    reports.extend(report)
    reports.extend(evaluate("""(async()=>{
      const out=[];const pause=()=>new Promise(r=>setTimeout(r,100));
      const saved=Object.fromEntries(['pi-docs-install-route','pi-docs-install-platform'].map(key=>[key,localStorage.getItem(key)]));
      location.hash='installation';await pause();
      document.querySelector('[data-install-route-button=cli]').click();
      out.push({test:'installation CLI route',pass:!document.querySelector('[data-install-route=cli]').hidden&&document.querySelector('[data-install-route=desktop]').hidden&&document.querySelector('[data-install-route=cli]').innerText.includes('npm install -g pi-web-ui@latest')});
      document.querySelector('[data-install-route-button=desktop]').click();
      const platform=document.querySelector('#install-platform');platform.value='macos';platform.dispatchEvent(new Event('change'));
      out.push({test:'installation OS selection',pass:!document.querySelector('[data-install-platform=macos]').hidden&&document.querySelector('[data-install-platform=windows]').hidden&&document.querySelector('[data-install-platform=linux]').hidden});
      location.hash='install-project';await pause();
      out.push({test:'installation choice persists across sections',pass:document.querySelector('#install-platform').value==='macos'&&document.querySelector('[data-install-route-button=desktop]').getAttribute('aria-pressed')==='true'});
      for(const id of ['desktop-troubleshooting','npm-install','platform-specifics','npm-12-native-scripts','windows-portable-install','service-install-start','termux-install','source-build-install','docker-source-install','upgrade-uninstall','install-faqs']){
        location.hash=id;await pause();const target=document.getElementById(id);let pass=!!target&&!target.closest('[hidden]');
        for(let p=target?.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open)pass=false;
        out.push({test:'installation legacy link '+id,pass});
      }
      document.querySelector('.search-trigger').click();const input=document.querySelector('#search-input');input.value='依赖脚本';input.dispatchEvent(new Event('input'));
      const result=document.querySelector('.search-result[href="#npm-12-native-scripts"]');
      out.push({test:'installation reference searchable',pass:!!result});result?.click();await pause();
      out.push({test:'installation search reveals collapsed CLI section',pass:!document.querySelector('[data-install-route=cli]').hidden&&document.getElementById('npm-12-native-scripts').closest('details').open});
      document.querySelector('#language-toggle').click();await pause();
      out.push({test:'installation translated deep link',pass:document.documentElement.lang==='en'&&document.getElementById('npm-12-native-scripts').closest('details').open&&!document.querySelector('[data-install-route=cli]').hidden});
      document.querySelector('#language-toggle').click();await pause();
      const images=[...document.querySelectorAll('.install-figure img')];await Promise.all(images.map(img=>{img.loading='eager';return img.decode()}));
      out.push({test:'installation real screenshots load',pass:images.length===3&&images.every(img=>img.naturalWidth>0)});
      document.querySelector('.install-figure .image-zoom').click();out.push({test:'installation screenshot zoom',pass:document.querySelector('#image-dialog').open});document.querySelector('#image-dialog').close();
      document.querySelector('[data-install-route-button=desktop]').click();Object.entries(saved).forEach(([key,value])=>value===null?localStorage.removeItem(key):localStorage.setItem(key,value));location.hash='';await pause();return out;
    })()"""))
    for width in [1440, 390]:
        call('Emulation.setDeviceMetricsOverride', {'width': width, 'height': 1000 if width == 1440 else 844, 'deviceScaleFactor': 1, 'mobile': width == 390})
        reports.append(evaluate("({test:'homepage '+innerWidth,pass:document.documentElement.scrollWidth<=innerWidth&&document.querySelectorAll('.path-steps>a').length===3})"))
        image = call('Page.captureScreenshot', {'format': 'png', 'captureBeyondViewport': False})
        (root / f'implemented-home-{width}.png').write_bytes(base64.b64decode(image['data']))
        if width == 390:
            reports.append(evaluate("document.querySelector('#menu-toggle').click();({test:'mobile navigation',pass:document.querySelector('.sidebar').classList.contains('open')&&document.querySelector('#menu-toggle').getAttribute('aria-expanded')==='true'})"))
            evaluate("document.querySelector('.nav-backdrop').click()")
            reports.extend(evaluate("""(async()=>{const out=[];for(const a of [...document.querySelectorAll('.sidebar section>a')]){location.hash=a.hash;await new Promise(r=>setTimeout(r,50));out.push({mobile:a.hash,pass:document.documentElement.scrollWidth<=innerWidth&&document.querySelector('main').scrollWidth<=document.querySelector('main').clientWidth});}return out})()"""))
    reports.extend(evaluate("""(async()=>{const out=[];if(document.documentElement.lang!=='en')document.querySelector('#language-toggle').click();for(const a of [...document.querySelectorAll('.sidebar section>a')]){location.hash=a.hash;await new Promise(r=>setTimeout(r,60));out.push({mobileEnglish:a.hash,pass:(document.querySelector('.doc-body')?.textContent.trim().length||0)>100&&document.documentElement.scrollWidth<=innerWidth&&document.querySelector('main').scrollWidth<=document.querySelector('main').clientWidth});}document.querySelector('#language-toggle').click();return out;})()"""))
    call('Emulation.setDeviceMetricsOverride', {'width': 1440, 'height': 1000, 'deviceScaleFactor': 1, 'mobile': False})
    evaluate("location.hash='installation'")
    evaluate("new Promise(r=>setTimeout(r,200))")
    image = call('Page.captureScreenshot', {'format': 'png', 'captureBeyondViewport': False})
    (root / 'implemented-article-1440.png').write_bytes(base64.b64decode(image['data']))
finally:
    if original_preferences is not None:
        evaluate("Object.entries(" + json.dumps(original_preferences) + ").forEach(([key,value])=>value===null?localStorage.removeItem(key):localStorage.setItem(key,value))")
    ws.close()
    urllib.request.urlopen(endpoint + f"/json/close/{page['id']}").close()
print(json.dumps(reports, ensure_ascii=False, indent=2))
failed = [r for r in reports if not r.get('pass')]
if failed:
    raise SystemExit(f'{len(failed)} checks failed')
print(f'Passed {len(reports)} browser checks')
