import json,subprocess,sys,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
for f in sys.argv[1:]:
    raw=subprocess.run(["ffmpeg","-loglevel","error","-i",f"brutos/{f}.mp4","-vn","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs,_=m.transcribe(a,language="pt",word_timestamps=True,vad_filter=False)
    out=[]
    for s in segs:
        out.append({"start":round(s.start,3),"end":round(s.end,3),"text":s.text.strip(),"words":[{"w":w.word.strip(),"s":round(w.start,3),"e":round(w.end,3),"p":round(w.probability,3)} for w in s.words]})
        print(f,f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}")
    json.dump(out,open(f+".json","w"),ensure_ascii=False,indent=1)
