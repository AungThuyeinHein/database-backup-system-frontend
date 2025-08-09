// Configuration constants for the application

export const API_CONFIG = {
  BASE_URL: "http://localhost:5000/api", // Update this to match your backend
  ENDPOINTS: {
    BACKUP: "/backup",
    TEST_CONNECTION: "/backup/test-connection",
  },
  TIMEOUT: 30000, // 30 seconds
};

export const DATABASE_TYPES = [
  { value: "mysql", label: "MySQL", icon: "🐬" },
  { value: "postgres", label: "PostgreSQL", icon: "🐘" },
  { value: "mongodb", label: "MongoDB", icon: "🍃" },
];

export const SCHEDULE_OPTIONS = [
  { value: "daily", label: "Daily", color: "bg-green-100 text-green-800" },
  { value: "weekly", label: "Weekly", color: "bg-blue-100 text-blue-800" },
  {
    value: "monthly",
    label: "Monthly",
    color: "bg-purple-100 text-purple-800",
  },
  { value: "manual", label: "Manual", color: "bg-yellow-100 text-yellow-800" },
  { value: "disabled", label: "Disabled", color: "bg-gray-100 text-gray-800" },
];
