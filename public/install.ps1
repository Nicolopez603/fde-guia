# Instala el material de práctica para entrevistas de FDE.
#   irm https://fde-publico.vercel.app/install.ps1 -OutFile install.ps1
#   .\install.ps1 [[-Target] dir] [-Force] [-Skills cursor|claude]
#   $env:FDE_TARBALL = "archivo.tar.gz"; .\install.ps1
[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [string]$Target = "fde",
    [switch]$Force,
    [ValidateSet("cursor", "claude")]
    [string]$Skills,
    [switch]$Help
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$RepoSlug = "Nicolopez603/fde-publico"
$TarballUrl = "https://github.com/$RepoSlug/archive/refs/heads/main.tar.gz"

if ($Help) {
    @"
Instala el material de práctica para entrevistas de FDE.

Uso:
  .\install.ps1 [[-Target] directorio] [-Force] [-Skills cursor|claude]

  directorio        Destino (por defecto: .\fde)
  -Force            Reemplaza el directorio si ya existe
  -Skills cursor    Copia las skills a .\.cursor\skills
  -Skills claude    Copia las skills a ~\.claude\skills

Sin git: el script baja el .tar.gz del repo. Para probar en local:
  `$env:FDE_TARBALL = "archivo.tar.gz"; .\install.ps1
  `$env:FDE_SOURCE = ".\carpeta"; .\install.ps1 -Skills cursor
"@ | Write-Host
    exit 0
}

$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($identity)
if ($principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-Error "No corras este script como administrador."
    exit 1
}

function Test-LooksLikeRepo([string]$Dir) {
    return (Test-Path -LiteralPath (Join-Path $Dir "README.md")) -and
           (Test-Path -LiteralPath (Join-Path $Dir "practica")) -and
           (Test-Path -LiteralPath (Join-Path $Dir "skills"))
}

function Find-RepoRoot([string]$Base) {
    if ((Test-Path -LiteralPath (Join-Path $Base "README.md")) -and (Test-Path -LiteralPath (Join-Path $Base "practica"))) {
        return $Base
    }
    $found = Get-ChildItem -LiteralPath $Base -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        if ((Test-Path -LiteralPath (Join-Path $_.FullName "README.md")) -and (Test-Path -LiteralPath (Join-Path $_.FullName "practica"))) {
            $_.FullName
        }
    } | Select-Object -First 1
    return $found
}

if ($Target -in @("/", ".", "..", ".\.", ".\..", "~") -or $Target -eq $HOME) {
    Write-Error "Directorio de destino no permitido: $Target"
    exit 1
}

$downloadNeeded = $true
if (Test-Path -LiteralPath $Target) {
    if ($Force) {
        if (-not (Test-Path -LiteralPath $Target -PathType Container)) {
            Write-Error "$Target existe y no es un directorio. No lo piso."
            exit 1
        }
        if (-not (Test-LooksLikeRepo $Target)) {
            Write-Error "$Target ya existe y no parece una instalación previa de este material. No lo piso aunque pases -Force. Borrálo a mano si estás seguro."
            exit 1
        }
        Remove-Item -LiteralPath $Target -Recurse -Force
    } elseif ((Test-LooksLikeRepo $Target) -and $Skills) {
        Write-Host "$Target ya está instalado. Solo copio las skills."
        $downloadNeeded = $false
    } else {
        Write-Error "$Target ya existe. Pasá -Force para reemplazarlo, u otro directorio."
        exit 1
    }
}

if ($downloadNeeded) {
    $tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("fde-install-" + [guid]::NewGuid().ToString("n"))
    New-Item -ItemType Directory -Path $tmp | Out-Null
    try {
        $srcRoot = $env:FDE_SOURCE
        if ($srcRoot) {
            if (-not (Test-Path -LiteralPath $srcRoot -PathType Container)) {
                Write-Error "FDE_SOURCE no es un directorio: $srcRoot"
                exit 1
            }
            $srcRoot = (Resolve-Path -LiteralPath $srcRoot).Path
        } else {
            $tarball = $env:FDE_TARBALL
            if (-not $tarball) {
                $tarball = Join-Path $tmp "repo.tar.gz"
                Write-Host "Bajando $TarballUrl"
                try {
                    Invoke-WebRequest -Uri $TarballUrl -OutFile $tarball -UseBasicParsing
                } catch {
                    Write-Error "No pude bajar el repo. Si todavía es privado, el comando funciona recién cuando lo hagan público. Para probar en local: `$env:FDE_TARBALL = 'archivo.tar.gz'; .\install.ps1"
                    exit 1
                }
            } elseif (-not (Test-Path -LiteralPath $tarball -PathType Leaf)) {
                Write-Error "No encuentro el tarball: $tarball"
                exit 1
            }
            $extract = Join-Path $tmp "extract"
            New-Item -ItemType Directory -Path $extract | Out-Null
            tar -xzf $tarball -C $extract
            $srcRoot = Find-RepoRoot $extract
            if (-not $srcRoot) {
                Write-Error "El archivo bajado no parece este repo (falta README.md o practica/)."
                exit 1
            }
        }
        New-Item -ItemType Directory -Path $Target | Out-Null
        $destAbs = (Resolve-Path -LiteralPath $Target).Path
        Get-ChildItem -LiteralPath $srcRoot -Force | ForEach-Object {
            if ($_.Name -in @(".git", "node_modules", ".vercel")) { return }
            Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $destAbs $_.Name) -Recurse -Force
        }
        Write-Host "Material instalado en $Target"
    } finally {
        Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
    }
}

if ($Skills) {
    $src = Join-Path $Target "skills"
    if (-not (Test-Path -LiteralPath $src -PathType Container)) {
        Write-Error "No encuentro $src. ¿Instalaste el material?"
        exit 1
    }
    if ($Skills -eq "cursor") {
        $dest = if ($env:CURSOR_SKILLS_DIR) { $env:CURSOR_SKILLS_DIR } else { Join-Path (Get-Location) ".cursor\skills" }
    } else {
        $dest = if ($env:CLAUDE_SKILLS_DIR) { $env:CLAUDE_SKILLS_DIR } else { Join-Path $HOME ".claude\skills" }
    }
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
    Get-ChildItem -LiteralPath $src -Directory | ForEach-Object {
        $skillFile = Join-Path $_.FullName "SKILL.md"
        if (-not (Test-Path -LiteralPath $skillFile)) { return }
        $outDir = Join-Path $dest $_.Name
        if ((Test-Path -LiteralPath $outDir) -and -not $Force) {
            Write-Error "Ya existe $outDir. Pasá -Force para reemplazarlo."
            exit 1
        }
        if (Test-Path -LiteralPath $outDir) {
            Remove-Item -LiteralPath $outDir -Recurse -Force
        }
        Copy-Item -LiteralPath $_.FullName -Destination $outDir -Recurse
        Write-Host "Skill $($_.Name) → $outDir"
    }
}

Write-Host "Listo. Para leerlo: abrí $Target\README.md o, si tenés Node, cd $Target\site; npm install; npm run dev"
