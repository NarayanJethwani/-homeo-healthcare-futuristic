"""Offline post-production of Lucy's existing 15 approved Vaidehi recordings.

Run once with source directory of original Mithi recordings and a distinct output
directory. No new synthesis, external service, voice cloning, or visitor data.
Never run on already-tuned clips. Source for the 2.6.4 preview: bf6b5b68.
"""
import argparse, pathlib, subprocess
TEMPO = {
    "en-welcome": 1.10, "en-locations": 1.11, "en-book": 1.07, "en-plans": 1.01, "en-offline": 1.06,
    "hi-welcome": 1.05, "hi-locations": 1.09, "hi-book": 1.02, "hi-plans": 1.03, "hi-offline": 1.03,
    "mr-welcome": 1.07, "mr-locations": 1.09, "mr-book": 1.07, "mr-plans": 1.06, "mr-offline": 1.07,
}
p=argparse.ArgumentParser()
p.add_argument("source",type=pathlib.Path)
p.add_argument("destination",type=pathlib.Path)
args=p.parse_args()
if args.source.resolve()==args.destination.resolve():
    p.error("Use a separate destination; do not overwrite originals.")
args.destination.mkdir(parents=True,exist_ok=True)
for name,speed in TEMPO.items():
    src=args.source/(name+".mp3")
    out=args.destination/(name+".mp3")
    # Reduce only pauses longer than 0.9 seconds, retaining 0.45 seconds.
    # The original Marathi directions clip has a measured 1.62s near-silent gap.
    # Keep other pauses, consonants and all spoken words intact. atempo preserves pitch.
    filters=[]
    if name=="mr-locations":
        # This edit is specific to the original measured audio. Refuse to use it on a different rendering.
        import hashlib
        expected="926dc6be38fcccb73dd784984bd863ae4357c897e921ff3c6b9d1804c4c5b135"
        if hashlib.sha256(src.read_bytes()).hexdigest()!=expected:
            raise ValueError("Marathi directions original does not match; verify silence before editing.")
        filters=["[0:a]asplit=2[a][b];[a]atrim=end=4.40,asetpts=PTS-STARTPTS[x];[b]atrim=start=5.57,asetpts=PTS-STARTPTS[y];[x][y]concat=n=2:v=0:a=1,"]
    af=f"atempo={speed},highpass=f=75,equalizer=f=2600:t=o:w=1:g=1.2,loudnorm=I=-18:TP=-2:LRA=7"
    cmd=["ffmpeg","-v","error","-xerror","-y","-i",str(src)]
    if filters: cmd+=["-filter_complex",filters[0]+af]
    else: cmd+=["-af",af]
    cmd+=["-ar","24000","-ac","1","-b:a","96k",str(out)]
    subprocess.run(cmd,check=True)
    subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(out),"-f","null","-"],check=True)
    print("Tuned",name,flush=True)
