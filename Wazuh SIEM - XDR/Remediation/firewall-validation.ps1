# Read-only verification of local and effective firewall policy.
Get-NetFirewallProfile | Select-Object Name,Enabled,DefaultInboundAction,LogBlocked
Get-NetFirewallRule -PolicyStore ActiveStore -Name 'WazuhLab-*' -ErrorAction SilentlyContinue | ForEach-Object {
    $_ | Select-Object Name,Enabled,Direction,Action,Profile
    $_ | Get-NetFirewallPortFilter | Select-Object Protocol,LocalPort
    $_ | Get-NetFirewallAddressFilter | Select-Object RemoteAddress
}
Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled,AntivirusSignatureLastUpdated
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10
