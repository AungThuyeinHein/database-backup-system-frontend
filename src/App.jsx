"use client";

import { useState } from "react";
import ConfigForm from "./components/ConfigForm";
import ConfigList from "./components/ConfigList";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("create");
  const [refreshList, setRefreshList] = useState(0);

  const handleConfigCreated = () => {
    setRefreshList((prev) => prev + 1);
    setActiveTab("list");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Database Backup Manager
          </h1>
          <p className="text-gray-600">
            Configure and manage your database backup schedules
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab("create")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "create"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Create Configuration
              </button>
              <button
                onClick={() => setActiveTab("list")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "list"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                View Configurations
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "create" && (
              <ConfigForm onConfigCreated={handleConfigCreated} />
            )}
            {activeTab === "list" && <ConfigList key={refreshList} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
