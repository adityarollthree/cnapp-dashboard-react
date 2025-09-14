import React, { useState } from 'react';

const AddWidgetModal = ({ isOpen, onClose, onAddWidget, categories }) => {
  const [activeTab, setActiveTab] = useState('CSPM');
  const [selectedWidgets, setSelectedWidgets] = useState({});

  // Widget options for each tab
  const widgetOptions = {
    CSPM: [
      { id: 'cloud-accounts', name: 'Cloud Accounts' },
      { id: 'cloud-account-risk-assessment', name: 'Cloud Account Risk Assessment' },
      { id: 'compliance-overview', name: 'Compliance Overview' },
      { id: 'security-score', name: 'Security Score' }
    ],
    CWPP: [
      { id: 'workload-alerts', name: 'Workload Alerts' },
      { id: 'namespace-alerts', name: 'Top 5 Namespace Specific Alerts' },
      { id: 'security-issues', name: 'Security Issues' },
      { id: 'runtime-protection', name: 'Runtime Protection' }
    ],
    Image: [
      { id: 'image-risk-assessment', name: 'Image Risk Assessment' },
      { id: 'image-security-issues', name: 'Image Security Issues' },
      { id: 'vulnerability-scan', name: 'Vulnerability Scan' },
      { id: 'registry-scan', name: 'Registry Scan' }
    ],
    Ticket: [
      { id: 'open-tickets', name: 'Open Tickets' },
      { id: 'resolved-tickets', name: 'Resolved Tickets' },
      { id: 'ticket-trends', name: 'Ticket Trends' },
      { id: 'priority-tickets', name: 'Priority Tickets' }
    ]
  };

  const handleWidgetToggle = (widgetId) => {
    setSelectedWidgets(prev => ({
      ...prev,
      [widgetId]: !prev[widgetId]
    }));
  };

  const handleConfirm = () => {
    const selectedWidgetIds = Object.keys(selectedWidgets).filter(
      id => selectedWidgets[id]
    );

    if (selectedWidgetIds.length > 0) {
      // Map tab to category
      const categoryMap = {
        'CSPM': 'cspm',
        'CWPP': 'cwpp',
        'Image': 'cwpp',
        'Ticket': 'cnapp'
      };

      onAddWidget(categoryMap[activeTab], selectedWidgetIds);
      setSelectedWidgets({});
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedWidgets({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Add Widget</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <p className="modal-description">
            Personalise your dashboard by adding the following widget
          </p>

          <div className="tabs-container">
            <div className="tabs">
              {Object.keys(widgetOptions).map(tab => (
                <button
                  key={tab}
                  className={`tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="widget-options">
            {widgetOptions[activeTab].map(widget => (
              <label key={widget.id} className="widget-option">
                <input
                  type="checkbox"
                  checked={selectedWidgets[widget.id] || false}
                  onChange={() => handleWidgetToggle(widget.id)}
                />
                <span className="checkbox-custom"></span>
                <span className="widget-option-text">{widget.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button className="btn-confirm" onClick={handleConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;