"use client";

import { useState } from "react";
import apiService from "../services/api";

const ConfigForm = ({ onConfigCreated }) => {
  const [formData, setFormData] = useState({
    name: "",
    databaseType: "",
    databaseUrl: "",
    targetDatabaseName: "",
    schedule: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const databaseTypes = [
    { value: "mysql", label: "MySQL" },
    { value: "postgres", label: "PostgreSQL" },
    { value: "mongodb", label: "MongoDB" },
  ];

  const scheduleOptions = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "manual", label: "Manual" },
    { value: "disabled", label: "Disabled" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear messages when user starts typing
    if (error) setError("");
    if (success) setSuccess("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Configuration name is required";
    if (!formData.databaseType) return "Database type is required";
    if (!formData.databaseUrl.trim()) return "Database URL is required";
    if (!formData.targetDatabaseName.trim())
      return "Target database name is required";
    if (!formData.schedule) return "Schedule is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiService.createBackupConfig(formData);

      // Handle your exact response format
      if (response.message && response.backupConfig) {
        setSuccess(response.message);
        console.log("Created config:", response.backupConfig);
      } else {
        setSuccess("Backup configuration created successfully!");
      }

      // Reset form
      setFormData({
        name: "",
        databaseType: "",
        databaseUrl: "",
        targetDatabaseName: "",
        schedule: "",
      });

      if (onConfigCreated) {
        setTimeout(() => onConfigCreated(), 1500);
      }
    } catch (err) {
      setError(err.message || "Failed to create configuration");
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiService.testConnection(formData);
      setSuccess("Database connection successful!");
    } catch (err) {
      setError(err.message || "Connection test failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Create New Backup Configuration
      </h2>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-green-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-800">{success}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Configuration Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter a unique name for this configuration"
          />
        </div>

        <div>
          <label
            htmlFor="databaseType"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Database Type *
          </label>
          <select
            id="databaseType"
            name="databaseType"
            value={formData.databaseType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select database type</option>
            {databaseTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="databaseUrl"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Database URL *
          </label>
          <input
            type="text"
            id="databaseUrl"
            name="databaseUrl"
            value={formData.databaseUrl}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="mongodb://... or postgresql://... or mysql://..."
          />
          <p className="mt-1 text-sm text-gray-500">
            Enter the complete connection string for your database
          </p>
        </div>

        <div>
          <label
            htmlFor="targetDatabaseName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Target Database Name *
          </label>
          <input
            type="text"
            id="targetDatabaseName"
            name="targetDatabaseName"
            value={formData.targetDatabaseName}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter the database name to backup"
          />
        </div>

        <div>
          <label
            htmlFor="schedule"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Backup Schedule *
          </label>
          <select
            id="schedule"
            name="schedule"
            value={formData.schedule}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select backup schedule</option>
            {scheduleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={loading}
            className="px-4 py-2 border border-blue-300 rounded-md shadow-sm text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Testing..." : "Test Connection"}
          </button>
          <button
            type="button"
            onClick={() =>
              setFormData({
                name: "",
                databaseType: "",
                databaseUrl: "",
                targetDatabaseName: "",
                schedule: "",
              })
            }
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating..." : "Create Configuration"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfigForm;
