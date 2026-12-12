$ErrorActionPreference = 'Stop'

$rulesRepo = $PSScriptRoot
$sourceRoot = Split-Path -Parent $rulesRepo
$sourceParent = Split-Path -Parent $sourceRoot
$roots = @(
    $sourceRoot,
    (Join-Path $sourceParent 'IDMJI'),
    (Join-Path $sourceParent 'CTC'),
    (Join-Path $sourceParent 'Tecnocom')
) | Where-Object { Test-Path -LiteralPath $_ }

$centralStatus = git -C $rulesRepo status --porcelain
if ($centralStatus) {
    throw 'El repositorio central tiene cambios sin publicar. Haz commit y push antes de sincronizar.'
}
git -C $rulesRepo pull --ff-only
if ($LASTEXITCODE -ne 0) { throw 'No se pudo actualizar el repositorio central.' }

$projects = foreach ($root in $roots) {
    foreach ($directory in Get-ChildItem -LiteralPath $root -Directory -Force) {
        if ($directory.FullName -ne $rulesRepo -and
            (Test-Path -LiteralPath (Join-Path $directory.FullName '.git')) -and
            (Test-Path -LiteralPath (Join-Path $directory.FullName '.sweetmesoft-rules'))) {
            $directory.FullName
        }
    }
}

$failures = @()
foreach ($project in $projects) {
    Write-Host "Updating $project"
    git -C $project submodule update --remote --merge -- .sweetmesoft-rules
    if ($LASTEXITCODE -ne 0) { $failures += $project }
}

if ($failures.Count -gt 0) {
    Write-Warning ('Failed projects: ' + ($failures -join ', '))
    exit 1
}
Write-Host "Updated shared rules in $($projects.Count) repositories. Commit and push each project's submodule update to share it with other clones."