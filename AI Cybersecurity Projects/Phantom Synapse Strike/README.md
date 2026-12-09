# Phantom Synapse Strike — Agentic AI Security Assessment

**Claude Code • Model Context Protocol • Kali Linux • Metasploit • Python**

## Project overview

The original project integrated Claude Code with a custom MCP server and a Kali Linux instance using Metasploit for automated machine assessment. The original source is currently unavailable. This repository is a reconstructed demonstration, not the original implementation or proof of its results.

## Project objectives

- Demonstrate structured AI-to-tool communication through MCP.
- Review local security-tool availability without launching tools.
- Analyze synthetic findings and generate remediation summaries.

## Technology stack

| Component | Role |
|---|---|
| Claude Code | MCP client |
| Python / FastMCP | Tool registration and structured responses |
| Kali Linux / Metasploit | Original project context; local executable presence check in reconstruction |
| Python unittest | Offline validation |

## Architecture

![Conceptual architecture](Architecture/architecture.svg)

## Reconstructed functionality

- Local operating-system and Metasploit executable availability checks (read-only).
- MCP tools for reviewing synthetic lab assets and findings.
- Scope rejection for unknown fixture identifiers.
- Severity summaries and remediation reporting.
- Bounded in-memory audit history.

The reconstruction does not launch Metasploit, access target machines, execute exploits, or provide arbitrary command execution. All assessment results are synthetic. No original implementation details, successful compromises, or performance measurements are claimed.

## Running the demonstration locally

From the project directory in a Python environment:

```bash
python -m pip install -r requirements.txt
python -m unittest discover -s tests
python server.py
```

The server communicates via standard input/output. The included `.mcp.json` is an example project configuration for Claude Code; use the project directory as the working directory and ensure `python` refers to the environment where the dependency is installed. Review the server configuration before approving it in Claude Code.

Example request: “List demo assets, review the simulated findings for demo-linux, and summarize remediation priorities.”
---

## Source Code

The following files contain the reconstructed implementation of Phantom Synapse Strike.

### MCP Server

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">server.py</span>
</div>

[server.py](./server.py ':include :type=code')

</div>

### Security Assessment Module

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">lab.py</span>
</div>

[lab.py](./lab.py ':include :type=code')

</div>

### Unit Testing

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">test_lab.py</span>
</div>

[test_lab.py](./test_lab.py ':include :type=code')

</div>

### Python Dependencies

<div class="terminal-viewer">

<div class="terminal-header">
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-dot"></span>
<span class="terminal-title">requirements.txt</span>
</div>

[requirements.txt](./requirements.txt ':include :type=code')

</div>

---

## Validation and limitations

The local Python analysis functions have unit tests. Live Claude Code integration and operation on Kali require separate verification. The project is intended to demonstrate structured AI tool integration and security reporting, not autonomous exploitation.
