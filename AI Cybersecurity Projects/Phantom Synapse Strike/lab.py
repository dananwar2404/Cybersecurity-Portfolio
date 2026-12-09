"""Offline assessment demonstration; never executes external tools."""
import shutil
import platform
from datetime import datetime, timezone

ASSETS = {'demo-linux': {'os': 'Linux', 'scope': 'synthetic fixture'}}
EVENTS = [{'id': 'SIM-001', 'asset': 'demo-linux', 'severity': 'high', 'finding': 'Outdated service (simulated)', 'remediation': 'Review vendor updates and validate patch status'}, {'id': 'SIM-002', 'asset': 'demo-linux', 'severity': 'medium', 'finding': 'Excessive service exposure (simulated)', 'remediation': 'Review service necessity and firewall policy'}]
AUDIT = []

def record(action, result):
    AUDIT.append({'time': datetime.now(timezone.utc).isoformat(), 'action': action, 'result': result})
    if len(AUDIT) > 200: del AUDIT[0]

def environment():
    result = {'platform': platform.system(), 'metasploit_executable_present': shutil.which('msfconsole') is not None, 'mode': 'read-only local check', 'service_running': 'not checked'}
    record('environment', 'checked')
    return result

def review(asset_id):
    if asset_id not in ASSETS:
        record('review', 'scope denied')
        return {'error': 'Unknown synthetic asset'}
    record('review', 'fixture reviewed')
    return {'mode': 'simulation', 'asset': asset_id, 'findings': [dict(x) for x in EVENTS if x['asset'] == asset_id]}

def report(asset_id):
    result = review(asset_id)
    if 'error' in result: return result
    counts = {}
    for finding in result['findings']:
        severity = finding['severity']; counts[severity] = counts.get(severity, 0) + 1
    record('report', 'generated')
    return {**result, 'severity_counts': counts, 'limitations': 'Synthetic data only; no exploitation or live target validation.'}
