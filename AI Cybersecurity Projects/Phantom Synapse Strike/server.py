from mcp.server.fastmcp import FastMCP
import lab

mcp = FastMCP('Phantom Synapse Strike - Security Assessment Demonstration')

@mcp.tool()
def check_environment() -> dict:
    """Check local OS and Metasploit executable presence without launching it."""
    return lab.environment()

@mcp.tool()
def list_demo_assets() -> dict:
    """List synthetic assets only."""
    return lab.ASSETS

@mcp.tool()
def review_simulated_assessment(asset_id: str) -> dict:
    """Review fixed, synthetic findings for a registered demo asset."""
    return lab.review(asset_id)

@mcp.tool()
def generate_report(asset_id: str) -> dict:
    """Summarize simulated findings and remediation."""
    return lab.report(asset_id)

@mcp.tool()
def review_audit_log() -> list:
    """Return bounded, in-memory activity log for this session."""
    return list(lab.AUDIT)

if __name__ == '__main__':
    mcp.run(transport='stdio')
