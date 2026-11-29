from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from pathlib import Path
import os, base64
os.chdir(Path(__file__).resolve().parent.parent)
soup=BeautifulSoup(open('index.html').read(),'html.parser')
base=soup.new_tag('base',href='http://learnspot.test/');soup.head.insert(0,base)
for tag in soup.find_all('script',src=True):
 src=tag['src'];tag.attrs={};tag.string=open(src).read() if src.startswith('./') else ''
for tag in soup.find_all('link',rel='stylesheet'):
 href=tag.get('href','');
 if href.startswith('./'):
  t=soup.new_tag('style');t.string=open(href).read();tag.replace_with(t)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':850});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(5000)
 def assets(route):
  f=Path('assets')/route.request.url.split('/')[-1];route.fulfill(path=str(f),content_type='font/woff' if f.suffix=='.woff' else 'image/png' if f.suffix=='.png' else 'image/jpeg') if f.exists() else route.abort()
 page.route('http://learnspot.test/assets/**',assets);page.evaluate("Object.defineProperty(window,'localStorage',{value:(()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),clear:()=>m.clear()}})(),configurable:true})");page.set_content(str(soup),wait_until='domcontentloaded');page.wait_for_timeout(250)
 page.evaluate('''()=>{accountReady=true;accountUser={id:'test-user',user_metadata:{name:'Alex'}};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour148='done';S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[{id:'n1',t:'Gesetzgebung',txt:'Bundestag Gesetzgebung Gewaltenteilung parlamentarisch',ts:Date.now(),tags:['Politik']},{id:'n2',t:'Bundesrat',txt:'Mitwirkung',tags:['Politik']}],cards:[{q:'Wer beschließt Gesetze?',a:'Bundestag'}],level:'GK'},{id:'mat',name:'Mathematik',notes:[{id:'n3',t:'Analysis',txt:'Ableitungen',ts:Date.now()}],cards:[],level:'LK'},{id:'his',name:'Geschichte',notes:[{id:'n4',t:'Weimar',txt:'Republik Bundestag Gesetzgebung Gewaltenteilung parlamentarisch'}],cards:[],level:'GK'}];S.globalNotes=[{id:'g1',title:'Projekt',text:'Notiz',created:Date.now()}];S.globalLinks=[];queueSync=()=>{};go('map')}''')
 page.locator('#boot165').wait_for(state='detached',timeout=12000)
 page.evaluate("go('home');S.settings.guide117Off=false;render();navr();document.getElementById('nav').style.removeProperty('display')")
 page.wait_for_timeout(400)

 assert page.locator('.release181').inner_text() == 'v181 · Dashboard'
 print('blocks',page.locator('[data-home180]').evaluate_all("els=>els.map(e=>e.dataset.home180)"),flush=True)
 page.get_by_role('button',name='Anordnen',exact=True).click();before=page.locator('[data-home180]').evaluate_all("els=>els.map(e=>e.dataset.home180)")
 handle=page.locator('[data-home180=week] .dragHandle180');handle.scroll_into_view_if_needed();r=handle.bounding_box();target=page.locator('[data-home180=guide]');target.scroll_into_view_if_needed();rr=target.bounding_box();r=handle.bounding_box();print('drag rect',r,rr,flush=True)
 # keyboard ordering, followed by actual pointer drag on visible elements
 handle.focus();page.keyboard.press('ArrowDown');after=page.locator('[data-home180]').evaluate_all("els=>els.map(e=>e.dataset.home180)");assert before!=after,(before,after)
 page.evaluate("render()");assert page.locator('[data-home180]').evaluate_all("els=>els.map(e=>e.dataset.home180)")==after
 page.get_by_role('button',name='Anordnen',exact=True).click();page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(200)
 first=page.locator('[data-home180]').nth(0);second=page.locator('[data-home180]').nth(1);h=first.locator('.dragHandle180');r=h.bounding_box();rr=second.bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.mouse.move(rr['x']+rr['width']/2,min(780,rr['y']+rr['height']*.85),steps=15);page.wait_for_timeout(300);page.mouse.up();page.wait_for_timeout(300);actual=page.locator('[data-home180]').evaluate_all("els=>els.map(e=>e.dataset.home180)");print('pointer result',actual,flush=True);assert actual!=after
 page.get_by_role('button',name='Zurücksetzen').click();page.get_by_role('button',name='Fertig',exact=True).click();page.screenshot(path='/mnt/data/Learnspot-v181-Heute.png');print('home reordering pass',flush=True)
 page.evaluate('menuEdit()');page.locator('.moreSearch179 input').wait_for();page.locator('.moreSearch179 input').fill('community');assert page.locator('.more148 [data-go]:visible').count()==1;page.keyboard.press('Escape');print('menu pass',flush=True)
 page.route('https://open.spotify.com/embed/**',lambda route:route.fulfill(body='<html>Mock Spotify embed</html>',content_type='text/html'));page.route('https://www.youtube.com/embed/**',lambda route:route.fulfill(body='<html>Mock YouTube embed</html>',content_type='text/html'))
 page.evaluate("go('focus')");page.get_by_role('button',name='Focus Music öffnen').click();page.get_by_role('textbox',name='Musiklink').fill('https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ?si=test');page.get_by_role('button',name='Hinzufügen').click();assert 'open.spotify.com/embed/playlist' in page.locator('.music180 iframe').get_attribute('src');page.get_by_role('textbox',name='Musiklink').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');page.get_by_role('button',name='Hinzufügen').click();assert 'youtube.com/embed/' in page.locator('.music180 iframe').get_attribute('src');page.screenshot(path='/mnt/data/Learnspot-v181-Music.png');page.get_by_role('button',name='Musikplayer schließen und Wiedergabe beenden').click();page.get_by_role('button',name='Focus Music öffnen').click();assert page.locator('.musicRow180').count()==2;page.evaluate("go('home')");assert page.locator('.music180').count()==0;print('music links pass (mock frames)',flush=True)
 page.set_viewport_size({'width':390,'height':844});page.evaluate("go('home')");page.wait_for_timeout(250);print('mobile width',page.evaluate('document.documentElement.scrollWidth'),flush=True);print('page errors',errors,flush=True);assert not errors,errors;b.close()
