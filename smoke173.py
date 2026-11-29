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
 page.evaluate('''()=>{accountReady=true;accountUser={id:'test-user',user_metadata:{name:'Alex'}};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour148='done';S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[{id:'n1',t:'Gesetzgebung',txt:'Bundestag',ts:Date.now(),tags:['Politik']},{id:'n2',t:'Bundesrat',txt:'Mitwirkung',tags:['Politik']}],cards:[{q:'Wer beschließt Gesetze?',a:'Bundestag'}],level:'GK'},{id:'mat',name:'Mathematik',notes:[{id:'n3',t:'Analysis',txt:'Ableitungen',ts:Date.now()}],cards:[],level:'LK'},{id:'his',name:'Geschichte',notes:[{id:'n4',t:'Weimar',txt:'Republik'}],cards:[],level:'GK'}];S.globalNotes=[{id:'g1',title:'Projekt',text:'Notiz',created:Date.now()}];S.globalLinks=[];queueSync=()=>{};go('map')}''')
 page.locator('#boot165').wait_for(state='detached',timeout=12000);page.wait_for_timeout(900);assert page.locator('#uc134').is_visible();page.locator('#u134').screenshot(path='/mnt/data/Universe-v173-Vorschau.png');print('errors after rendering:',errors)

 page.locator('#home171').hover();page.locator('#home171').click();page.get_by_role('searchbox').fill('Gesetzgebung');assert page.locator('.result171').filter(has_text='Gesetzgebung').is_visible();assert page.locator('.dash171').is_hidden();page.locator('.result171').filter(has_text='Gesetzgebung').click();assert page.locator('.detail171 h2').inner_text()=='Gesetzgebung';page.locator('.close171').click();print('universe search pass')
 page.evaluate("go('profile')");assert page.locator('.profile173').is_visible();page.evaluate("window.oldProfile173=document.querySelector('.profile173')");page.get_by_role('button',name='Abwesend',exact=True).click();assert page.evaluate("window.oldProfile173===document.querySelector('.profile173')");page.get_by_text('Profil bearbeiten',exact=True).last.click();assert page.locator('#profileName').is_visible();page.get_by_text('Profil bearbeiten',exact=True).last.click();page.wait_for_timeout(100);page.screenshot(path='/mnt/data/Learnspot-v173-Profil.png');print('profile pass')
 page.evaluate("go('settings')");page.get_by_role('searchbox',name='Einstellungen durchsuchen').fill('Realschule');assert page.get_by_role('button',name='Realschule',exact=True).is_visible();page.get_by_role('searchbox',name='Einstellungen durchsuchen').fill('nichtvorhandenxyz');assert page.get_by_text('Keine passenden Einstellungen gefunden.').is_visible();page.get_by_role('searchbox',name='Einstellungen durchsuchen').fill('');print('settings pass')
 page.evaluate("go('focus')");page.get_by_role('button',name='Session starten').click();assert page.locator('.timerRing173').is_visible();page.screenshot(path='/mnt/data/Learnspot-v173-Timer.png');page.get_by_role('button',name='Abbrechen',exact=True).click();assert page.locator('dialog.cancel173').is_visible();page.get_by_role('button',name='Weiterlernen').click();assert page.locator('.timerRing173').is_visible();page.get_by_role('button',name='Abbrechen',exact=True).click();page.get_by_role('button',name='Session beenden',exact=True).click();assert page.locator('.selector168').is_visible();print('focus pass')
 page.evaluate("go('exam94')");page.get_by_role('tab',name='Probeprüfung').click();assert page.locator('.xform148').first.is_visible();page.get_by_role('button',name='Weiter →').click();assert page.locator('.xform148').first.is_hidden();assert page.locator('.xform148').nth(1).is_visible();page.get_by_role('button',name='Weiter →').click();assert page.locator('.xsum148').is_visible();page.get_by_role('button',name='‹ Zurück').click();page.get_by_role('tab',name='Klausurthemen').click();assert page.locator('.exam164').is_visible();print('exam pass')
 page.evaluate("go('practice')");assert page.locator('.sound173').is_visible();page.locator('.sound173').click();assert page.locator('.sound173').is_visible();page.set_viewport_size({'width':390,'height':844});page.evaluate("go('profile')");assert page.locator('.profile173').is_visible();print('errors',errors);assert not errors,errors;b.close()
