#!/bin/bash
# uso: mk.sh hook h0 h1 body b0 b1 out
set -e
H=$1; H0=$2; H1=$3; BD=$4; B0=$5; B1=$6; OUT=$7
L=$(python3 -c "print(round(($H1-$H0)+($B1-$B0),3))")
ffmpeg -y -loglevel error -ss $H0 -to $H1 -i $H -ss $B0 -to $B1 -i $BD -i terca/card_flat.mp4 -filter_complex "
[0:v]fps=30,format=yuv420p,setsar=1,settb=AVTB,setpts=PTS-STARTPTS[v0];[1:v]fps=30,format=yuv420p,setsar=1,settb=AVTB,setpts=PTS-STARTPTS[v1];
[0:a]aresample=48000,asetpts=PTS-STARTPTS,afade=t=out:st=$(python3 -c "print($H1-$H0-0.04)"):d=0.04[a0];[1:a]aresample=48000,asetpts=PTS-STARTPTS,afade=t=in:d=0.04[a1];
[v0][a0][v1][a1]concat=n=2:v=1:a=1[vb][ab];
[2:v]fps=30,format=yuv420p,setsar=1,settb=AVTB,setpts=PTS-STARTPTS[vc];
[vb][vc]xfade=transition=fade:duration=0.5:offset=$(python3 -c "print($L-0.5)")[v];
[ab]afade=t=out:st=$(python3 -c "print($L-0.2)"):d=0.2,apad=pad_dur=4.5,atrim=0:$(python3 -c "print($L+4.0)")[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 160k -movflags +faststart $OUT
ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT
