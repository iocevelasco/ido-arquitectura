#!/usr/bin/env bash
# Optimiza las fotos de public/images para la web.
# - Cada foto grande (proyectos, remoto, gran escala) tiene una versión de 800 px (`-800.webp`) para móvil.
# - Las bases no se recomprimen aquí: cada pasada con pérdida degrada la imagen.
# Idempotente: sólo crea lo que falta. Requiere cwebp y sips (macOS).
set -euo pipefail
shopt -s nullglob

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RESPONSIVE_DIRS=("$ROOT/public/images/proyectos" "$ROOT/public/images/remoto" "$ROOT/public/images/gran-escala")

long_side_is_width() {
  local w h
  w=$(sips -g pixelWidth "$1" | tail -1 | awk '{print $2}')
  h=$(sips -g pixelHeight "$1" | tail -1 | awk '{print $2}')
  [ "$w" -ge "$h" ]
}

resize_to() { # $1 in, $2 out, $3 px, $4 quality
  if long_side_is_width "$1"; then
    cwebp -q "$4" -quiet -metadata none -resize "$3" 0 "$1" -o "$2"
  else
    cwebp -q "$4" -quiet -metadata none -resize 0 "$3" "$1" -o "$2"
  fi
}

for dir in "${RESPONSIVE_DIRS[@]}"; do
  for f in "$dir"/*.webp "$dir"/*/*.webp; do
    case "$f" in *-800.webp) continue ;; esac
    base="${f%.webp}"
    # Versión 800 px.
    if [ ! -f "$base-800.webp" ]; then
      resize_to "$f" "$base-800.webp" 800 78
      echo "creada $base-800.webp"
    fi
  done
done

echo "listo"
