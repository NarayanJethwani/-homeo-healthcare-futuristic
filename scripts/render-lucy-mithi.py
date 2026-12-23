"""One-time offline rendering of Lucy's approved clinic phrases, not a web API.

Mithi V2 Flash model revision 1fc0dd68496a2483508ec764d310146c41ff90be
must be downloaded to --model-dir with dependencies from the upstream model
card. Install compatible pinned CPU dependencies in a dedicated environment.
No visitor text or patient information is accepted by this script.
"""
import argparse, json, os, pathlib, subprocess, sys, tempfile
os.environ['HF_HUB_OFFLINE']='1'
os.environ['TRANSFORMERS_OFFLINE']='1'
p=argparse.ArgumentParser()
p.add_argument('--model-dir',required=True,type=pathlib.Path)
p.add_argument('--voice',required=True,choices=['vaidehi','jahnavi','ahana','charvi','malini'])
p.add_argument('--threads',type=int,default=4)
args=p.parse_args()
model=args.model_dir.resolve()
root=pathlib.Path(__file__).resolve().parent.parent
phrases=json.loads((root/'scripts/lucy-ishita-phrases.json').read_text())
assert set(phrases)=={'en','hi','mr'} and all(set(fields)=={'welcome','locations','book','plans','offline'} for fields in phrases.values())
if any(not isinstance(t,str) or not t.strip() or len(t)>500 for fields in phrases.values() for t in fields.values()):
    raise ValueError('Unexpected public phrase script')
import torch, numpy as np, soundfile as sf
torch.set_num_threads(max(1,min(args.threads,8)))
torch.set_num_interop_threads(1)
sys.path.insert(0, str(model))
from run import Mithi
tts=Mithi(str(model),device='cpu')
out=root/'public/lucy/voice/mithi';out.mkdir(parents=True,exist_ok=True)
manifest={}
with tempfile.TemporaryDirectory(prefix='lucy-mithi-') as tmp:
    for lang,fields in phrases.items():
        manifest[lang]={}
        for id,text in fields.items():
            wavpath=pathlib.Path(tmp)/f'{lang}-{id}.wav'
            wav=tts.synthesize(text,lang=lang,voice=args.voice,seed=7);sr=24000
            if wav.ndim!=1 or len(wav)<12000 or not np.isfinite(wav).all() or float(np.sqrt(np.mean(wav**2)))<.005:
                raise RuntimeError(f'Invalid audio {lang}-{id}')
            sf.write(wavpath,wav,24000,subtype='PCM_16')
            name=f'{lang}-{id}.mp3'
            subprocess.run(['ffmpeg','-v','error','-y','-i',str(wavpath),'-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-ac','1','-b:a','64k',str(out/name)],check=True)
            manifest[lang][text]='/lucy/voice/mithi/'+name
            print(f'Rendered {lang}-{id}: {len(wav)/sr:.2f}s, {(out/name).stat().st_size} bytes',flush=True)
path=root/'public/lucy/voice/mithi-pack.js'
pack={'model':'Oomni/mithi-v2-flash','revision':'1fc0dd68496a2483508ec764d310146c41ff90be','voice':args.voice.title(),'clips':manifest}
path.write_text('window.LUCY_MITHI_PACK = '+json.dumps(pack,ensure_ascii=False)+';\n')
print('Mithi voice pack ready: 15 clips.',flush=True)
