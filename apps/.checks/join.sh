# join.sh ra.png a.png b.png …
out=$1; shift; n=$#; a=(); f=""; i=0
for x in "$@"; do a+=(-i "$x"); f="$f[$i]scale=-2:1300,pad=iw+12:ih[v$i];"; i=$((i+1)); done
for k in $(seq 0 $((n-1))); do f="$f[v$k]"; done
ffmpeg -v error -y "${a[@]}" -filter_complex "${f}hstack=$n" "$out"
