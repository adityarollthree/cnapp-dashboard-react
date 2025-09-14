import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import DashboardSection from "./components/DashboardSection";
import AddWidgetModal from "./components/AddWidgetModal";

// Initial dashboard structure
const initialData = {
  categories: {
    "CNAPP Dashboard": {
      id: "cnapp",
      name: "CNAPP Dashboard",
      isMainContainer: true,
      subCategories: {
        "CSPM Executive Dashboard": {
          id: "cspm",
          name: "CSPM Executive Dashboard",
          widgets: [
            {
              id: "cloud-accounts",
              name: "Cloud Accounts",
              type: "donut-chart",
              data: {
                total: 2,
                items: [
                  { label: "Connected", value: 2, color: "#4285f4" },
                  { label: "Not Connected", value: 2, color: "#e8eaed" },
                ],
              },
            },
            {
              id: "cloud-risk-assessment",
              name: "Cloud Account Risk Assessment",
              type: "risk-donut",
              data: {
                total: 9659,
                items: [
                  { label: "Failed", value: 1689, color: "#dc3545" },
                  { label: "Warning", value: 681, color: "#ffc107" },
                  { label: "Not available", value: 36, color: "#6c757d" },
                  { label: "Passed", value: 7253, color: "#28a745" },
                ],
              },
            },
          ],
        },
        "CWPP Dashboard": {
          id: "cwpp",
          name: "CWPP Dashboard",
          widgets: [
            {
              id: "namespace-alerts",
              name: "Top 5 Namespace Specific Alerts",
              type: "no-data",
              data: { message: "No Graph data available!" },
            },
            {
              id: "workload-alerts",
              name: "Workload Alerts",
              type: "no-data",
              data: { message: "No Graph data available!" },
            },
            {
              id: "registry-scan",
              name: "Registry Scan",
              type: "simple-metric",
              data: { value: 2, label: "Total Images" },
            },
            {
              id: "image-risk-assessment",
              name: "Image Risk Assessment",
              type: "vulnerability-bar",
              data: {
                total: 1470,
                label: "Total Vulnerabilities",
                items: [
                  { label: "Critical", value: 9, color: "#dc3545" },
                  { label: "High", value: 150, color: "#fd7e14" },
                ],
              },
            },
            {
              id: "image-security-issues",
              name: "Image Security Issues",
              type: "security-bar",
              data: {
                total: 2,
                label: "Total Images",
                items: [
                  { label: "Critical", value: 2, color: "#dc3545" },
                  { label: "High", value: 2, color: "#fd7e14" },
                ],
              },
            },
          ],
        },
      },
    },
  },
};

function App() {
  const [dashboardData, setDashboardData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Search
  const handleSearch = (term) => setSearchTerm(term);

  // Refresh Dashboard
  const handleRefresh = () => {
    setDashboardData({ ...initialData });
    setSearchTerm(""); // <-- Clear search bar input on refresh
  };

  // Add Widget
  const handleAddWidget = (categoryId, widgetIds) => {
    const newWidgets = widgetIds.map((id) => ({
      id: `${id}-${Date.now()}`,
      name: id.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      type: "simple-text",
      data: { message: `New ${id.replace("-", " ")} widget added` },
    }));

    const mainCategory = dashboardData.categories["CNAPP Dashboard"];
    const targetSubCategory = Object.keys(mainCategory.subCategories).find(
      (key) => mainCategory.subCategories[key].id === categoryId
    );

    if (targetSubCategory) {
      setDashboardData((prev) => ({
        categories: {
          "CNAPP Dashboard": {
            ...prev.categories["CNAPP Dashboard"],
            subCategories: {
              ...prev.categories["CNAPP Dashboard"].subCategories,
              [targetSubCategory]: {
                ...prev.categories["CNAPP Dashboard"].subCategories[
                  targetSubCategory
                ],
                widgets: [
                  ...prev.categories["CNAPP Dashboard"].subCategories[
                    targetSubCategory
                  ].widgets,
                  ...newWidgets,
                ],
              },
            },
          },
        },
      }));
    }
  };

  // Remove Widget
  const handleRemoveWidget = (categoryName, widgetId) => {
    const mainCategory = dashboardData.categories["CNAPP Dashboard"];
    const targetSubCategory = Object.keys(mainCategory.subCategories).find(
      (key) => mainCategory.subCategories[key].name === categoryName
    );

    if (targetSubCategory) {
      setDashboardData((prev) => ({
        categories: {
          "CNAPP Dashboard": {
            ...prev.categories["CNAPP Dashboard"],
            subCategories: {
              ...prev.categories["CNAPP Dashboard"].subCategories,
              [targetSubCategory]: {
                ...prev.categories["CNAPP Dashboard"].subCategories[
                  targetSubCategory
                ],
                widgets: prev.categories["CNAPP Dashboard"].subCategories[
                  targetSubCategory
                ].widgets.filter((w) => w.id !== widgetId),
              },
            },
          },
        },
      }));
    }
  };

  return (
    <div className="app">
      <Header onSearch={handleSearch} searchTerm={searchTerm} />

      <div className="dashboard-container">
        <div className="cnapp-main-container">
          <div className="cnapp-header">
            <h1 className="cnapp-title">CNAPP Dashboard</h1>
            <div className="cnapp-actions">
              <button
                className="action-btn"
                onClick={() => setIsModalOpen(true)}
              >
                Add Widget +
              </button>
              <button
                className="action-btn refresh-btn"
                onClick={handleRefresh}
              >
                🔄
              </button>
              <div className="menu-wrapper">
                <button
                  className="action-btn menu-btn"
                  onClick={() => setMenuOpen((prev) => !prev)}
                >
                  ⋯
                </button>
                {menuOpen && (
                  <div className="menu-dropdown">
                    <button
                      onClick={() => {
                        handleRefresh();
                        setMenuOpen(false);
                      }}
                    >
                      Refresh Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setMenuOpen(false);
                      }}
                    >
                      Add Widget
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sub-dashboards grid */}
          <div className="sub-dashboards-grid">
            {Object.entries(
              dashboardData.categories["CNAPP Dashboard"].subCategories
            ).map(([categoryName, category]) => (
              <DashboardSection
                key={categoryName}
                categoryName={categoryName}
                category={category}
                onAddWidget={() => setIsModalOpen(true)}
                onRemoveWidget={handleRemoveWidget}
                isSubDashboard={true}
                searchTerm={searchTerm} // <-- Pass searchTerm here
              />
            ))}
          </div>
        </div>
      </div>

      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddWidget={handleAddWidget}
        categories={dashboardData.categories["CNAPP Dashboard"].subCategories}
      />
    </div>
  );
}

export default App;
