import React from "react";
import Widget from "./Widget";

function DashboardSection({
  categoryName,
  category,
  onAddWidget,
  onRemoveWidget,
  searchTerm, // <-- Accept searchTerm as prop
}) {
  // Filter widgets by searchTerm
  const filteredWidgets = searchTerm
    ? category.widgets.filter((widget) =>
        widget.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : category.widgets;

  return (
    <div className="dashboard-section">
      {/* Section Header */}
      <div className="section-header">
        <h2 className="section-title">{categoryName}</h2>
      </div>

      {/* Widgets Grid */}
      <div className="widgets-grid">
        {filteredWidgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            categoryName={categoryName}
            onRemove={onRemoveWidget}
          />
        ))}

        {/* Add Widget Card */}
        <div className="add-widget-card" onClick={onAddWidget}>
          <div className="add-widget-content">
            <div className="add-widget-icon">+</div>
            <div className="add-widget-text">Add New Widget</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardSection;
