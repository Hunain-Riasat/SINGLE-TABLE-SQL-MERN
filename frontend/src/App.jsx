import { useState } from "react";
import Navbar from "./components/Navbar";
import InsertForm from "./components/InsertForm";
import UpdateForm from "./components/UpdateForm";
import QueryPanel from "./components/QueryPanel";

export default function App() {
  const [activeTab, setActiveTab] = useState("query");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === "query"  && <QueryPanel  showToast={showToast} />}
        {activeTab === "insert" && <InsertForm  showToast={showToast} />}
        {activeTab === "update" && <UpdateForm  showToast={showToast} />}
      </main>

      <footer className="app-footer">
        <span>Made with</span>
        <span className="heart">♥</span>
        <span>by Muhammad Hunain</span>
      </footer>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
