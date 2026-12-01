import { Icon } from "../Icon";


type SidebarProps = { workspace: "personal" | "team"; personalCount: number; teamCount: number; onWorkspaceChange: (workspace: "personal" | "team") => void };
export function Sidebar({ workspace, personalCount, teamCount, onWorkspaceChange }: SidebarProps) {
  return <aside className="sidebar"><div className="brand"><span className="brand-mark"><Icon name="sparkles" /></span>Panthoris<span className="brand-dot">.</span></div><div className="side-label">WORKSPACES</div><button className={`nav-item ${workspace === "personal" ? "active" : ""}`} onClick={() => onWorkspaceChange("personal")}><Icon name="user" /> Personal <small>{personalCount}</small></button><button className={`nav-item ${workspace === "team" ? "active" : ""}`} onClick={() => onWorkspaceChange("team")}><Icon name="users" /> Team <small>{teamCount}</small></button><div className="sidebar-bottom"><div className="side-label">YOUR ACCOUNT</div><div className="profile"><span className="avatar">AM</span><span><b>Alex Morgan</b><small>Product designer</small></span><span className="more"><Icon name="ellipsis" /></span></div></div></aside>;
}


