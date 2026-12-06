# Renders the README images and the social preview from docs/shot.html with headless Edge or Chrome.
# Run from anywhere: powershell -ExecutionPolicy Bypass -File docs/make-images.ps1
$ErrorActionPreference = 'Stop'
$docs = $PSScriptRoot
$out = Join-Path $docs 'images'
New-Item -ItemType Directory -Force $out | Out-Null

$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Edge or Chrome is needed to render the images.' }

$page = ([Uri](Join-Path $docs 'shot.html')).AbsoluteUri
# view, width, height (CSS pixels), scale
$shots = @(
  @('card-dark', 516, 1310, 2),
  @('card-light', 516, 1310, 2),
  @('slider', 516, 254, 2),
  @('editor', 576, 1200, 2),
  @('social', 1280, 640, 1)
)
$profile = Join-Path ([IO.Path]::GetTempPath()) 'hue-room-card-shots'
foreach ($s in $shots) {
  $file = Join-Path $out ($s[0] + '.png')
  if (Test-Path $file) { Remove-Item $file }
  # The browser logs harmless notices to stderr; run it as a separate process so they don't stop the script.
  $args = @('--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', "--user-data-dir=`"$profile`"",
    "--force-device-scale-factor=$($s[3])", "--window-size=$($s[1]),$($s[2])",
    "--screenshot=`"$file`"", "`"$page`?view=$($s[0])`"")
  Start-Process -FilePath $browser -ArgumentList $args -Wait -WindowStyle Hidden
  if (-not (Test-Path $file)) { throw "No image for $($s[0])" }
  Write-Host $file
}
