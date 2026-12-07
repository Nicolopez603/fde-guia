#!/usr/bin/env bash
# Instala el material de práctica para entrevistas de FDE.
# Uso:
#   curl -fsSL https://fde-publico.vercel.app/install.sh | bash
#   curl -fsSL https://fde-publico.vercel.app/install.sh | bash -s -- [dir] [--force] [--skills cursor|claude]
#   FDE_TARBALL=archivo.tar.gz bash install.sh [dir]
#   FDE_SOURCE=./carpeta bash install.sh [dir] --skills cursor
set -euo pipefail

REPO_SLUG="Nicolopez603/fde-publico"
TARBALL_URL="https://github.com/${REPO_SLUG}/archive/refs/heads/main.tar.gz"
DEFAULT_DIR="fde"

usage() {
  cat <<'TXT'
Instala el material de práctica para entrevistas de FDE.

Uso:
  bash install.sh [directorio] [--force] [--skills cursor|claude]

  directorio    Destino (por defecto: ./fde)
  --force       Reemplaza el directorio si ya existe
  --skills cursor   Copia las skills a ./.cursor/skills
  --skills claude   Copia las skills a ~/.claude/skills

Sin git: el script baja el .tar.gz del repo. Para probar en local:
  FDE_TARBALL=archivo.tar.gz bash install.sh
  FDE_SOURCE=./carpeta bash install.sh --skills cursor

No uses sudo. No pisa un directorio existente sin --force.
TXT
}

if [ "${EUID:-$(id -u)}" -eq 0 ]; then
  echo "No corras este script como root ni con sudo." >&2
  exit 1
fi

TARGET=""
FORCE=0
SKILLS=""

while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help)
      usage
      exit 0
      ;;
    --force)
      FORCE=1
      shift
      ;;
    --skills)
      if [ $# -lt 2 ] || { [ "$2" != "cursor" ] && [ "$2" != "claude" ]; }; then
        echo "Usá --skills cursor o --skills claude." >&2
        exit 1
      fi
      SKILLS="$2"
      shift 2
      ;;
    --*)
      echo "Opción desconocida: $1" >&2
      usage >&2
      exit 1
      ;;
    *)
      if [ -n "$TARGET" ]; then
        echo "Pasaste más de un directorio: $TARGET y $1" >&2
        exit 1
      fi
      TARGET="$1"
      shift
      ;;
  esac
done

TARGET="${TARGET:-$DEFAULT_DIR}"

# No permitir destinos que pisen el sistema o el directorio actual.
case "$TARGET" in
  /|/" "*|~|"$HOME"|"$HOME/"*"/.."*|.|..|./.|./..|/*/../*)
    ;;
esac
abs_target() {
  local d="$1"
  if [ -d "$d" ]; then
    (cd "$d" && pwd)
  else
    local parent
    parent=$(dirname -- "$d")
    if [ ! -d "$parent" ]; then
      echo "No existe el directorio padre de $d" >&2
      exit 1
    fi
    echo "$(cd "$parent" && pwd)/$(basename -- "$d")"
  fi
}

if [ "$TARGET" = "/" ] || [ "$TARGET" = "." ] || [ "$TARGET" = ".." ] || [ "$TARGET" = "./." ] || [ "$TARGET" = "./.." ]; then
  echo "Directorio de destino no permitido: $TARGET" >&2
  exit 1
fi

# Evitar pisan $HOME o /.
resolved_parent=$(cd "$(dirname -- "$TARGET")" 2>/dev/null && pwd || true)
if [ "$resolved_parent" = "/" ] && [ "$(basename -- "$TARGET")" = "" ]; then
  echo "Directorio de destino no permitido: $TARGET" >&2
  exit 1
fi
if [ -d "$TARGET" ]; then
  resolved=$(cd "$TARGET" && pwd)
  if [ "$resolved" = "/" ] || [ "$resolved" = "$HOME" ]; then
    echo "Directorio de destino no permitido: $TARGET" >&2
    exit 1
  fi
fi

looks_like_repo() {
  local d="$1"
  [ -f "$d/README.md" ] && [ -d "$d/practica" ] && [ -d "$d/skills" ]
}

download_needed=1
if [ -e "$TARGET" ]; then
  if [ "$FORCE" -eq 1 ]; then
    if [ ! -d "$TARGET" ]; then
      echo "$TARGET existe y no es un directorio. No lo piso." >&2
      exit 1
    fi
    if ! looks_like_repo "$TARGET"; then
      echo "$TARGET ya existe y no parece una instalación previa de este material. No lo piso aunque pases --force. Borrálo a mano si estás seguro." >&2
      exit 1
    fi
    rm -rf -- "$TARGET"
  elif looks_like_repo "$TARGET" && [ -n "$SKILLS" ]; then
    echo "$TARGET ya está instalado. Solo copio las skills."
    download_needed=0
  else
    echo "$TARGET ya existe. Pasá --force para reemplazarlo, u otro directorio." >&2
    exit 1
  fi
fi

tmp=$(mktemp -d)
cleanup() { rm -rf -- "$tmp"; }
trap cleanup EXIT

find_repo_root() {
  local base="$1"
  if [ -f "$base/README.md" ] && [ -d "$base/practica" ]; then
    echo "$base"
    return 0
  fi
  local found
  found=$(find "$base" -mindepth 1 -maxdepth 2 -type d -name 'practica' 2>/dev/null | head -n 1 || true)
  if [ -n "$found" ]; then
    echo "$(dirname -- "$found")"
    return 0
  fi
  return 1
}

if [ "$download_needed" -eq 1 ]; then
  src_root=""
  if [ -n "${FDE_SOURCE:-}" ]; then
    if [ ! -d "$FDE_SOURCE" ]; then
      echo "FDE_SOURCE no es un directorio: $FDE_SOURCE" >&2
      exit 1
    fi
    src_root=$(cd "$FDE_SOURCE" && pwd)
  else
    tarball="${FDE_TARBALL:-}"
    if [ -z "$tarball" ]; then
      tarball="$tmp/repo.tar.gz"
      echo "Bajando $TARBALL_URL"
      if command -v curl >/dev/null 2>&1; then
        if ! curl -fsSL "$TARBALL_URL" -o "$tarball"; then
          echo "No pude bajar el repo. Si todavía es privado, el comando funciona recién cuando lo hagan público. Para probar en local: FDE_TARBALL=archivo.tar.gz bash install.sh" >&2
          exit 1
        fi
      elif command -v wget >/dev/null 2>&1; then
        if ! wget -q -O "$tarball" "$TARBALL_URL"; then
          echo "No pude bajar el repo. Si todavía es privado, el comando funciona recién cuando lo hagan público." >&2
          exit 1
        fi
      else
        echo "Hace falta curl o wget para bajar el material." >&2
        exit 1
      fi
    else
      if [ ! -f "$tarball" ]; then
        echo "No encuentro el tarball: $tarball" >&2
        exit 1
      fi
    fi
    # Extraer en un temp y exigir un único directorio raíz (o el propio árbol).
    mkdir -p "$tmp/extract"
    tar -xzf "$tarball" -C "$tmp/extract"
    src_root=$(find_repo_root "$tmp/extract") || {
      echo "El archivo bajado no parece este repo (falta README.md o practica/)." >&2
      exit 1
    }
  fi

  mkdir -p -- "$TARGET"
  # Copia sin node_modules ni builds.
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete \
      --exclude '.git/' --exclude 'node_modules/' --exclude '.vitepress/dist/' --exclude '.vitepress/cache/' --exclude '.vercel/' \
      "$src_root"/ "$TARGET"/
  else
    (cd "$src_root" && tar --exclude='.git' --exclude='node_modules' --exclude='.vitepress/dist' --exclude='.vitepress/cache' --exclude='.vercel' -cf - .) | (cd "$TARGET" && tar -xf -)
  fi
  echo "Material instalado en $TARGET"
fi

install_skills() {
  local kind="$1"
  local src="$TARGET/skills"
  if [ ! -d "$src" ]; then
    echo "No encuentro $src. ¿Instalaste el material?" >&2
    exit 1
  fi
  local dest
  if [ "$kind" = "cursor" ]; then
    dest="${CURSOR_SKILLS_DIR:-$PWD/.cursor/skills}"
  else
    dest="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
  fi
  mkdir -p -- "$dest"
  local name
  for skill in "$src"/*; do
    [ -d "$skill" ] || continue
    [ -f "$skill/SKILL.md" ] || continue
    name=$(basename -- "$skill")
    if [ -e "$dest/$name" ] && [ "$FORCE" -ne 1 ]; then
      echo "Ya existe $dest/$name. Pasá --force para reemplazarlo." >&2
      exit 1
    fi
    rm -rf -- "$dest/$name"
    mkdir -p -- "$dest/$name"
    cp -R -- "$skill"/. "$dest/$name"/
    echo "Skill $name → $dest/$name"
  done
}

if [ -n "$SKILLS" ]; then
  install_skills "$SKILLS"
fi

echo "Listo. Para leerlo: abrí $TARGET/README.md o, si tenés Node, cd $TARGET/site && npm install && npm run dev"
