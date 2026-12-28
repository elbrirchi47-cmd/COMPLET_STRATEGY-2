$ErrorActionPreference = 'Stop'
$ExpectedRemote = 'https://github.com/elbrirchi47-cmd/spin-global.git'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Git n'est pas installé. Installe Git for Windows puis relance ce script."
}
if (-not (Test-Path '.git')) { git init }
git branch -M main
git add .

git diff --cached --quiet
if ($LASTEXITCODE -eq 1) {
  git commit -m "Publish SPIN Global"
} elseif ($LASTEXITCODE -gt 1) {
  throw "Impossible de vérifier l'index Git."
}

$Remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or -not $Remote) {
  git remote add origin $ExpectedRemote
} elseif ($Remote.TrimEnd('/') -ne $ExpectedRemote.TrimEnd('/')) {
  throw "Le remote origin existe déjà et pointe vers $Remote. Vérifie-le avant de continuer."
}

git push -u origin main
Write-Host "Code envoyé. Dans GitHub, vérifie Settings > Pages > Source : GitHub Actions."
Write-Host "Adresse attendue : https://elbrirchi47-cmd.github.io/spin-global/"
