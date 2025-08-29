import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Lazy load Dashboard
const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Router>
      <Suspense
        fallback={
          <div style={{ padding: "2rem", textAlign: "center" }}>
            <h2>Loading…</h2>
          </div>
        }
      >
        <Routes>
          {/* All routes handled inside Dashboard */}
          <Route path="/*" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
