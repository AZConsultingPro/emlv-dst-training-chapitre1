from pathlib import Path
from playwright.sync_api import sync_playwright
import json, re, sys
base=Path(__file__).resolve().parents[1]
url=(base/'index.html').as_uri()
(base/'build').mkdir(exist_ok=True)
errors=[]; checks=[]
def ok(t): checks.append(t);print(t,flush=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=__import__('shutil').which('google-chrome'),headless=True,args=['--no-sandbox'])
 for promo,width,height in [('MSID1',1440,900),('DRH1',768,1024),('DRH2',390,844)]:
  ctx=browser.new_context(viewport={'width':width,'height':height},accept_downloads=True);p=ctx.new_page()
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
  def a(t):return p.locator('[data-act="'+t+'"]').last.click()
  def answer(k,v):p.locator('[data-key="'+k+'"]').fill(str(v))
  def goto(i):p.locator('#menu').click();a('contents');p.locator(f'[data-goto="{i-1}"]').click()
  def locate(q,cells):a('docs');p.locator('[data-doc="1"]').click();[p.locator(f'[data-cell="{c}"]').click() for c in cells];a('close')
  def check():a('check');return p.locator('#feedback').inner_text()
  def assert_width():assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(promo,p.locator('h1').inner_text())
  p.goto(url);assert_width();p.keyboard.press('Tab');assert p.evaluate('document.activeElement.id')=='last'
  for k,v in [('last','RECETTE'),('first','Fictive')]:p.locator('#'+k).fill(v)
  p.select_option('#promo',promo);p.locator('#identity button').click();a('resume');assert_width()
  if promo=='DRH2':
   p.screenshot(path=str(base/'build/mobile.png'));a('docs');p.locator('[data-doc="0"]').click();assert 'ne donne pas les soldes' in p.locator('#panelBody').inner_text();a('close');a('help');a('helpNext');a('helpNext');assert 'Correction expliquée' in p.locator('#helpbox').inner_text()
   locate(1,['1-2-2']);check();assert p.evaluate('status(rec())')=='C';a('next');answer('v0','-29');check();assert p.evaluate('rec().tries')==1
   p.locator('#menu').click();a('lex');p.locator('#lexfind').fill('EBE');p.locator('#hits button').first.click();assert p.locator('#definition').is_visible();p.keyboard.press('Escape');p.keyboard.press('Escape')
   p.reload();a('resume');assert p.locator('[data-key=v0]').input_value()=='-29'
   p.locator('#menu').click();a('sessions')
   with p.expect_download() as event:a('export')
   dest=base/'build'/'carnet-test.json';event.value.save_as(dest)
   old=p.evaluate('session.id');a('new');p.locator('#last').fill('Test');p.locator('#first').fill('Deux');p.select_option('#promo',promo);p.locator('#identity button').click()
   assert old!=p.evaluate('session.id');p.locator('#file').set_input_files(str(dest));p.wait_for_function('session.id===vault.current && session.person.first==="Fictive"');assert old==p.evaluate('session.id')
   ok('Mobile : mauvais document, correction avant réponse, relecture, échec, lexique clavier, reprise et import/export, deux sessions distinctes')
   a('resume');goto(2);locate(2,['1-1-1','1-1-2']);answer('v0',29);p.locator('#rs0').check();a('help');a('helpNext');assert 'Réponse correcte' in check();assert p.evaluate('status(rec())')=='I'
   p.locator('#microZone summary').click();answer('micro','−7');a('micro');assert p.evaluate('rec().microOK')
   p.locator('#menu').click();a('summary');a('validation');p.locator('#mail').fill('recette@example.invalid');p.locator('#n0').fill('Les stocks.');p.locator('#n1').fill('Les flux.')
   p.evaluate("window.open=()=>null");p.locator('#send button').click();assert 'Partiel' in p.locator('#transmitInfo a').get_attribute('href')
   p.reload();assert p.evaluate('session.notes[0]')=='Les stocks.';ok('Tentative assistée, micro-transfert, ouverture bloquée, sauvegarde du bilan partiel et nouvelle ouverture possible')
   ctx.close();continue
  for i in range(1,17):
   assert_width()
   if i==1:locate(i,['1-2-2'])
   elif i==2:locate(i,['1-1-1','1-1-2']);p.locator('#rs0').check();answer('v0',29)
   elif i==15:
    for j,k in enumerate([2,0,4,1,3]):p.select_option(f'[data-key=class{j}]',['Constat chiffré','Interprétation','Hypothèse','Affirmation non démontrée','Information à vérifier'][k])
    for k,v in dict(fact1='CA +15 %',fact2='Marge nette 3,26 %',fact3='Trésorerie 66 à 47 k€',hyp='Les ventes à crédit pourraient progresser.',check1='Consulter les échéances.',check2='Comparer les contrats.').items():answer(k,v)
    p.locator('#chreview').check()
   elif i==16:
    assert ('Mission SI' if promo=='MSID1' else 'Mission RH') in p.locator('main').inner_text()
    for j in range(2):
     for k,v in dict(fact='Stock +29 k€',action='Planifier les commandes',effect='Réduire le stock moyen',cost='Former les équipes',metric='Stock moyen mensuel').items():answer(k+str(j),v)
    p.locator('#chreview').check()
   else:
    if i==5:p.locator('#chpick0').check();p.locator('#chpick2').check()
    if i==10:p.locator('#rs2').check()
    vals={3:[345],4:[240],5:[74],6:[46],7:[40],8:[30],9:[15],10:['37,5'],11:['3.3'],12:['17,0'],13:[20],14:[-72,33,47]}[i]
    for j,v in enumerate(vals):answer('v'+str(j),v)
    if i==14:
     answer('v0','0');assert 'Vérifiez' in check();answer('v0',-72)
   msg=check();assert 'correcte' in msg or 'auto-évaluée' in msg,(i,msg);a('next')
  assert p.evaluate('stats(session).done')==16 and p.evaluate('stats(session).auto')==14
  a('validation');p.locator('#mail').fill('recette@example.invalid');p.locator('#n0').fill('Je sais reconstituer la trésorerie.');p.locator('#n1').fill('Je souhaite reprendre les ratios.')
  p.evaluate('window.open=()=>null');p.locator('#send button').click();link=p.locator('#transmitInfo a').get_attribute('href')
  from urllib.parse import urlparse,parse_qs
  query=parse_qs(urlparse(link).query);assert len([k for k in query if k.startswith('entry.')])==22 and query['entry.546920483']==['Complet']
  (base/'build'/f'form-{promo}.txt').write_text(link)
  ok(promo+' : parcours complet, 14 items objectifs, 2 écrits auto-évalués, 22 champs préremplis, pas de débordement horizontal à '+str(width)+' px')
  ctx.close()
 assert not errors,errors
 ok('Aucune exception JavaScript dans les trois contextes testés.')
 browser.close()

# Verify the respondent page as a signed-out student; simply opening it creates no response.
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=__import__('shutil').which('google-chrome'),headless=True,args=['--no-sandbox'])
 anon=browser.new_context()
 public_form="https://docs.google.com/forms/d/e/1FAIpQLScKbeDaUo48UEEtUICiWjMsG6jM2Ko9JLYdRQApEYSU3fGmoA/viewform"
 page=anon.new_page()
 page.goto(public_form,wait_until='domcontentloaded')
 assert page.get_by_role('textbox').count()==22, 'Les champs doivent être ouverts hors connexion.'
 assert page.get_by_role('button',name=re.compile(r'^(submit|envoyer)$',re.I)).count()==1
 print('Google Forms : 22 champs et bouton Envoyer accessibles hors connexion.')
 browser.close()
