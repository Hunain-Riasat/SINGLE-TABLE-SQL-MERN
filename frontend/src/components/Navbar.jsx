export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "query",  label: "Query & Report" },
    { id: "insert", label: "Insert Record"  },
    { id: "update", label: "Update Record"  },
  ];

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-emblem">S</div>
        <div>
          <div className="brand-title">StudentDB</div>
          <div className="brand-sub">DBMS Lab · Assignment 1</div>
        </div>
      </div>

      <nav className="navbar-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
