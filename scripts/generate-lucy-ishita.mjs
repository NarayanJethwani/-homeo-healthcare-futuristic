/**
 * One-time, protected Vercel preview rendering of a finite set of public clinic
 * phrases. No runtime endpoint or API key in the browser. No private data.
 * The render key is temporary: remove after exporting the licensed MP3s.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const key = process.env.LUCY_SARVAM_RENDER_KEY;
const branch = 'codex/lucy-public-guide-20261223';
if (!key || process.env.VERCEL_ENV !== 'preview' || process.env.VERCEL_GIT_COMMIT_REF !== branch) {
  console.log('Lucy Ishita render skipped; no preview-only render key.');
  process.exit(0);
}
const phrases = JSON.parse(await readFile(new URL('./lucy-ishita-phrases.json', import.meta.url), 'utf8'));
const ids = ['welcome','locations','book','plans','offline'];
const languages = {en:'en-IN',hi:'hi-IN',mr:'mr-IN'};
const records = Object.keys(languages).flatMap(lang => ids.map(id => ({lang,id,text:phrases[lang]?.[id]})));
if (records.some(r => typeof r.text !== 'string' || r.text.length < 1 || r.text.length > 500)
    || records.reduce((n,r)=>n+r.text.length,0)>4000) throw new Error('Unexpected Lucy voice script; no generation attempted.');
const target = resolve('public/lucy/voice/ishita');
await mkdir(target,{recursive:true});
const pack = {};
for (const {lang,id,text} of records) {
  try {
    const res = await fetch('https://api.sarvam.ai/text-to-speech',{
      method:'POST',
      headers:{'api-subscription-key':key,'Content-Type':'application/json'},
      body:JSON.stringify({text,language_code:languages[lang],model:'bulbul:v4-flash',
        speaker:'ishita_enhi_companion',pace:1.0,speech_sample_rate:24000,output_audio_codec:'mp3'}),
      signal:AbortSignal.timeout(20000)
    });
    if (!res.ok) {
      console.warn('Lucy Ishita render ended with provider HTTP '+res.status+'; browser voice remains available.');
      break;
    }
    const data = await res.json();
    if (typeof data.audios?.[0] !== 'string') throw new Error('No audio');
    const bytes = Buffer.from(data.audios[0],'base64');
    if (bytes.length<512 || bytes.length>2_000_000 ||
       !(bytes.subarray(0,3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1]&0xe0) === 0xe0))) throw new Error('Invalid MP3');
    const name = lang+'-'+id+'.mp3';
    await writeFile(resolve(target,name),bytes);
    (pack[lang] ||= {})[text]='/lucy/voice/ishita/'+name;
    console.log('Lucy Ishita rendered '+lang+'-'+id);
  } catch (_) {
    console.warn('Lucy Ishita render ended unexpectedly; browser voice remains available.');
    break;
  }
}
await writeFile(resolve('public/lucy/voice/ishita-pack.js'),'window.LUCY_ISHITA_PACK = '+JSON.stringify(pack)+';\n');
console.log('Lucy Ishita static clips ready: '+Object.values(pack).reduce((sum,group)=>sum+Object.keys(group).length,0)+' of 15.');
