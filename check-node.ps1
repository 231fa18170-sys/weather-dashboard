# check-node.ps1
# Simple helper to diagnose Node.js / npm on Windows
# Run from project folder (PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\check-node.ps1

Write-Host "Checking Node.js and npm on this system..." -ForegroundColor Cyan

function Show-Item {
    param($title, $value)
    Write-Host "`n$title" -ForegroundColor Yellow
    if ($null -eq $value) { Write-Host "  <not found>" -ForegroundColor Red } else { Write-Host "  $value" }
}

# Check commands
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
$npmCmd = Get-Command npm -ErrorAction SilentlyContinue

Show-Item "Node executable path:" ($nodeCmd.Path)
Show-Item "npm executable path:" ($npmCmd.Path)

# Versions (if available)
if ($nodeCmd) {
    try { $v = node -v 2>$null; Show-Item "Node version:" $v } catch { Show-Item "Node version:" $null }
}
if ($npmCmd) {
    try { $v = npm -v 2>$null; Show-Item "npm version:" $v } catch { Show-Item "npm version:" $null }
}

# Check PATH entries that mention node or npm
$pathEntries = ($env:PATH -split ";") | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' }
$matching = $pathEntries | Where-Object { $_ -match '(?i)node' -or $_ -match '(?i)npm' }
Show-Item "PATH entries containing 'node' or 'npm':" ($matching -join "`n  ")

# Helpful next steps
Write-Host `n"Suggested next steps:" -ForegroundColor Green
Write-Host "  1) If Node.js is not installed, install the LTS build:"
Write-Host "       - Download installer: https://nodejs.org/ and run it (LTS recommended)"
Write-Host "       - Or use winget (Windows 10/11):" -ForegroundColor DarkCyan
Write-Host "           winget install OpenJS.NodeJS.LTS -e --source winget" -ForegroundColor Gray
Write-Host "       - Or use Chocolatey (if installed):" -ForegroundColor DarkCyan
Write-Host "           choco install nodejs-lts -y" -ForegroundColor Gray

Write-Host "  2) After install, close and re-open PowerShell (important so PATH updates)."
Write-Host "  3) Re-run this script, then run these commands in your project folder:" -ForegroundColor Green
Write-Host "       cd C:\\Users\\chand\\OneDrive\\Desktop\\ps" -ForegroundColor Gray
Write-Host "       npm install" -ForegroundColor Gray
Write-Host "       npm run dev" -ForegroundColor Gray

Write-Host `n"If you still see 'npm' not recognized, paste the full output of this script here and I'll help diagnose." -ForegroundColor Cyan

# End
