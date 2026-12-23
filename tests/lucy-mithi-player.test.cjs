const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const phrases = require('../scripts/lucy-ishita-phrases.json');
const player = fs.readFileSync(path.join(root, 'public/lucy/voice/mithi-player.js'),'utf8');
const app = fs.readFileSync(path.join(root, 'public/lucy/app.js'),'utf8');
function make(audioVersion) {
  const audio = [], calls = [];
  const pack = Object.fromEntries(Object.entries(phrases).map(([lang,obj])=>[lang,
    Object.fromEntries(Object.entries(obj).map(([id,text])=>[text,'/lucy/voice/mithi/'+lang+'-'+id+'.mp3']))]));
  class Audio {
    constructor(path) { this.path=path; audio.push(this); }
    play() { this.onplaying?.(); return Promise.resolve(); }
    pause() { this.paused=true; }
    removeAttribute() {}
    load() {}
  }
  let window = {LUCY_MITHI_PACK:{voice:"Vaidehi",clips:pack,audioVersion},Audio};
  Function('window',player)(window);
  return {p:window.LucyMithiPlayer,audio,calls,hooks:{onStart:()=>calls.push('start'),onEnd:()=>calls.push('end'),onError:()=>calls.push('error')}};
}
test('approved phrases alone can play Mithi in three languages',()=>{
  for (const lang of ['en','hi','mr']) {
    const x=make();
    assert(x.p.hasLanguage(lang));
    assert(x.p.speak(phrases[lang].welcome,lang,.92,x.hooks));
    assert.equal(x.audio[0].path,'/lucy/voice/mithi/'+lang+'-welcome.mp3');
    assert.equal(x.audio[0].playbackRate,.92);
    assert.deepEqual(x.calls,['start']);
  }
});
test('combined clinic replies play fixed audio sequentially; action links are not read aloud',()=>{
  const x=make();
  const text=phrases.en.locations+'<br><br><a href="/contact-us">Clinic directions</a><br><br>'+phrases.en.book;
  assert(x.p.speak(text,'en',1,x.hooks));
  x.audio[0].onended(); assert.equal(x.audio[1].path,'/lucy/voice/mithi/en-book.mp3');
  x.audio[1].onended(); assert.deepEqual(x.calls,['start','end']);
});
test('arbitrary text or mixed private phrase does not play any Mithi clip',()=>{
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

test('public language changes speak the approved greeting rather than legacy advice',()=>{
  assert.match(app,/publicGuide && CLINIC_GUIDE_COPY\[newLang\]/);
  assert.match(app,/appendLucyMessage\(CLINIC_GUIDE_COPY\[newLang\]\.welcome, false\)/);
});

test('rendered Vaidehi pack is complete and matches the 15 approved phrases',()=>{
  const manifestRaw=readFile('public/lucy/voice/mithi-pack.js');
  const window={}; Function('window',manifestRaw)(window);
  const pack=window.LUCY_MITHI_PACK;
  assert.equal(pack.voice,'Vaidehi');
  assert.equal(pack.audioVersion,'2.6.4');
  assert.equal(pack.model,'Oomni/mithi-v2-flash');
  for(const [lang,fields] of Object.entries(phrases)) {
    assert.equal(Object.keys(pack.clips[lang]).length,5);
    for(const [id,phrase] of Object.entries(fields)){
      const src=pack.clips[lang][phrase];
      assert.equal(src,'/lucy/voice/mithi/'+lang+'-'+id+'.mp3');
      const audio=fs.readFileSync(path.join(root,'public',src));
      assert(audio.length>1000 && (audio.subarray(0,3).toString()==='ID3' || (audio[0]===0xff && (audio[1]&0xe0)===0xe0)));
    }
  }
});
function readFile(p){return fs.readFileSync(path.join(root,p),'utf8')}

test('tuned clips are cache-busted and pitch-preserved; speed updates the entire reply',()=>{
  const x=make('2.6.4');
  assert(x.p.speak(phrases.mr.locations+'<br><br>'+phrases.mr.book,'mr',1,x.hooks));
  assert.equal(x.audio[0].path,'/lucy/voice/mithi/mr-locations.mp3?v=2.6.4');
  assert.equal(x.audio[0].preservesPitch,true);
  x.p.setRate(0.85);
  assert.equal(x.audio[0].playbackRate,0.85);
  x.audio[0].onended();
  assert.equal(x.audio[1].playbackRate,0.85);
  assert.equal(x.audio[1].preservesPitch,true);
  x.p.setRate(999); assert.equal(x.audio[1].playbackRate,1.2);
  x.p.setRate(NaN); assert.equal(x.audio[1].playbackRate,1);
});
test('UI defaults to tuned natural pace and retains slow and brisk choices',()=>{
  const html=readFile('public/lucy/index.html');
  assert.match(html,/<option value="1" selected>Natural<\/option>/);
  assert.match(html,/<option value="0.85">Slow<\/option>/);
  assert.match(html,/<option value="1.12">Brisk<\/option>/);
  assert.match(app,/let guideVoiceRate = 1;/);
  assert.match(app,/LucyMithiPlayer\?\.setRate\(rate\)/);
});
