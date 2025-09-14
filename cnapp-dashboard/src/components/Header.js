import React from "react";

const Header = ({ onSearch, searchTerm }) => {
  return (
    <header className="header">
      <div className="header-left">
        <nav className="breadcrumb">
          <span className="breadcrumb-item">Home</span>
          <span className="breadcrumb-separator">{">"}</span>
          <span className="breadcrumb-item active">Dashboard V2</span>
        </nav>
      </div>

      <div className="header-right">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search widgets..."
            className="search-input"
            value={searchTerm} // <-- Controlled input
            onChange={(e) => onSearch(e.target.value)}
          />
          <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <div className="filter-container">
          <select className="filter-select">
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
