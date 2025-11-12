import React, { useState } from "react";
import "./App.css";

const App = () => {
  // 🔹 Unified State for all form fields
  const [settingsData, setSettingsData] = useState({
    username: "john_doe",
    notificationFrequency: "weekly",
    isTwoFactorEnabled: false,
    themePreference: "light",
  });

  // 🔹 Success message visibility
  const [isSaved, setIsSaved] = useState(false);

  // 🔹 Universal change handler
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setSettingsData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // 🔹 Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Settings:", settingsData);

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Hide success message after 2s
  };

  return (
    <div className="app-container">
      <h1>⚙️ SaaS Application Settings</h1>

      {isSaved && <p className="success-msg">✅ Settings saved successfully!</p>}

      <form onSubmit={handleSubmit} className="settings-form">
        {/* Username Field */}
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            id="username"
            value={settingsData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />
        </div>

        {/* Notification Frequency */}
        <div className="form-group">
          <label htmlFor="notificationFrequency">Notification Frequency</label>
          <select
            name="notificationFrequency"
            id="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </div>

        {/* Two-Factor Authentication */}
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="isTwoFactorEnabled"
              checked={settingsData.isTwoFactorEnabled}
              onChange={handleChange}
            />
            Enable Two-Factor Authentication
          </label>
        </div>

        {/* Theme Preference */}
        <div className="form-group">
          <label>Theme Preference</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="themePreference"
                value="light"
                checked={settingsData.themePreference === "light"}
                onChange={handleChange}
              />
              Light Mode
            </label>
            <label>
              <input
                type="radio"
                name="themePreference"
                value="dark"
                checked={settingsData.themePreference === "dark"}
                onChange={handleChange}
              />
              Dark Mode
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="save-btn">
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default App;
