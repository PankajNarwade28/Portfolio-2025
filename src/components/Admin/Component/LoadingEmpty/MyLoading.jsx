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
        <div className="admin-loading-stage" aria-hidden="true">
          <span className="admin-loading-drop admin-loading-drop--one" />
          <span className="admin-loading-drop admin-loading-drop--two" />
          <span className="admin-loading-drop admin-loading-drop--three" />
          <span className="admin-loading-ripple admin-loading-ripple--one" />
          <span className="admin-loading-ripple admin-loading-ripple--two" />
        </div>

        <div className="admin-loading-copy">
          <span className="admin-loading-label">Live Connection</span>
          <h2>{message}</h2>
        </div>
      </div>
    </div>
  );
};

export default Loading;