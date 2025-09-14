import React from 'react';

const DonutChart = ({ data, isRiskChart = false }) => {
  const { total, items } = data;

  // Calculate percentages and cumulative angles for the donut chart
  const totalValue = items.reduce((sum, item) => sum + item.value, 0);
  let cumulativeAngle = 0;

  const segments = items.map(item => {
    const percentage = (item.value / totalValue) * 100;
    const angle = (percentage / 100) * 360;
    const segment = {
      ...item,
      percentage,
      startAngle: cumulativeAngle,
      endAngle: cumulativeAngle + angle
    };
    cumulativeAngle += angle;
    return segment;
  });

  // SVG donut chart properties
  const size = 120;
  const center = size / 2;
  const radius = 45;
  const strokeWidth = 12;

  const createPath = (startAngle, endAngle) => {
    const start = polarToCartesian(center, center, radius, endAngle);
    const end = polarToCartesian(center, center, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      "M", start.x, start.y, 
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(" ");
  };

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <div className={`donut-chart ${isRiskChart ? 'risk-chart' : ''}`}>
      <div className="chart-container">
        <svg width={size} height={size} className="donut-svg">
          {segments.map((segment, index) => (
            <path
              key={index}
              d={createPath(segment.startAngle, segment.endAngle)}
              fill="none"
              stroke={segment.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div className="chart-center">
          <div className="chart-total">{total}</div>
          <div className="chart-label">Total</div>
        </div>
      </div>

      <div className="chart-legend">
        {items.map((item, index) => (
          <div key={index} className="legend-item">
            <span 
              className="legend-color" 
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="legend-label">{item.label}</span>
            <span className="legend-value">({item.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;