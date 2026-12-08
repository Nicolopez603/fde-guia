# Instala el material de práctica para entrevistas de FDE.
#   irm https://fde-guia.vercel.app/install.ps1 -OutFile install.ps1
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

$RepoSlug = "Nicolopez603/fde-guia"
$RepoUrl = "https://github.com/$RepoSlug.git"

if ($Help) {
    @"
Instala el material de práctica para entrevistas de FDE.

Uso:
  .\install.ps1 [[-Target] directorio] [-Force] [-Skills cursor|claude]

  directorio        Destino (por defecto: .\fde)
  -Force            Reemplaza el directorio si ya existe
  -Skills cursor    Copia las skills a .\.cursor\skills
  -Skills claude    Copia las skills a ~\.claude\skills

La descarga completa usa Git con acceso al repositorio privado. Sin Git, usá una copia o un archivo local:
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
        # Se reemplaza después de obtener la fuente.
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
            if ($tarball) {
                if (-not (Test-Path -LiteralPath $tarball -PathType Leaf)) {
                    throw "No encuentro el archivo: $tarball"
                }
                $extract = Join-Path $tmp "extract"
                New-Item -ItemType Directory -Path $extract | Out-Null
                tar -xzf $tarball -C $extract
                if ($LASTEXITCODE -ne 0) { throw "No se pudo extraer $tarball" }
                $srcRoot = Find-RepoRoot $extract
                if (-not $srcRoot) { throw "El archivo no contiene una copia de la guía." }
            } else {
                $srcRoot = Join-Path $tmp "repo"
                if (Get-Command git -ErrorAction SilentlyContinue) {
                    git clone --depth 1 --branch main -- $RepoUrl $srcRoot
                    if ($LASTEXITCODE -ne 0) { throw "Git necesita acceso a $RepoSlug. Guía en texto: https://fde-guia.vercel.app/llms-full.txt" }
                } else {
                    throw "Instalá Git o indicá FDE_SOURCE o FDE_TARBALL. Guía en texto: https://fde-guia.vercel.app/llms-full.txt"
                }
            }
        }
        if ($Force -and (Test-Path -LiteralPath $Target)) {
            $separator = [IO.Path]::DirectorySeparatorChar
            $targetPrefix = (Resolve-Path -LiteralPath $Target).Path.TrimEnd($separator) + $separator
            $sourcePrefix = (Resolve-Path -LiteralPath $srcRoot).Path.TrimEnd($separator) + $separator
            if ($sourcePrefix.StartsWith($targetPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                throw "La fuente está dentro del destino."
            }
            Remove-Item -LiteralPath $Target -Recurse -Force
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
