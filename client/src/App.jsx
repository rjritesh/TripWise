import React from "react";
import LandingPage from "./pages/LandingPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyTrips from "./pages/MyTrips";
import Explore from "./pages/Explore";
import AIPlanner from "./pages/AIPlanner";
import SavedPlaces from "./pages/SavedPlaces";
import BudgetExpenses from "./pages/BudgetExpenses";
import Settings from "./pages/Settings";
import Collaboration from "./pages/Collaboration";
import TripDetails from "./pages/TripDetails";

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
            <Route path="saved-places" element={<SavedPlaces />} />
            <Route path="budget-expenses" element={<BudgetExpenses />} />
            <Route path ="settings" element={<Settings />} />
            <Route path ="collaboration" element={<Collaboration />} />
            <Route path="my-trips/:tripId" element={<TripDetails />} />
          </Route>
          <Route
            path="/my-trips"
            element={<Navigate to="/dashboard/my-trips" replace />}
          />
          <Route path="/explore" element={<Navigate to="/dashboard/explore" replace />} />
          <Route path ="/ai-planner" element={<Navigate to="/dashboard/ai-planner" replace />} />
          <Route path="/saved-places" element={<Navigate to="/dashboard/saved-places" replace />} />
          <Route path="/budget-expenses" element={<Navigate to="/dashboard/budget-expenses" replace />} />
          <Route path="/settings" element={<Navigate to="/dashboard/settings" replace />} />
          <Route path="/collaboration" element={<Navigate to="/dashboard/collaboration" replace />} />
          <Route path="my-trips/:tripId" element={<TripDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
