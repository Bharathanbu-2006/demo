// Sidebar.jsx
import React from "react";

function sidebar() {
  return (
    <aside>
      <h3>Menu</h3>
      <ul>
        <li><a href="/overview">Overview</a></li>
        <li><a href="/analytics">Analytics</a></li>
        <li><a href="/reports">Reports</a></li>
        <li><a href="/settings">Settings</a></li>
      </ul>
    </aside>
  );
}

export default Sidebar;