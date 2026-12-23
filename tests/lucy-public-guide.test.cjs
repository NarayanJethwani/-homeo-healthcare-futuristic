const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const app = read('public/lucy/app.js');
function between(a,b) { const s=app.indexOf(a), e=app.indexOf(b,s+1); assert(s>=0 && e>s,`Cannot find ${a}`); return app.slice(s,e); }
const linkFn = between('    function getWhatsAppLink(', '    // Load State from LocalStorage');
const guideFns = between('    const CLINIC_GUIDE_COPY', '    // Mock translators for demonstration UI');
const speechFns = between('    function isLanguageTTSSupported(', '    // Ensure voices are loaded');
const esc = app.slice(app.indexOf('function escapeHTML(str)'));
function make({lang='en',publicGuide=true,emergency=false,voices=[]}={}) {
  const sent=[],messages=[],utterances=[];
  const state={lang,ttsEnabled:true, assessmentsCompleted:{vitality:91},vitalityScore:91};
  class FakeXHR {
    open(method,url){this.method=method;this.url=url;}
    setRequestHeader(){}
    send(body){sent.push({url:this.url,body:JSON.parse(body),xhr:this});}
  }
  const window={location:{hostname:'www.homeo.healthcare'},speechSynthesis:{
    getVoices:()=>voices, cancel(){}, speak(x){utterances.push(x);}
  }};
  class Utterance { constructor(text){this.text=text;} }
  const env={publicGuide,state,window,XMLHttpRequest:FakeXHR,SpeechSynthesisUtterance:Utterance,
    checkForEmergency:()=>emergency,TRANSLATIONS:{emergency:{en:'Seek emergency care'}},
    langSelect:{},LUCY_KB:{materiaMedica:[]},MOCK_LOCAL_TRANSLATIONS:{},
    getPhoneticText:x=>x,guideVoiceRate:0.92,avatarRing:{classList:{add(){},remove(){}}},
    updateClinicGuideLabels(){},setGuideFaceState(){},appendLucyMessage:(...args)=>messages.push(args)};
  const init = Function(...Object.keys(env),linkFn+guideFns+speechFns+esc+'\nreturn {getWhatsAppLink,getClinicGuideReply,generateLucyResponse,getOfflineFallback,formatMarkdown,speakText,isLanguageTTSSupported};');
  return {...init(...Object.values(env)),sent,messages,state,utterances};
}

test('public booking links use the verified number and no health scores or fee prompt',()=>{
  const link=new URL(make().getWhatsAppLink());
  assert.equal(link.hostname,'wa.me'); assert.equal(link.pathname,'/918446056789');
  assert.match(link.searchParams.get('text'),/request an appointment/);
  assert.doesNotMatch(link.searchParams.get('text'),/91\/100|score|assessment|fee/i);
});
test('original failed booking and directions question is answered locally and completely',()=>{
  const x=make(); x.generateLucyResponse('Where are your two Baner clinics, and how can I request an appointment?');
  assert.equal(x.sent.length,0); assert.match(x.messages[0][0],/Office 404/); assert.match(x.messages[0][0],/Seema Park/); assert.match(x.messages[0][0],/href="\/#booking"/); assert.match(x.messages[0][0],/href="\/contact-us"/);
});
test('standalone directions also work without AI',()=>{
  const x=make(); x.generateLucyResponse('Please give me the clinic addresses in Baner, Pune.');
  assert.equal(x.sent.length,0); assert.match(x.messages[0][0],/Pyramid Axis/);
});
test('fees direct people to the care plan page without quoting stale prices',()=>{
  const x=make(); x.generateLucyResponse('What are your care plans and fees?');
  assert.equal(x.sent.length,0); assert.match(x.messages[0][0],/href="\/store"/);
  assert.doesNotMatch(x.messages[0][0],/₹/);
});
test('Marathi and Hindi directions use translated clinic answers',()=>{
  assert.match(make({lang:'mr'}).getClinicGuideReply('क्लिनिकचा पत्ता सांगा'),/पिरॅमिड/);
  assert.match(make({lang:'hi'}).getClinicGuideReply('क्लिनिक का पता बताइए'),/पिरामिड/);
});
test('public health questions do not leave the browser or route to legacy patient tools',()=>{
  for(const question of ['Can you explain inflammation?', 'My blood report', 'What is my vitality score?']) {
    const x=make(); x.generateLucyResponse(question);
    assert.equal(x.sent.length,0);
    assert.match(x.messages[0][0],/consult a qualified clinician/);
  }
});
test('general greetings use clinic guide copy',()=>{
  const x=make(); x.generateLucyResponse('Hello!');
  assert.equal(x.sent.length,0); assert.match(x.messages[0][0],/clinic guide/);
});
test('emergency gate runs before clinic-intent shortcuts or provider requests',()=>{
  const x=make({emergency:true}); x.generateLucyResponse('I have severe chest pain; where is the clinic?');
  assert.equal(x.sent.length,0); assert.match(x.messages[0][0],/EMERGENCY PROTOCOL/); assert.equal(x.messages[0][2],true);
});
test('public AI response markup is escaped before limited Markdown formatting',()=>{
  const x=make(); const html=x.formatMarkdown('<img src=x onerror=alert(1)> **bold**');
  assert(!html.includes('<img')); assert.match(html,/&lt;img/); assert.match(html,/<strong>bold<\/strong>/);
});
test('public speech uses available natural Indian English and adjustable rate',()=>{
  const x=make({voices:[{lang:'en-US',name:'US'},{lang:'en-IN',name:'India'},{lang:'en-IN',name:'India Natural'}]});
  x.speakText('Hello'); const voice=x.utterances[0];
  assert.equal(voice.lang,'en-IN'); assert.equal(voice.voice.name,'India Natural'); assert.equal(voice.rate,0.92);
  x.state.ttsEnabled=false; x.speakText('Muted'); assert.equal(x.utterances.length,1);
});
test('existing non-public route, US voice and state remain independently scoped',()=>{
  const x=make({publicGuide:false,voices:[{lang:'en-US',name:'US'},{lang:'en-IN',name:'India Natural'}]});
  x.generateLucyResponse('Can you explain inflammation?'); assert.equal(x.sent[0].url,'https://portal.homeo.healthcare/api/consult-ai');
  x.speakText('Hello'); assert.equal(x.utterances[0].lang,'en-US');
});
test('launcher enables guide only on supported public view; portal and store guards remain',()=>{
  const tsx=read('src/components/LucyButton.tsx'); const html=read('public/lucy/index.html');
  assert.match(tsx,/publicGuide=true/); assert.match(tsx,/isPortalHost \|\| isPricingRoute/);
  assert.match(tsx,/aria-label="Ask Lucy, AI clinic guide"/);
  assert.match(html,/data-clinic-action href="\/#booking"/); assert.match(html,/data-clinic-action href="\/store"/); assert.match(html,/data-clinic-action href="\/contact-us"/);
});
test('homepage shows both clinics, consistent experience, labeled educational dilution visualizer',()=>{
  const hero=read('src/components/Hero.tsx'); const dilution=read('src/components/PotencySimulator.tsx');
  assert.match(hero,/20\+ Years of Clinical Experience/); assert.doesNotMatch(hero,/25\+ Years/);
  assert.match(hero,/Pyramid Axis &amp; Seema Park/);
  assert.match(dilution,/Educational Dilution Visualizer/); assert.match(dilution,/does not simulate clinical effects/);
});
test('microphone header override remains limited to exact clinic hosts and relevant paths',()=>{
  const config=read('next.config.ts');
  assert.match(config,/microphone=\(\)/); assert.match(config,/"www.homeo.healthcare", "homeo.healthcare"/);
  assert.match(config,/\["\/", "\/lucy\/:path\*"\]/); assert.match(config,/microphone=\(self\)/);
});
test('compact generated portrait exists as WebP and stays under 50KB',()=>{
  const avatar=fs.readFileSync(path.join(root,'public/lucy/assets/lucy_guide.webp'));
  assert.equal(avatar.subarray(8,12).toString(),'WEBP'); assert(avatar.length < 50000);
});

test('face view offers an explicitly labeled portrait fallback and actual speech-state hooks',()=>{
  const html=read('public/lucy/index.html'), css=read('public/lucy/styles.css');
  assert.match(html,/id="clinic-face-toggle"/); assert.match(html,/Portrait preview/);
  assert.match(html,/id="clinic-face-stage"[^>]+hidden/);
  assert.match(app,/setGuideFaceState\('listening'\)/);
  assert.match(app,/setGuideFaceState\('speaking'\)/);
  assert.match(app,/setGuideFaceState\('thinking'\)/);
  assert.match(css,/prefers-reduced-motion/);
});

test('public voice requires local recognition and deliberate transcript submission',()=>{
  assert.match(app, /if \('processLocally' in recognition\) recognition.processLocally = true/);
  assert.match(app, /return; \/\/ Review or edit the transcript/);
  assert.match(app, /window.addEventListener\('pagehide'/);
  assert.match(app, /recognition.abort\(\)/);
  const tsx=read('src/components/LucyButton.tsx');
  assert.match(tsx, /hasOpened && isOpen &&/);
  assert.match(tsx, /Close and end chat/);
});
test('face panel maintains a compact layout with scrollable conversation',()=>{
  const css=read('public/lucy/styles.css');
  assert.match(css, /body.public-clinic-guide \.chat-thread \{ flex: 1 1 0; min-height: 0; overflow-y: auto/);
  assert.match(css, /body.public-clinic-guide \.quick-chips-wrapper \{ display: none/);
  assert.match(css, /grid-template-columns: 98px minmax\(0, 1fr\)/);
});
