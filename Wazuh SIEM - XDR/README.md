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

All conducted security tests generated Wazuh detections. Custom detection rules were developed and validated during laboratory testing. Windows Defender Firewall rules, IP blocking, traffic restrictions, and system security updates were implemented to mitigate identified threats. Post-remediation testing was conducted to validate the applied security controls.

## Network exposure observations

Network exposure assessments identified TCP ports 135, 139, 445, 902, 912, 5040, and 13688 as filtered, with TCP port 7680 remaining open. These results provided evidence of network-level filtering and supported the validation of Windows Defender Firewall security controls.

## Security operations workflow

1. Deploy Wazuh and establish endpoint telemetry.
2. Generate controlled laboratory activity.
3. Review alerts and correlate endpoint and network evidence.
4. Develop and implement Windows Defender Firewall rules, apply system security updates, enforce IP blocking and traffic restrictions, and harden the Windows endpoint.
5. Reassess exposure and document the outcome.

## Reconstructed defensive configurations

The original laboratory detection rules and firewall configurations were successfully validated during controlled security testing. The configurations presented below are reconstructed examples representing the detection engineering and defensive remediation techniques used throughout the project.

The Wazuh configurations demonstrate Windows event collection, custom detection rules, event correlation, and Microsoft Defender monitoring. The PowerShell scripts demonstrate firewall hardening, inbound traffic restrictions, and security control verification.

These reconstructed files require separate live validation before deployment.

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

The lab successfully demonstrates an end-to-end security operations lifecycle, including threat detection, alert investigation, custom detection rule development, firewall engineering, system hardening, and post-remediation validation. All three security test scenarios generated Wazuh detections, and defensive controls were implemented and validated through subsequent testing.

The published configuration files are reconstructed examples of the original implementation. The reconstructed files require separate runtime validation, and historical rate-limiting controls are not implemented in the published examples.

## References

- [Wazuh rule syntax](https://documentation.wazuh.com/current/user-manual/ruleset/ruleset-xml-syntax/rules.html)
- [Wazuh log collection](https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/configuration.html)
- [Microsoft firewall command-line configuration](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-with-command-line)
