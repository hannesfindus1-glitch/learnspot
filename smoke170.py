from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent.parent)
soup=BeautifulSoup(open('index.html').read(),'html.parser')
for tag in soup.find_all('script',src=True):
 src=tag['src'];tag.attrs={};tag.string=open(src).read() if src.startswith('./') else ''
for tag in soup.find_all('link',rel='stylesheet'):
 href=tag.get('href','');
 if href.startswith('./'):
  t=soup.new_tag('style');t.string=open(href).read();tag.replace_with(t)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1200,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(4000);page.set_content(str(soup),wait_until='domcontentloaded');page.wait_for_timeout(250)
 page.evaluate('''()=>{accountReady=true;accountUser={id:'test-user'};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour148='done';S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[],cards:[],level:'GK'}];queueSync=()=>{};go('map')}''');page.wait_for_timeout(450)
 assert page.evaluate('opt136.mode==="universe"&&opt136.blackHole&&opt136.spin>0&&opt136.stars');assert page.locator('#uc134').is_visible();page.locator('#custom136').click();assert 'Wissensgraph' not in page.locator('#settings136').inner_text();page.locator('#close136').click();page.locator('#boot165').wait_for(state='detached',timeout=10000);page.locator('#uc134').screenshot(path='/tmp/universe170.png');
 page.evaluate("go('focus')");page.locator('.selector168 button').nth(3).click();assert page.locator('.methodPanel168').get_attribute('data-method170')=='recall';page.locator('.selector168 button').nth(1).click();assert page.locator('.methodPanel168').get_attribute('data-method170')=='depth';
 page.evaluate("go('skill99')");buttons=page.locator('.subject109');buttons.nth(1).click();assert 'selected109' in buttons.nth(1).get_attribute('class');buttons.nth(2).click();assert 'selected109' in buttons.nth(2).get_attribute('class');assert page.locator('#topicList109 .topic109').count()>0;page.locator('#topicList109 .topic109').first.click();assert page.locator('#activeTree109').is_visible();
 page.evaluate("go('profile')");page.locator('#xpDock114').click();page.get_by_role('button',name='Nächstes Level').click();assert page.locator('.level168 h2').inner_text()=='Level 2';page.get_by_role('button',name='Mein Level · 1').click();assert page.locator('.level168 h2').inner_text()=='Level 1';page.locator('.level168').get_by_text('Schließen ×').click();page.evaluate("go('exam94')");assert page.locator('.exam164').is_visible();assert page.evaluate('typeof window.LearnspotAI169 === "undefined"');print('PASS desktop; page errors:',errors)
 page.set_viewport_size({'width':390,'height':844});page.evaluate("go('skill99')");page.locator('.subject109').nth(1).click();assert page.locator('.subject109').nth(1).get_attribute('aria-pressed')=='true';page.evaluate("go('profile')");page.locator('#xpDock114').click();page.get_by_role('button',name='Nächstes Level').click();assert page.locator('.level168 h2').inner_text()=='Level 2';print('PASS mobile; page errors:',errors);b.close()
