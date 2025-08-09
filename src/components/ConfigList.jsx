"use client";

import { useState, useEffect } from "react";
import apiService from "../services/api";

const ConfigList = () => {
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      setLoading(true);
      const response = await apiService.getBackupConfigs();

      // Handle different response formats
      if (response.backupConfigs) {
        setConfigs(response.backupConfigs);
      } else if (response.configs) {
        setConfigs(response.configs);
      } else if (Array.isArray(response)) {
        setConfigs(response);
      } else {
        setConfigs([]);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch configurations");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getScheduleBadgeColor = (schedule) => {
    const colors = {
      daily: "bg-green-100 text-green-800",
      weekly: "bg-blue-100 text-blue-800",
      monthly: "bg-purple-100 text-purple-800",
      manual: "bg-yellow-100 text-yellow-800",
      disabled: "bg-gray-100 text-gray-800",
    };
    return colors[schedule] || "bg-gray-100 text-gray-800";
  };

  const getDatabaseIcon = (type) => {
    const icons = {
      mysql: "🐬",
      postgres: "🐘",
      mongodb: "🍃",
    };
    return icons[type] || "💾";
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    try {
      await apiService.deleteBackupConfig(id);
      setConfigs(configs.filter((config) => config._id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete configuration");
    }
  };

  const handleTriggerBackup = async (id, name) => {
    try {
      await apiService.triggerBackup(id);
      alert(`Backup triggered successfully for "${name}"`);
    } catch (err) {
      alert(`Failed to trigger backup: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading configurations...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={fetchConfigs}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (configs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">No backup configurations found</div>
        <p className="text-sm text-gray-400">
          Create your first configuration to get started
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Backup Configurations ({configs.length})
      </h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {configs.map((config) => (
          <div
            key={config._id}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <span className="text-2xl mr-3">
                  {getDatabaseIcon(config.databaseType)}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">{config.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">
                    {config.databaseType}
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getScheduleBadgeColor(
                  config.schedule
                )}`}
              >
                {config.schedule}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-500">Database:</span>
                <span className="ml-2 font-medium">
                  {config.targetDatabaseName}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Created:</span>
                <span className="ml-2">{formatDate(config.createdAt)}</span>
              </div>
              {config.updatedAt && (
                <div>
                  <span className="text-gray-500">Updated:</span>
                  <span className="ml-2">{formatDate(config.updatedAt)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex space-x-2">
              <button
                onClick={() => handleTriggerBackup(config._id, config.name)}
                className="flex-1 px-3 py-2 text-xs font-medium text-green-600 bg-green-50 rounded-md hover:bg-green-100"
              >
                Backup Now
              </button>
              <button
                onClick={() => handleDelete(config._id, config.name)}
                className="flex-1 px-3 py-2 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConfigList;
