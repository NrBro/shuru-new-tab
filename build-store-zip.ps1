# Build a clean Chrome Web Store submission ZIP (excludes docs/dev/git/marketing assets)
$ErrorActionPreference = "Stop"
$manifest = Get-Content -Raw "manifest.json" | ConvertFrom-Json
$version = $manifest.version
$outZip = "shuru-new-tab-$version-store.zip"

if (Test-Path $outZip) { Remove-Item $outZip -Force }

$stage = Join-Path $env:TEMP "shuru-store-stage-$version"
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Path $stage | Out-Null

$include = @(
    "manifest.json",
    "index.html",
    "style.css",
    "shuru.css",
    "shuru-pro.css",
    "privacy-policy.html",
    "LICENSE",
    "NOTICE",
    "scripts",
    "locales",
    "favicon",
    "fonts",
    "images",
    "svgs",
    "docs"
)

foreach ($item in $include) {
    if (Test-Path $item) {
        Copy-Item -Path $item -Destination $stage -Recurse -Force
    }
}

Compress-Archive -Path "$stage\*" -DestinationPath $outZip -CompressionLevel Optimal
Remove-Item $stage -Recurse -Force

$kb = [math]::Round((Get-Item $outZip).Length / 1KB, 1)
Write-Host "Built clean Chrome Web Store package: $outZip ($kb KB)" -ForegroundColor Green
