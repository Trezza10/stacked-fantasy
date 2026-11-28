. "$PSScriptRoot/common.ps1"
$tailscaleCommand = Get-Command tailscale -ErrorAction SilentlyContinue
$tailscalePath = if ($tailscaleCommand) { $tailscaleCommand.Source } else { 'C:/Program Files/Tailscale/tailscale.exe' }
if (!(Test-Path -LiteralPath $tailscalePath)) { throw 'Install Tailscale on PC and phone, sign both into the same tailnet, then rerun. See docs/PHONE_SETUP.md.' }
$raw = & $tailscalePath status --json
Assert-NativeExit 'Tailscale status'
$status = $raw | ConvertFrom-Json
if ($status.BackendState -ne 'Running') { throw 'Sign into Tailscale on this PC first.' }
$dnsName = $status.Self.DNSName.TrimEnd('.')
if (!$dnsName) { throw 'Enable MagicDNS/HTTPS in your Tailscale settings first.' }
Write-Host "Start the app in another terminal: .\scripts\dev-start.ps1 -PreviewHost $dnsName"
Write-Host 'Tailscale may ask you to enable HTTPS in your tailnet.'
& $tailscalePath serve --bg http://127.0.0.1:4200
Assert-NativeExit 'Private Tailscale Serve'
New-Item -ItemType Directory -Force "$RepoRoot/.dev" | Out-Null
@{ hostname = $dnsName } | ConvertTo-Json | Set-Content -LiteralPath "$RepoRoot/.dev/preview.json" -Encoding utf8
Write-Host "Private phone URL: https://$dnsName"
Write-Host 'Only signed-in devices allowed by your tailnet policy can connect. No Funnel/public sharing configured.'
