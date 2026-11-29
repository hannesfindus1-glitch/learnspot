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
  f=Path('assets')/route.request.url.split('/')[-1];route.fulfill(path=str(f),content_type='image/png' if f.suffix=='.png' else 'image/jpeg') if f.exists() else route.abort()
 page.route('http://learnspot.test/assets/**',assets);page.set_content(str(soup),wait_until='domcontentloaded');page.wait_for_timeout(250)
 page.evaluate('''()=>{accountReady=true;accountUser={id:'test-user',user_metadata:{name:'Alex'}};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour148='done';S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[{id:'n1',t:'Gesetzgebung',txt:'Bundestag Gesetzgebung Gewaltenteilung parlamentarisch',ts:Date.now(),tags:['Politik']},{id:'n2',t:'Bundesrat',txt:'Mitwirkung',tags:['Politik']}],cards:[{q:'Wer beschließt Gesetze?',a:'Bundestag'}],level:'GK'},{id:'mat',name:'Mathematik',notes:[{id:'n3',t:'Analysis',txt:'Ableitungen',ts:Date.now()}],cards:[],level:'LK'},{id:'his',name:'Geschichte',notes:[{id:'n4',t:'Weimar',txt:'Republik Bundestag Gesetzgebung Gewaltenteilung parlamentarisch'}],cards:[],level:'GK'}];S.globalNotes=[{id:'g1',title:'Projekt',text:'Notiz',created:Date.now()}];S.globalLinks=[];queueSync=()=>{};go('map')}''')
 page.locator('#boot165').wait_for(state='detached',timeout=12000);page.wait_for_timeout(900);assert page.locator('#uc134').is_visible();page.locator('#u134').screenshot(path='/mnt/data/Universe-v177-Vorschau.png');print('errors after rendering:',errors)



 page.evaluate("S.settings.schoolType='Gymnasium';S.settings.grade='11';S.settings.schoolYears='13';S.settings.upper=true;go('subjects')")
 page.evaluate("window.form177=document.getElementById('nf');window.tabs177=document.querySelector('.toolbar148');document.getElementById('nf').value='Entwurf'")
 page.locator('.toolbar148 .seg148 button').nth(1).click();assert page.evaluate("V.filter==='LK'&&form177===document.getElementById('nf')&&tabs177===document.querySelector('.toolbar148')&&form177.value==='Entwurf'")
 page.locator('.toolbar148 .seg148 button').nth(2).click();assert page.evaluate("V.filter==='GK'&&form177===document.getElementById('nf')");print('subjects in-place pass')
 page.evaluate("go('wrapped96')");page.evaluate("window.wrap177=document.querySelector('.wrap96');window.can177=wrap177.querySelector('canvas')");page.get_by_role('button',name='Jahr',exact=True).click();assert page.evaluate("wrap177===document.querySelector('.wrap96')&&wrap177.querySelector('canvas')===can177&&period96==='year'");page.get_by_role('button',name='Monat',exact=True).click();assert page.evaluate("period96==='month'&&wrap177===document.querySelector('.wrap96')");print('wrapped pass')
 page.evaluate("go('settings')");page.locator('.set148').filter(has_text='Grunddaten').first.locator('summary').click();print('school selectors',page.locator('#schoolType').count(),page.locator('#schoolType').is_visible());page.locator('#schoolType').select_option('Realschule');assert page.evaluate("[...document.querySelector('#grade').options].map(o=>+o.value).every(n=>n<=10)&&document.querySelector('#schoolYears').value==='10'&&document.querySelector('.upper-toggle input').disabled");page.locator('#schoolType').select_option('Gymnasium');assert page.evaluate("[...document.querySelector('#schoolYears').options].map(o=>+o.value).join(',')==='12,13'");print('school rules pass')
 page.evaluate("go('skill99')");page.locator('.skillSwitch177 select').select_option(index=1);assert page.locator('#topicList109 .topic109').count()>0;assert page.locator('.skillSwitch177 select').input_value()=='1';page.screenshot(path='/mnt/data/Learnspot-v177-Skill-Trees.png');print('skills pass')
 page.evaluate("go('map')");page.wait_for_timeout(400);box=page.locator('#uc134').bounding_box();print('map bounds',box);assert abs(box['y'])<1 and abs(box['height']-850)<2;cx=page.locator('#core171').evaluate('(e)=>parseFloat(e.style.left)');page.mouse.move(box['x']+box['width']*.76,box['y']+box['height']*.4);page.mouse.wheel(0,-340);page.wait_for_timeout(850);nx=page.locator('#core171').evaluate('(e)=>parseFloat(e.style.left)');print('core moves left on right zoom',cx,nx);assert nx<cx-15;page.locator('#full171').click();page.wait_for_timeout(400);assert page.evaluate("document.fullscreenElement?.id==='u134'");assert page.locator('#uc134').bounding_box()['height']>=849;page.locator('#full171').click();page.wait_for_timeout(350);print('zoom/fullscreen pass')
 page.evaluate("go('profile')");page.wait_for_timeout(250);page.screenshot(path='/mnt/data/Learnspot-v177-Profil.png');page.evaluate("go('home')");page.wait_for_timeout(200);page.screenshot(path='/mnt/data/Learnspot-v177-Heute.png');page.evaluate("go('friends')");page.wait_for_timeout(400);print('chat viewport',page.locator('#chats52').bounding_box());assert page.locator('#chats52').bounding_box()['y']+page.locator('#chats52').bounding_box()['height']<=851;print('chat pass');page.screenshot(path='/mnt/data/Learnspot-v177-Chats.png')
 page.set_viewport_size({'width':390,'height':844});page.evaluate("go('map')");page.wait_for_timeout(500);assert page.locator('#uc134').is_visible();page.evaluate("go('skill99')");assert page.locator('.skillSwitch177 select').is_visible();print('mobile pass');print('page errors:',errors);assert not errors,errors;b.close()
