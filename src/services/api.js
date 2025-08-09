// API service for handling all backend communications

import {
  handleApiError,
  logApiCall,
  logApiResponse,
} from "../utils/apiHelpers";

const API_BASE_URL = "http://localhost:5000"; // Update this to match your backend URL

class ApiService {
  // Create a new backup configuration
  async createBackupConfig(configData) {
    const requestBody = {
      name: configData.name,
      databaseType: configData.databaseType,
      databaseUrl: configData.databaseUrl,
      targetDatabaseName: configData.targetDatabaseName,
      schedule: configData.schedule,
    };

    try {
      logApiCall("POST", `${API_BASE_URL}/api/v1/backup-config`, requestBody);

      const response = await fetch(`${API_BASE_URL}/api/v1/backup-config`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to create configuration"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Create Config:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Get all backup configurations
  async getBackupConfigs() {
    try {
      logApiCall("GET", `${API_BASE_URL}/api/v1/backup-config`);

      const response = await fetch(`${API_BASE_URL}/api/v1/backup-config`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to fetch configurations"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Get Configs:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Get a single backup configuration by ID
  async getBackupConfigById(id) {
    try {
      logApiCall("GET", `${API_BASE_URL}/api/v1/backup-config/${id}`);

      const response = await fetch(
        `${API_BASE_URL}/api/v1/backup-config/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to fetch configuration"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Get Config by ID:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Update a backup configuration
  async updateBackupConfig(id, configData) {
    try {
      logApiCall(
        "PUT",
        `${API_BASE_URL}/api/v1/backup-config/${id}`,
        configData
      );

      const response = await fetch(
        `${API_BASE_URL}/api/v1/backup-config/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(configData),
        }
      );

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to update configuration"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Update Config:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Delete a backup configuration
  async deleteBackupConfig(id) {
    try {
      logApiCall("DELETE", `${API_BASE_URL}/api/v1/backup-config/${id}`);

      const response = await fetch(
        `${API_BASE_URL}/api/v1/backup-config/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to delete configuration"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Delete Config:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Trigger a manual backup
  async triggerBackup(id) {
    try {
      logApiCall("POST", `${API_BASE_URL}/api/v1/backup-config/${id}/trigger`);

      const response = await fetch(
        `${API_BASE_URL}/api/v1/backup-config/${id}/trigger`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to trigger backup"
        );
      }

      return data;
    } catch (error) {
      console.error("API Error - Trigger Backup:", error);
      throw new Error(handleApiError(error));
    }
  }

  // Test database connection
  async testConnection(configData) {
    try {
      logApiCall(
        "POST",
        `${API_BASE_URL}/api/v1/backup-config/test-connection`,
        configData
      );

      const response = await fetch(
        `${API_BASE_URL}/api/v1/backup-config/test-connection`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(configData),
        }
      );

      const data = await response.json();
      logApiResponse(response, data);

      if (!response.ok) {
        throw new Error(data.message || data.error || "Connection test failed");
      }

      return data;
    } catch (error) {
      console.error("API Error - Test Connection:", error);
      throw new Error(handleApiError(error));
    }
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
