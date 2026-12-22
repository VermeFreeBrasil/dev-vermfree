import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel("/root/.cache/huggingface/hub/models--Systran--faster-whisper-small/snapshots/536b0662742c02347bc0e980a01041f333bce120",device="cpu",compute_type="int8")
f,a0,a1=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
raw=subprocess.run(["ffmpeg","-loglevel","error","-ss",str(a0),"-t",str(a1-a0),"-i",f,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
segs,_=m.transcribe(np.frombuffer(raw,np.float32),language="pt",word_timestamps=True)
print("==",f)
for s in segs:
  print(" ".join(f"{w.word.strip()}[{a0+w.start:.2f}-{a0+w.end:.2f}]" for w in s.words))
