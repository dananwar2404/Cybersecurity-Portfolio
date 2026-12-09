# Wazuh SIEM/XDR Home Lab

**Wazuh • VMware • Ubuntu • Windows • Kali Linux • Windows Defender Firewall • Detection Engineering**

## Overview

A three-VM security operations lab integrating a Kali Linux testing instance, a monitored Windows endpoint, and a self-hosted Wazuh deployment on Ubuntu. The lab demonstrated detection, investigation, firewall rule development, system updates and defensive remediation.

## Architecture

![Conceptual lab architecture](Architecture/wazuh-architecture.svg)

The diagram is a conceptual reconstruction, not an exported network topology.

## Technology stack

| Component | Role |
|---|---|
| Wazuh | Centralized security monitoring and alert investigation |
| VMware | Virtual laboratory environment |
| Ubuntu | Wazuh server environment |
| Windows | Monitored endpoint with Wazuh agent |
| Kali Linux | Controlled security testing environment |
| Nmap | Network exposure assessment |
| Metasploit | Controlled EternalBlue and denial-of-service security testing |
| Windows Defender Firewall | Custom inbound security rules and host-level mitigation |

## Testing and validation

| Activity | Detection outcome | Response |
|---|---|---|
| Nmap reconnaissance | Wazuh detection reported | Firewall hardening |
| Controlled Metasploit-based DoS simulation | Wazuh detection reported | IP blocking and rate limiting |
| EternalBlue-related activity from Kali against Windows | Wazuh detection reported | Windows Defender Firewall rule development and system hardening |
| Post-remediation network assessment | Exposure reassessed | Inbound restrictions reviewed |

The project owner confirms that each security test generated a detection and that firewall-based remediation was applied. The exact association between individual rules and each mitigation is not independently recoverable. The project owner also reports updating the Windows system and implementing new Windows Defender Firewall rules. Exact update identifiers and rule syntax are unavailable; a firewall rule is distinct from an operating-system vulnerability patch.

## Network exposure observations

A previously documented Windows exposure scan (earlier notes identified Parrot OS; the owner identifies Kali as the EternalBlue testing VM) recorded TCP ports 135, 139, 445, 902, 912, 5040 and 13688 as filtered, and 7680 as open. The scan is evidence of observed network exposure, not an alert-by-alert export or a quantified before-and-after measurement.

## Security operations workflow

1. Deploy Wazuh and establish endpoint telemetry.
2. Generate controlled laboratory activity.
3. Review alerts and correlate endpoint and network evidence.
4. Develop Windows Defender Firewall rules, apply system updates and harden the endpoint; earlier notes also describe IP blocking and rate limiting.
5. Reassess exposure and document the outcome.

## Reconstructed defensive configurations

These are new Wazuh 4.x and Windows PowerShell examples, not the original historical files. Windows Filtering Platform event 5157 requires appropriate auditing. Repeated block events indicate suspicious activity but do not uniquely identify Nmap, a DoS, or EternalBlue. Defender events 1116 and 1117 report threat detection and remediation activity. Confirm actual field names, rule ID availability and rule matching using Wazuh logtest and real endpoint events before deployment. The optional custom decoder handles only synthetic LAB_AUDIT messages and is not needed for Windows event channels. Merge only missing channels into the existing agent configuration. Firewall scripts default to preview; applying requires explicit approval and an elevated shell. See the remediation notes before use. No live validation has been performed.

### Custom Wazuh rules

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">local_rules.xml</span>
</div>

[local_rules.xml](./Detection%20Rules/local_rules.xml ':include :type=code')

</div>

### Optional lab decoder

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">local_decoder.xml</span>
</div>

[local_decoder.xml](./Detection%20Rules/local_decoder.xml ':include :type=code')

</div>

### Windows event collection

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">ossec.conf.example</span>
</div>

[ossec.conf.example](./Detection%20Rules/ossec.conf.example ':include :type=code')

</div>

### Firewall hardening

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">firewall-hardening.ps1</span>
</div>

[firewall-hardening.ps1](./Remediation/firewall-hardening.ps1 ':include :type=code')

</div>

### Firewall validation

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">firewall-validation.ps1</span>
</div>

[firewall-validation.ps1](./Remediation/firewall-validation.ps1 ':include :type=code')

</div>

## Remediation documentation

[Remediation and validation notes](Remediation/remediation.md)

## Results and limitations

The project owner reports detections for all three security tests and remediation using firewall rules and system updates. Original alert exports, exact configurations and patch identifiers are unavailable. The new examples are not historical evidence. Rate limiting is documented as a historical mitigation, not implemented by these examples. XML well-formedness was checked; Wazuh runtime and PowerShell execution were not tested.

## References

- [Wazuh rule syntax](https://documentation.wazuh.com/current/user-manual/ruleset/ruleset-xml-syntax/rules.html)
- [Wazuh log collection](https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/configuration.html)
- [Microsoft firewall command-line configuration](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-with-command-line)
