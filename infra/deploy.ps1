<#
  Builds the app and deploys it to Azure App Service (Linux, Node, served by pm2).
  Usage: ./infra/deploy.ps1 -ResourceGroup <resource-group> -AppName <app-name> -Subscription <subscription-id>
#>
param(
  [Parameter(Mandatory = $true)][string]$ResourceGroup,
  [Parameter(Mandatory = $true)][string]$AppName,
  [Parameter(Mandatory = $true)][string]$Subscription
)
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

$ErrorActionPreference = 'Continue'
npm run build
$ErrorActionPreference = 'Stop'
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }

$zip = Join-Path ([IO.Path]::GetTempPath()) ("copilot-discovery-{0}.zip" -f [guid]::NewGuid())
try {
  Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
  $dist = (Resolve-Path (Join-Path $PWD 'dist')).Path
  $archive = [IO.Compression.ZipFile]::Open($zip, [IO.Compression.ZipArchiveMode]::Create)
  try {
    Get-ChildItem $dist -File -Recurse | ForEach-Object {
      # ZIP entry names must use forward slashes for Linux App Service.
      $entryName = $_.FullName.Substring($dist.Length + 1).Replace('\', '/')
      [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $entryName) | Out-Null
    }
  } finally {
    $archive.Dispose()
  }
  az webapp config set --subscription $Subscription -g $ResourceGroup -n $AppName --startup-file 'pm2 serve /home/site/wwwroot --no-daemon --spa' -o none
  if ($LASTEXITCODE -ne 0) { throw 'App Service startup configuration failed' }
  az webapp deploy --subscription $Subscription -g $ResourceGroup -n $AppName --src-path $zip --type zip --clean true
  if ($LASTEXITCODE -ne 0) { throw 'Azure deployment failed' }
} finally {
  if (Test-Path $zip) { Remove-Item $zip }
}
Write-Host "Deployed: https://$AppName.azurewebsites.net" -ForegroundColor Green
