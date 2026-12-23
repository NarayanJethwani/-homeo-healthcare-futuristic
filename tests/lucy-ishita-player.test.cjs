const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const phrases = require('../scripts/lucy-ishita-phrases.json');
const player = fs.readFileSync(path.join(root, 'public/lucy/voice/ishita-player.js'),'utf8');
const app = fs.readFileSync(path.join(root, 'public/lucy/app.js'),'utf8');
function make() {
  const audio = [], calls = [];
  const pack = Object.fromEntries(Object.entries(phrases).map(([lang,obj])=>[lang,
    Object.fromEntries(Object.entries(obj).map(([id,text])=>[text,'/lucy/voice/ishita/'+lang+'-'+id+'.mp3']))]));
  class Audio {
    constructor(path) { this.path=path; audio.push(this); }
    play() { this.onplaying?.(); return Promise.resolve(); }
    pause() { this.paused=true; }
    removeAttribute() {}
    load() {}
  }
  let window = {LUCY_ISHITA_PACK:pack,Audio};
  Function('window',player)(window);
  return {p:window.LucyIshitaPlayer,audio,calls,hooks:{onStart:()=>calls.push('start'),onEnd:()=>calls.push('end'),onError:()=>calls.push('error')}};
}
test('approved phrases alone can play Ishita in three languages',()=>{
  for (const lang of ['en','hi','mr']) {
    const x=make();
    assert(x.p.hasLanguage(lang));
    assert(x.p.speak(phrases[lang].welcome,lang,.92,x.hooks));
    assert.equal(x.audio[0].path,'/lucy/voice/ishita/'+lang+'-welcome.mp3');
    assert.equal(x.audio[0].playbackRate,.92);
    assert.deepEqual(x.calls,['start']);
  }
});
test('combined clinic replies play fixed audio sequentially; action links are not read aloud',()=>{
  const x=make();
  const text=phrases.en.locations+'<br><br><a href="/contact-us">Clinic directions</a><br><br>'+phrases.en.book;
  assert(x.p.speak(text,'en',1,x.hooks));
  x.audio[0].onended(); assert.equal(x.audio[1].path,'/lucy/voice/ishita/en-book.mp3');
  x.audio[1].onended(); assert.deepEqual(x.calls,['start','end']);
});
test('arbitrary text or mixed private phrase does not play any Ishita clip',()=>{
  const x=make();
  assert.equal(x.p.speak('A synthetic visitor message','en',1,x.hooks),false);
  assert.equal(x.p.speak(phrases.en.welcome+'<br><br>patient details','en',1,x.hooks),false);
  assert.equal(x.audio.length,0);
});
test('mute cancels queued audio and outdated end callbacks',()=>{
  const x=make(); x.p.speak(phrases.en.locations+'<br><br>'+phrases.en.book,'en',1,x.hooks);
  const ended=x.audio[0].onended;
  x.p.stop(); assert(x.audio[0].paused);
  ended(); assert.equal(x.audio.length,1);
});
test('playback error invokes the fallback exactly once',()=>{
  const x=make(); x.p.speak(phrases.en.welcome,'en',1,x.hooks);
  const fail=x.audio[0].onerror;
  fail(); fail();
  assert.deepEqual(x.calls,['start','end','error']);
});
test('all voice phrases equal the current approved local copy',()=>{
  const segment=app.slice(app.indexOf('const CLINIC_GUIDE_COPY = {'),app.indexOf('    function getClinicGuideReply'));
  const copy=Function(segment+';return CLINIC_GUIDE_COPY')();
  for (const [lang,fields] of Object.entries(phrases)) for(const [key,text] of Object.entries(fields)) assert.equal(text,copy[lang][key]);
});
test('render limits and key are confined to a build-time script, not browser bundle',()=>{
  const script=fs.readFileSync(path.join(root,'scripts/generate-lucy-ishita.mjs'),'utf8');
  assert.match(script,/VERCEL_ENV !== 'preview'/);
  assert.match(script,/VERCEL_GIT_COMMIT_REF !== branch/);
  assert.match(script,/LUCY_SARVAM_RENDER_KEY/);
  assert.match(script,/speaker:'ishita_enhi_companion'/);
  assert.doesNotMatch(app+player,/LUCY_SARVAM_RENDER_KEY|api\.sarvam\.ai/);
});
