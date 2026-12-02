$ErrorActionPreference = 'Stop'
$repoRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
$runtimeNode = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
if (Test-Path -LiteralPath $runtimeNode) { $nodeCommand = $runtimeNode }
else { $nodeCommand = (Get-Command node -ErrorAction Stop).Source }
$major = [int]((& $nodeCommand --version).TrimStart('v').Split('.')[0])
if ($major -lt 24) { throw '此repo需要Node.js 24以上。請安裝後重試。' }
Push-Location -LiteralPath $repoRoot
try {
    & $nodeCommand games/cocoon/verify.mjs
    if ($LASTEXITCODE -ne 0) { throw 'COCOON資料檢查失敗，停止啟動。' }
    & $nodeCommand scripts/build.mjs
    if ($LASTEXITCODE -ne 0) { throw '本機建置失敗，停止啟動。' }
    Write-Host 'COCOON: http://127.0.0.1:4190/game-companion/games/cocoon/'
    & $nodeCommand server.mjs
} finally { Pop-Location }
