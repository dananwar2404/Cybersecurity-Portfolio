# Reconstructed example for an isolated Windows lab. Run elevated.
# Default is preview; -Apply explicitly changes local firewall policy.
[CmdletBinding(SupportsShouldProcess)]
param([switch]$Apply, [string]$LabSourceIP)
$ErrorActionPreference = 'Stop'
$rules = @(
    @{Name='WazuhLab-BlockSMB'; DisplayName='Wazuh Lab: Block inbound SMB'; Direction='Inbound'; Protocol='TCP'; LocalPort='445,139'; Action='Block'; Profile='Any'}
)
if ($LabSourceIP) {
    $parsed = [System.Net.IPAddress]::Parse($LabSourceIP)
    $rules += @{Name='WazuhLab-BlockSource'; DisplayName='Wazuh Lab: Block test source'; Direction='Inbound'; RemoteAddress=$parsed.ToString(); Action='Block'; Profile='Any'}
}
foreach ($rule in $rules) {
    # NetSecurity expects an array for multiple local ports.
    if ($rule.ContainsKey('LocalPort')) { $rule.LocalPort = $rule.LocalPort.Split(',') }
    if (!$Apply) { New-NetFirewallRule @rule -WhatIf; continue }
    if (Get-NetFirewallRule -Name $rule.Name -ErrorAction SilentlyContinue) {
        Write-Warning "Rule already exists: $($rule.Name). Review before changing."
        continue
    }
    if ($PSCmdlet.ShouldProcess($rule.Name,'Create firewall block rule')) { New-NetFirewallRule @rule }
}
