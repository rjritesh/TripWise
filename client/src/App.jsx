import React from "react";
import LandingPage from "./pages/LandingPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyTrips from "./pages/MyTrips";
import Explore from "./pages/Explore";
import AIPlanner from "./pages/AIPlanner";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="my-trips" element={<MyTrips />} />
            <Route path="explore" element={<Explore />} />
            <Route path="ai-planner" element={<AIPlanner />} />
          </Route>
          <Route
            path="/my-trips"
            element={<Navigate to="/dashboard/my-trips" replace />}
          />
          <Route path="/explore" element={<Navigate to="/dashboard/explore" replace />} />
          <Route path ="/ai-planner" element={<Navigate to="/dashboard/ai-planner" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
