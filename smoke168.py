from playwright.sync_api import sync_playwright
import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent.parent)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1200,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));from bs4 import BeautifulSoup
 soup=BeautifulSoup(open('index.html').read(),'html.parser')
 for tag in soup.find_all('script',src=True):
  src=tag['src'];tag.attrs={};tag.string=open(src).read() if src.startswith('./') else ''
 for tag in soup.find_all('link',rel='stylesheet'):
  href=tag.get('href','');
  if href.startswith('./'):
   t=soup.new_tag('style');t.string=open(href).read();tag.replace_with(t)
 page.set_default_timeout(3000);page.set_content(str(soup),wait_until='domcontentloaded',timeout=5000);page.wait_for_timeout(250);page.evaluate('''()=>{if(!crypto.randomUUID)crypto.randomUUID=()=>String(Date.now());accountReady=true;accountUser={id:'test-user'};S.onboarded=true;S.settings.focusIntro148=true;S.settings.tour148Seen=true;S.settings.tour147Seen=true;S.subjects=[{id:'soc',name:'Sozialkunde',notes:[],cards:[],level:'GK'}];queueSync=()=>{};client={functions:{invoke:async(name,{body})=>({data:body.action==='generate'?{title:'Gesetzgebung',topics:[{title:'Gesetzgebung',summary:'Gesetzesinitiativen können vom Bundestag, Bundesrat oder der Bundesregierung ausgehen. Der Bundestag berät und beschließt Gesetze.',keywords:['Bundestag'],examples:['Ein Gesetzentwurf'],connections:[],basis:'Testfixture',questions:[{prompt:'Wer beschließt Gesetze?',answer:'Bundestag',criteria:['Bundestag'],options:['Bundestag','Bundespräsident'],points:2,afb:1}]}]}:{score:2,feedback:'Testfixture'}})}};go('exam94')}''');
 page.locator('.study168').wait_for(timeout=5000);page.get_by_placeholder('z. B. Sozialkunde').fill('Sozialkunde');page.locator('.create168 textarea').fill('Gesetzgebung');page.get_by_text('Lerninhalte erstellen →').click();page.get_by_text('Jetzt lernen →').click();assert 'Gesetzesinitiativen' in page.locator('.lesson168').inner_text();page.get_by_text('Dazu üben').click();page.locator('.lesson168 .ls-select55').click();page.get_by_role('option',name='Bundestag',exact=True).click();page.get_by_text('Antwort prüfen').click();assert '2 / 2' in page.locator('.feedback168').inner_text();page.evaluate("go('focus')");page.locator('.selector168 button').nth(3).click();assert 'Active Recall' in page.locator('.methodPanel168 h2').inner_text();page.evaluate("go('map')");page.wait_for_timeout(350);page.locator('#custom136').click();page.wait_for_timeout(150);print('map settings',page.locator('#settings136').is_visible());page.evaluate("go('profile')");page.locator('#xpDock114').click();assert page.locator('.level168').is_visible();page.locator('.level168').get_by_text('Schließen ×').click();print('PASS desktop',errors);b.close()
