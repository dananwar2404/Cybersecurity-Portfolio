# Security Operations Center as a Service (SOCaaS)

**Microsoft Sentinel • Azure • Kusto Query Language (KQL) • Detection Engineering • Identity Security • Incident Response**

> ISIN 499 Senior Capstone | Ferris State University | September 15 – October 26, 2026 | Collaborative academic project

## Executive Overview

This capstone explored how a centralized Security Operations Center as a Service could collect security telemetry, detect suspicious activity and support incident investigation across cloud and Linux environments. Our team developed a proof-of-concept security monitoring environment using Microsoft Azure, Microsoft Sentinel and Log Analytics. The project focused on the operational workflow from telemetry ingestion through detection, alert review and investigation.

My work focused on cloud telemetry integration, identity monitoring, KQL-based validation and security operations. The environment was an academic proof of concept rather than a production-managed SOC service.

## Project Highlights

| Area | Implementation |
|---|---|
| SIEM | Microsoft Sentinel and Azure Log Analytics |
| Telemetry | Azure Activity, Linux Syslog and Microsoft Entra ID sign-in logs |
| Detection | Three custom detection rules configured at team level |
| Identity | Entra ID and role-based access control (RBAC) |
| Investigation | KQL queries, alert-to-incident validation and incident review |
| Reporting | Monitoring dashboard, technical report and final presentation |

## Technical Architecture

![Conceptual SOCaaS architecture](https://dananwar2404.github.io/Cybersecurity-Portfolio/SOCaaS/Architecture/socaas-architecture.svg)

The architecture illustrates the logical flow of telemetry into a centralized analytics workspace, where detection and investigation workflows provide visibility into security-relevant activity. It is a conceptual representation of the project, not a deployment topology or inventory of actual cloud resources.

## My Contributions

- Integrated Azure Activity Log collection using an Azure Policy DeployIfNotExists configuration to support centralized visibility into Azure resource activity.
- Validated Microsoft Entra ID interactive and non-interactive sign-in telemetry using the `SigninLogs` and `AADNonInteractiveUserSignInLogs` tables.
- Used Kusto Query Language (KQL) to verify ingestion and analyze Azure Activity, Linux Syslog and identity telemetry.
- Contributed to detection validation, security monitoring, incident investigation and technical documentation within the team project.
- Participated in project coordination, status reporting and presentation preparation.

## Implementation and Monitoring

### 1. Cloud telemetry integration

Azure Activity telemetry provided visibility into subscription-level resource operations. Centralized collection reduced the need to investigate individual resources separately. Azure Policy supported consistent log integration and KQL was used to confirm that records were available for analysis.

### 2. Identity security

Microsoft Entra ID sign-in telemetry provided identity-related visibility. Interactive and non-interactive sign-ins were reviewed as distinct data sources to better understand authentication activity. Role-based access control and least-privilege principles were considered as part of the security design.

### 3. Linux monitoring

Linux Syslog supplied host-level event data. The team incorporated this telemetry into the monitoring workflow and used KQL to validate availability and support investigations alongside cloud and identity logs.

### 4. Detection engineering

The team configured three custom detection rules and evaluated the relationship between collected events, alerts and incidents. Detection validation focused on whether security-relevant events were observable and could support investigation. This work emphasized the importance of data quality, rule logic and reviewing alert context before drawing conclusions.

### 5. Investigation and reporting

The monitoring workflow combined centralized logs, detection rules, incident review and dashboard reporting. KQL supported the examination of relevant event records and correlation of evidence across data sources. Findings and implementation activities were documented in project reports and the final presentation.

## Validation and Outcomes

| Validation area | Documented project outcome |
|---|---|
| Telemetry ingestion | Three monitoring data sources incorporated into the project |
| Detection configuration | Three custom detection rules configured by the team |
| Investigation | Cloud and Linux incident investigation activities documented |
| Visibility | Monitoring dashboard developed |
| Deliverables | Technical report, status reports and final presentation |

The project demonstrated the feasibility of a centralized security monitoring workflow in an academic environment. It did not establish production service-level guarantees, commercial multi-tenant isolation or independently measured detection accuracy.

## Lessons Learned

This project reinforced the importance of validating telemetry before building detections, understanding the context of identity and infrastructure events, and documenting the evidence behind security investigations. It also highlighted the relationship between cloud configuration, access governance, detection engineering and operational reporting.

## Skills Demonstrated

- SIEM implementation and security monitoring
- Microsoft Azure and Log Analytics
- KQL-based telemetry validation and analysis
- Microsoft Entra ID and RBAC fundamentals
- Detection engineering and alert investigation
- Incident response workflows
- Technical documentation and collaborative project delivery

## Related Professional Development

During the separate certification phase of ISIN 499, I completed the Cisco Junior Cybersecurity Analyst Career Path (96% on the exam), Qualys VMDR Specialist and Qualys PCI Compliance Specialist credentials. These complemented the capstone's security operations, vulnerability management and compliance focus.

---

**Project classification:** Academic SOCaaS proof of concept. Team achievements are identified separately from my individual contributions. No sensitive logs, credentials or cloud resource identifiers are published here.
