#!/bin/bash
# Encargo a ChatGPT (Codex CLI con sesión iniciada): bash tools/encargo/va.sh <carpeta de salida> [nombres]. De tres en tres.
D=$(cd "$(dirname "$0")" && pwd); O=$1; shift; mkdir -p "$O"; L=${@:-retrato fotosbar lena mar1 mar2 mar3 funda mesa}
una() { n=$1; w="$O/$n.d"; mkdir -p "$w"; R=(); [ -f "$O/retrato.d/retrato.png" ] && [ "$n" = retratoclara ] && cp "$O/retrato.d/retrato.png" "$w/" && R=(-i "$w/retrato.png"); case $n in lena|fotosbar) python3 -c "from PIL import Image; import sys; Image.open('$D/../../retratos/lena.webp').convert('RGB').save('$w/ref.png')"; R=(-i "$w/ref.png");; esac
  (cd "$w" && cat "$D/comun_img.txt" "$D/$n.txt" | timeout 900 codex exec -m "${CODEX_M:-gpt-6-luna}" -c 'model_reasoning_effort="low"' --skip-git-repo-check -s workspace-write "${R[@]}" - > log.txt 2>&1); [ -f "$w/$n.png" ] && echo "bien $n" || echo "MAL $n: $(tail -1 "$w/log.txt")"; }
export -f una; export D O; printf '%s\n' $L | xargs -P 3 -I{} bash -c 'una {}'
