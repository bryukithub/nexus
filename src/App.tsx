import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, Check, ChevronDown,
  ChevronRight, CircleHelp, Command, Compass, FileText, FolderKanban, GitBranch,
  GraduationCap, Home, Inbox, Layers3, LayoutGrid, Menu, MoreHorizontal,
  Plus, Search, Settings2, Share2, Sparkles, Target, Users, X, Zap
} from "lucide-react";

type Task = { id: number; title: string; area: string; due: string; done: boolean; priority: "High" | "Normal" };
type View = "Overview" | "My tasks" | "Projects" | "Knowledge" | "Nexus graph" | "Shared space";

const initialTasks: Task[] = [
  { id: 1, title: "Finish the English essay draft", area: "Study", due: "Today", done: false, priority: "High" },
  { id: 2, title: "Review C++ conditionals", area: "Study", due: "Today", done: false, priority: "Normal" },
  { id: 3, title: "Map the NEXUS onboarding flow", area: "NEXUS", due: "Tomorrow", done: false, priority: "High" },
  { id: 4, title: "Read chapter 4 — World history", area: "Study", due: "Tomorrow", done: true, priority: "Normal" },
];

const navItems: { label: View; icon: typeof Home }[] = [
  { label: "Overview", icon: Home }, { label: "My tasks", icon: Check },
  { label: "Projects", icon: FolderKanban }, { label: "Knowledge", icon: BookOpen },
  { label: "Nexus graph", icon: GitBranch }, { label: "Shared space", icon: Users },
];

function App() {
  const [view, setView] = useState<View>("Overview");
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("nexus.tasks");
      return saved ? (JSON.parse(saved) as Task[]) : initialTasks;
    } catch {
      return initialTasks;
    }
  });
  useEffect(() => {
    localStorage.setItem("nexus.tasks", JSON.stringify(tasks));
  }, [tasks]);
  const [query, setQuery] = useState("");
  const [newTask, setNewTask] = useState("");
  const [showComposer, setShowComposer] = useState(false);
  const [notice, setNotice] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [selectedArea, setSelectedArea] = useState("All areas");

  const completed = tasks.filter((task) => task.done).length;
  const filteredTasks = useMemo(() => tasks.filter((task) =>
    (selectedArea === "All areas" || task.area === selectedArea) &&
    (task.title.toLowerCase().includes(query.toLowerCase()) || task.area.toLowerCase().includes(query.toLowerCase()))
  ), [tasks, selectedArea, query]);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks((current) => [{ id: Date.now(), title: newTask.trim(), area: "Personal", due: "No date", done: false, priority: "Normal" }, ...current]);
    setNewTask("");
    setShowComposer(false);
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  const title = view === "Overview" ? "Good morning." : view;
  const subtitle = view === "Overview" ? "A clear space for everything you're moving forward." : "Bring your plans, knowledge and next actions together.";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><span /></div>
          <span className="brand-name">nexus</span>
          <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={17} /></button>
        </div>
        <button className="workspace-switch">
          <div className="workspace-avatar">K</div>
          <span><strong>Personal space</strong><small>Free workspace</small></span>
          <ChevronDown size={15} className="muted-icon" />
        </button>
        <div className="side-label">WORKSPACE</div>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${view === label ? "active" : ""}`} onClick={() => { setView(label); setMobileNav(false); }}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {label === "My tasks" && <span className="nav-count">{tasks.filter(t => !t.done).length}</span>}
            </button>
          ))}
        </nav>
        <div className="side-divider" />
        <div className="side-heading"><span className="side-label">LIFE AREAS</span><button className="tiny-icon" onClick={() => setNotice("Life areas are coming soon.")}><Plus size={14} /></button></div>
        <button className="area-link" onClick={() => { setSelectedArea("Study"); setView("My tasks"); }}><span className="area-dot study" />Study</button>
        <button className="area-link" onClick={() => { setSelectedArea("NEXUS"); setView("My tasks"); }}><span className="area-dot product" />NEXUS</button>
        <button className="area-link" onClick={() => { setSelectedArea("Personal"); setView("My tasks"); }}><span className="area-dot personal" />Personal</button>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16} /></div><strong>Make space for more.</strong><p>Your workspace grows with you. Explore what's possible with NEXUS.</p><button onClick={() => setNotice("NEXUS plans will be available later.")}>Explore NEXUS <ArrowUpRight size={13} /></button></div>
          <button className="nav-item settings-item" onClick={() => setNotice("Settings are on the roadmap.")}><Settings2 size={17} /><span>Settings</span></button>
          <div className="profile-row"><div className="profile-avatar">K</div><div><strong>Kirill</strong><small>Personal account</small></div><MoreHorizontal size={17} className="muted-icon" /></div>
        </div>
      </aside>

      {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}
      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs"><button className="mobile-menu icon-button" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={18} /></button><span>Personal space</span><ChevronRight size={14} /><strong>{view}</strong></div>
          <div className="top-actions">
            <label className="search-box"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search anything..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice("You're all caught up.")}><Bell size={17} /><i /></button>
            <div className="top-avatar">K</div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> MONDAY, DECEMBER 21</div><h1>{title} <span className="wave">✳</span></h1><p className="page-subtitle">{subtitle}</p></div>
            <button className="primary-button" onClick={() => setShowComposer(true)}><Plus size={16} /> New task</button>
          </div>

          {view === "Overview" && <>
            <section className="hero-card">
              <div className="hero-copy"><div className="hero-kicker"><Sparkles size={13} /> YOUR PERSONAL OPERATING SYSTEM</div><h2>Make connections.<br /><em>Make progress.</em></h2><p>NEXUS brings your knowledge, goals and daily actions into one connected workspace.</p><button className="hero-link" onClick={() => setView("Nexus graph")}>Explore your NEXUS <ArrowUpRight size={14} /></button></div>
              <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="orbit-core"><Layers3 size={27} /></div><div className="orbit-node node-a"><BookOpen size={15} /></div><div className="orbit-node node-b"><Target size={15} /></div><div className="orbit-node node-c"><Zap size={15} /></div><div className="orbit-node node-d"><GitBranch size={15} /></div></div>
            </section>

            <section className="stats-grid">
              <div className="stat-card"><div className="stat-top"><span>OPEN TASKS</span><div className="stat-icon purple"><Check size={16} /></div></div><div className="stat-number">{tasks.length - completed}<small> tasks</small></div><div className="stat-foot"><span className="trend-up"><ArrowUpRight size={13} /> In your workspace</span></div></div>
              <div className="stat-card"><div className="stat-top"><span>COMPLETED</span><div className="stat-icon green"><Activity size={16} /></div></div><div className="stat-number">{completed}<small> tasks</small></div><div className="stat-foot"><span>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}% of all tasks</span><div className="mini-progress"><i style={{width: `${tasks.length ? completed / tasks.length * 100 : 0}%`}} /></div></div></div>
              <div className="stat-card"><div className="stat-top"><span>ACTIVE PROJECTS</span><div className="stat-icon orange"><FolderKanban size={16} /></div></div><div className="stat-number">03<small> projects</small></div><div className="stat-foot"><span>Across 2 life areas</span></div></div>
            </section>

            <div className="section-grid">
              <section className="panel tasks-panel">
                <div className="panel-heading"><div><h3>Up next</h3><p>Your next actions, all in one place.</p></div><button className="text-button" onClick={() => setView("My tasks")}>All tasks <ArrowUpRight size={13} /></button></div>
                <TaskList tasks={filteredTasks.slice(0, 4)} onToggle={toggleTask} />
                <button className="add-inline" onClick={() => setShowComposer(true)}><Plus size={15} /> Add a task</button>
              </section>
              <section className="panel projects-panel">
                <div className="panel-heading"><div><h3>Active projects</h3><p>Keep the bigger picture in view.</p></div><button className="icon-button subtle" onClick={() => setView("Projects")} aria-label="View projects"><ArrowUpRight size={16} /></button></div>
                <ProjectRow icon={<GraduationCap size={17} />} color="lavender" title="Road to ITMO" tag="STUDY" progress={38} />
                <ProjectRow icon={<Layers3 size={17} />} color="peach" title="NEXUS" tag="PRODUCT" progress={24} />
                <ProjectRow icon={<Compass size={17} />} color="mint" title="Road to Apple" tag="CAREER" progress={16} />
              </section>
            </div>

            <section className="bottom-grid">
              <div className="panel focus-panel"><div className="panel-heading"><div><h3>Focus for today</h3><p>Small steps add up.</p></div><span className="date-chip">DEC 21</span></div><div className="focus-content"><div className="focus-ring"><span>{Math.round(completed / Math.max(tasks.length, 1) * 100)}<small>%</small></span></div><div><strong>Keep your momentum.</strong><p>{completed} of {tasks.length} tasks completed. Pick one meaningful next step.</p><button className="text-button" onClick={() => setView("My tasks")}>See my tasks <ArrowUpRight size={13} /></button></div></div></div>
              <div className="quote-panel"><div className="quote-mark">“</div><p>Clarity comes from connecting the dots, not collecting them.</p><span>THE NEXUS PRINCIPLE</span><div className="quote-decoration">✳</div></div>
            </section>
          </>}

          {view === "My tasks" && <section className="panel full-panel"><div className="panel-heading"><div><h3>Task list</h3><p>Keep your next actions clear and manageable.</p></div><select className="filter-select" value={selectedArea} onChange={e => setSelectedArea(e.target.value)}><option>All areas</option><option>Study</option><option>NEXUS</option><option>Personal</option></select></div><TaskList tasks={filteredTasks} onToggle={toggleTask} /><button className="add-inline" onClick={() => setShowComposer(true)}><Plus size={15} /> Add a task</button></section>}

          {view === "Projects" && <div className="feature-grid"><FeatureCard icon={<GraduationCap />} color="lavender" title="Road to ITMO" desc="Build strong foundations in mathematics, informatics and research." meta="Study · Long-term" progress={38} /><FeatureCard icon={<Layers3 />} color="peach" title="NEXUS" desc="Design and build a connected personal operating system." meta="Product · In progress" progress={24} /><FeatureCard icon={<Compass />} color="mint" title="Road to Apple" desc="Explore software engineering, AI and product thinking." meta="Career · Long-term" progress={16} /></div>}

          {view === "Knowledge" && <section className="panel full-panel"><div className="panel-heading"><div><h3>Your knowledge space</h3><p>Ideas become useful when they're connected.</p></div><button className="primary-button small" onClick={() => setNotice("The page editor is the next module on the roadmap.")}><Plus size={15} /> New note</button></div><div className="empty-state"><div className="empty-icon"><BookOpen size={22} /></div><h3>Your knowledge starts here.</h3><p>Capture notes, concepts and resources. Soon, NEXUS will help connect them to your projects and goals.</p></div></section>}

          {view === "Nexus graph" && <section className="panel graph-panel"><div className="panel-heading"><div><h3>Nexus graph</h3><p>A living map of the things that matter to you.</p></div><span className="coming-label">FOUNDATION</span></div><div className="graph-canvas"><div className="graph-lines"><svg viewBox="0 0 700 300" preserveAspectRatio="xMidYMid meet"><path d="M350 150 L170 72 M350 150 L520 68 M350 150 L165 238 M350 150 L530 235 M170 72 L520 68 M165 238 L530 235" /></svg></div><div className="graph-node central"><Sparkles size={17} /><span>NEXUS</span></div><div className="graph-node g-study"><BookOpen size={16} /><span>Study</span></div><div className="graph-node g-goals"><Target size={16} /><span>Goals</span></div><div className="graph-node g-projects"><FolderKanban size={16} /><span>Projects</span></div><div className="graph-node g-ideas"><FileText size={16} /><span>Ideas</span></div></div><div className="graph-legend"><span><i className="legend-purple" /> Core workspace</span><span><i className="legend-blue" /> Life areas</span><span><i className="legend-orange" /> Connected objects</span></div></section>}

          {view === "Shared space" && <section className="panel full-panel"><div className="panel-heading"><div><h3>Shared space</h3><p>Work together while keeping personal things private.</p></div><span className="coming-label">MVP ROADMAP</span></div><div className="shared-intro"><div className="shared-icon"><Users size={22} /></div><div><h3>Better together, by choice.</h3><p>Shared plans and tasks will have clear owners and permissions. Your personal notes and private materials stay private unless you choose to share them.</p></div></div><div className="permission-row"><div className="permission-icon"><Users size={16} /></div><div><strong>Collaborative plans</strong><small>Student and parent can create and manage shared tasks together.</small></div><span className="status-pill">Planned</span></div><div className="permission-row"><div className="permission-icon"><FileText size={16} /></div><div><strong>Private by default</strong><small>Personal notes and materials are not shared automatically.</small></div><span className="status-pill">Principle</span></div></section>}
        </div>
        <footer className="footer"><span>© 2026 NEXUS WORKSPACE</span><span>Built around what matters <span className="footer-star">✳</span></span><button onClick={() => setNotice("NEXUS is an early MVP. Feedback is welcome.")}><CircleHelp size={13} /> Help & feedback</button></footer>
      </main>

      {showComposer && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowComposer(false); }}><div className="task-modal"><div className="modal-head"><div><span className="eyebrow">QUICK CAPTURE</span><h2>Create a task</h2></div><button className="icon-button" onClick={() => setShowComposer(false)} aria-label="Close"><X size={18} /></button></div><input autoFocus value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => { if (e.key === "Enter") addTask(); }} placeholder="What needs to get done?" /><div className="modal-actions"><span>Added to your personal tasks</span><button className="primary-button" onClick={addTask} disabled={!newTask.trim()}>Create task <ArrowUpRight size={14} /></button></div></div></div>}
      {notice && <div className="toast"><span><Check size={15} /></span>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={14} /></button></div>}
    </div>
  );
}

function TaskList({ tasks, onToggle }: { tasks: Task[]; onToggle: (id: number) => void }) {
  if (!tasks.length) return <div className="no-results">No tasks found. Try another search or add a new task.</div>;
  return <div className="task-list">{tasks.map(task => <div className={`task-row ${task.done ? "task-done" : ""}`} key={task.id}><button className={`task-check ${task.done ? "checked" : ""}`} onClick={() => onToggle(task.id)} aria-label={task.done ? "Mark incomplete" : "Complete task"}>{task.done && <Check size={12} />}</button><span className="task-title">{task.title}</span><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span><span className="task-area">{task.area}</span><span className="task-due">{task.due}</span></div>)}</div>;
}

function ProjectRow({ icon, color, title, tag, progress }: { icon: React.ReactNode; color: string; title: string; tag: string; progress: number }) {
  return <div className="project-row"><div className={`project-icon ${color}`}>{icon}</div><div className="project-info"><div className="project-title-line"><strong>{title}</strong><span>{tag}</span></div><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div><small>{progress}%</small></div>;
}

function FeatureCard({ icon, color, title, desc, meta, progress }: { icon: React.ReactNode; color: string; title: string; desc: string; meta: string; progress: number }) {
  return <article className="panel feature-card"><div className={`project-icon large ${color}`}>{icon}</div><h3>{title}</h3><p>{desc}</p><span className="feature-meta">{meta}</span><div className="feature-progress"><div className="progress-track"><i style={{width: `${progress}%`}} /></div><small>{progress}%</small></div></article>;
}

export default App;