<#
  Registers the Microsoft Entra ID application used by the Copilot Use Case Discovery web app.
  Must be run by a user allowed to register applications.

  Usage:  az login --tenant <tenant-id>
          ./infra/register-entra-app.ps1 -RedirectUris <hosted-url>,http://localhost:5179
#>
param(
  [string]$DisplayName = 'Uni Systems - Copilot Use Case Discovery',
  [Parameter(Mandatory = $true)][string[]]$RedirectUris
)
$ErrorActionPreference = 'Stop'

$appId = az ad app create --display-name $DisplayName --sign-in-audience AzureADMyOrg --query appId -o tsv
if ($LASTEXITCODE -ne 0 -or -not $appId) { throw 'App registration failed' }
$objectId = az ad app show --id $appId --query id -o tsv
if ($LASTEXITCODE -ne 0 -or -not $objectId) { throw 'App registration lookup failed' }

$body = @{
  spa                    = @{ redirectUris = $RedirectUris }
} | ConvertTo-Json -Depth 6 -Compress
$tmp = New-TemporaryFile
try {
  [IO.File]::WriteAllText($tmp.FullName, $body)
  az rest --method patch --url "https://graph.microsoft.com/v1.0/applications/$objectId" --headers 'Content-Type=application/json' --body "@$($tmp.FullName)"
  if ($LASTEXITCODE -ne 0) { throw 'SPA redirect configuration failed' }
} finally {
  Remove-Item $tmp
}

az ad sp create --id $appId -o none
if ($LASTEXITCODE -ne 0) { throw 'Service principal creation failed' }

Write-Host ''
Write-Host "Application (client) ID: $appId" -ForegroundColor Green
Write-Host 'Set VITE_ENTRA_CLIENT_ID in .env.production.local.'
