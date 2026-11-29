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
 page.route('http://learnspot.test/assets/**',assets);page.set_content(str(soup),wait_until='domcontentloaded');page.wait_for_timeout(250)
 page.evaluate('''()=>{accountReady=true;accountUser={id:'test-user',user_metadata:{name:'Alex'}};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour148='done';S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[{id:'n1',t:'Gesetzgebung',txt:'Bundestag Gesetzgebung Gewaltenteilung parlamentarisch',ts:Date.now(),tags:['Politik']},{id:'n2',t:'Bundesrat',txt:'Mitwirkung',tags:['Politik']}],cards:[{q:'Wer beschließt Gesetze?',a:'Bundestag'}],level:'GK'},{id:'mat',name:'Mathematik',notes:[{id:'n3',t:'Analysis',txt:'Ableitungen',ts:Date.now()}],cards:[],level:'LK'},{id:'his',name:'Geschichte',notes:[{id:'n4',t:'Weimar',txt:'Republik Bundestag Gesetzgebung Gewaltenteilung parlamentarisch'}],cards:[],level:'GK'}];S.globalNotes=[{id:'g1',title:'Projekt',text:'Notiz',created:Date.now()}];S.globalLinks=[];queueSync=()=>{};go('map')}''')
 page.locator('#boot165').wait_for(state='detached',timeout=12000)
 page.evaluate("go('home');S.settings.guide117Off=false;render();navr();document.getElementById('nav').style.removeProperty('display')")
 page.wait_for_timeout(400)
 page.screenshot(path='/mnt/data/Learnspot-v179-Heute.png')
 print('nav',page.evaluate("[document.getElementById('nav').innerHTML.length,getComputedStyle(document.getElementById('nav')).display,getComputedStyle(document.getElementById('nav')).visibility]"),flush=True);print('theme',page.evaluate("[getComputedStyle(document.body).getPropertyValue('--m-acc'),document.body.dataset.theme]"),flush=True)
 page.evaluate('menuEdit()');page.locator('.moreSearch179 input').wait_for();page.wait_for_timeout(250);page.screenshot(path='/mnt/data/Learnspot-v179-Menue.png')
 page.locator('.moreSearch179 input').fill('community');assert page.locator('.more148 [data-go]:visible').count()==1
 page.evaluate("""()=>{db96=async(fn,args)=>fn==='ls96_classes'?[{id:'c1',name:'Sozialkunde LK',code:'ABCDEF'},{id:'c2',name:'Mathematik GK',code:'XYZ123'}]:fn==='ls96_events'?[{day:'2026-12-12',title:'Klausur Gesetzgebung'}]:fn==='ls96_sets'?[{id:'s1',title:'Politischer Prozess',subject:'Sozialkunde',cards:[{q:'Was ist der Bundesrat?',a:'Ländervertretung'},{q:'Gewaltenteilung?',a:'Drei Gewalten'}],created:'2026-11-28'},{id:'s2',title:'Analysis',subject:'Mathematik',cards:[{q:'Ableitung von x²?',a:'2x'}],created:'2026-11-29'}]:[]}""")
 page.locator('.more148 [data-go=library96]').click();page.wait_for_timeout(300)
 page.evaluate("go('class96')")
 page.wait_for_timeout(700);assert page.locator('.ccard148').count()==2;page.screenshot(path='/mnt/data/Learnspot-v179-Class-Hub.png');page.get_by_role('tab',name='Termine').click();assert page.locator('#events96').is_visible();page.get_by_role('tab',name='Übersicht').click();assert page.locator('.cov148').is_visible();print('Class Hub pass',flush=True)
 page.evaluate("go('library96')");page.wait_for_timeout(600);assert page.locator('article.set148').count()>=2;page.screenshot(path='/mnt/data/Learnspot-v179-Library.png');page.locator('#search96').fill('Analysis');assert page.locator('article.set148').count()==1;print('Library pass',flush=True)
 page.evaluate("go('map')");page.wait_for_timeout(600);assert page.locator('#uc134').is_visible();print('Universe present',flush=True)
 page.set_viewport_size({'width':390,'height':844});page.evaluate("go('class96')");page.wait_for_timeout(500);assert page.locator('.chub148').is_visible();print('mobile width',page.evaluate('document.documentElement.scrollWidth'),flush=True);page.screenshot(path='/mnt/data/Learnspot-v179-Mobil.png');page.evaluate('menuEdit()');page.locator('.moreSearch179 input').fill('Fokus');assert page.locator('.more148 [data-go=focus]').is_visible();page.keyboard.press('Escape');print('mobile pass',flush=True)
 print('page errors',errors,flush=True);assert not errors,errors;b.close()
