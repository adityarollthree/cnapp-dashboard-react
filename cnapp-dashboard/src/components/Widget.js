import React from 'react';
import DonutChart from './charts/DonutChart';
import VulnerabilityBar from './charts/VulnerabilityBar';

const Widget = ({ widget, categoryName, onRemove }) => {
  const handleRemove = () => {
    onRemove(categoryName, widget.id);
  };

  const renderWidgetContent = () => {
    switch (widget.type) {
      case 'donut-chart':
        return <DonutChart data={widget.data} />;

      case 'risk-donut':
        return <DonutChart data={widget.data} isRiskChart={true} />;

      case 'vulnerability-bar':
        return <VulnerabilityBar data={widget.data} />;

      case 'security-bar':
        return <VulnerabilityBar data={widget.data} isSecurityIssues={true} />;

      case 'simple-metric':
        return (
          <div className="simple-metric">
            <div className="metric-value">{widget.data.value}</div>
            <div className="metric-label">{widget.data.label}</div>
          </div>
        );

      case 'no-data':
        return (
          <div className="no-data">
            <div className="no-data-icon">📊</div>
            <div className="no-data-text">{widget.data.message}</div>
          </div>
        );

      case 'simple-text':
        return (
          <div className="simple-text">
            <p>{widget.data.message}</p>
          </div>
        );

      default:
        return (
          <div className="default-widget">
            <p>Widget content</p>
          </div>
        );
    }
  };

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3 className="widget-title">{widget.name}</h3>
        <button className="widget-remove" onClick={handleRemove}>
          ×
        </button>
      </div>

      <div className="widget-content">
        {renderWidgetContent()}
      </div>
    </div>
  );
};

export default Widget;