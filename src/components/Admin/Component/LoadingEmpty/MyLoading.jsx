import React from 'react';

const Loading = ({ message = "Synchronizing Data..." }) => {
  return (
    <div
      className="admin-loading-screen"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="admin-loading-card">
        <div className="admin-loading-indicator" aria-hidden="true">
          <span className="admin-loading-orbit" />
          <span className="admin-loading-glow" />
          <span className="admin-loading-core" />
        </div>

        <div className="admin-loading-copy">
          <span className="admin-loading-label">Live Connection</span>
          <h2>{message}</h2>
          <div className="admin-loading-progress" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;