import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLocation, useNavigate, useOutlet } from "react-router-dom";
import DashboardAIPlannerBanner from "../components/dashboard/DashboardAIPlannerBanner";
import DashboardBudgetCollaboration from "../components/dashboard/DashboardBudgetCollaboration";
import DashboardDestinations from "../components/dashboard/DashboardDestinations";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardRecentActivity from "../components/dashboard/DashboardRecentActivity";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardWelcome from "../components/dashboard/DashboardWelcome";
import UpcomingTripsSection from "../components/dashboard/UpcomingTripsSection";

const trips = [
  {
    id: 1,
    name: "Paris Getaway",
    location: "Paris, France",
    dates: "12 Dec – 18 Dec, 2026",
    duration: "6 days",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900",
    people: ["R", "A", "S"],
  },
  {
    id: 2,
    name: "Bali Adventure",
    location: "Bali, Indonesia",
    dates: "05 Jan – 12 Jan, 2027",
    duration: "7 days",
    status: "Planning",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    people: ["R", "A"],
  },
];

const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=700",
  },
  {
    name: "Kyoto",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700",
  },
  {
    name: "New York",
    country: "United States",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=700",
  },
];

const activities = [
  {
    icon: "plane",
    title: "Paris Getaway created",
    description: "You created a new trip to Paris.",
    time: "2 hours ago",
  },
  {
    icon: "users",
    title: "New travel invitation",
    description: "An invitation was received for Bali Adventure.",
    time: "Yesterday",
  },
  {
    icon: "wallet",
    title: "Expense added",
    description: "Hotel booking added to your travel budget.",
    time: "2 days ago",
  },
];

const Dashboard = () => {
  const [activeNav, setActiveNav] = useState("Overview");
  const shouldReduceMotion = useReducedMotion();

  const navigate = useNavigate();
  const location = useLocation();
  const outlet = useOutlet();
  const currentNav =
    location.pathname === "/dashboard/my-trips"
      ? "My Trips"
      : location.pathname === "/dashboard"
        ? "Overview"
        : activeNav;

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardHover = shouldReduceMotion
    ? {}
    : {
        y: -5,
        transition: { duration: 0.25 },
      };

  const stats = [
    {
      label: "Total Trips",
      value: "12",
      note: "Across all your journeys",
      icon: "plane",
    },
    {
      label: "Upcoming Trips",
      value: "02",
      note: "Your next adventures",
      icon: "compass",
    },
    {
      label: "Completed Trips",
      value: "10",
      note: "Memories collected",
      icon: "map",
    },
    {
      label: "Saved Places",
      value: "24",
      note: "On your wishlist",
      icon: "bookmark",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8F9] font-[Montserrat] text-[#263D4E]">
      <div className="flex min-h-screen">
        <DashboardSidebar
          currentNav={currentNav}
          setActiveNav={setActiveNav}
          navigate={navigate}
        />

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 lg:ml-[250px]">
          <DashboardHeader setActiveNav={setActiveNav} />

          {/* DASHBOARD CONTENT */}
          {outlet ?? (
            <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
              <DashboardWelcome
                reveal={reveal}
                shouldReduceMotion={shouldReduceMotion}
              />

              {/* OVERVIEW STATS */}
              <DashboardStats
                stats={stats}
                reveal={reveal}
                cardHover={cardHover}
              />

              {/* UPCOMING TRIPS */}
              <UpcomingTripsSection
                trips={trips}
                reveal={reveal}
                cardHover={cardHover}
                shouldReduceMotion={shouldReduceMotion}
                navigate={navigate}
              />

              <DashboardAIPlannerBanner
                reveal={reveal}
                shouldReduceMotion={shouldReduceMotion}
                setActiveNav={setActiveNav}
              />

              <DashboardBudgetCollaboration
                reveal={reveal}
                setActiveNav={setActiveNav}
              />

              {/* EXPLORE DESTINATIONS */}
              <DashboardDestinations
                destinations={destinations}
                cardHover={cardHover}
                shouldReduceMotion={shouldReduceMotion}
                setActiveNav={setActiveNav}
              />

              {/* RECENT ACTIVITY */}
              <DashboardRecentActivity activities={activities} />

              {/* FOOTER */}
              <footer className="mt-14 flex flex-col justify-between gap-3 border-t border-[#E6ECEF] py-6 text-[10px] text-[#9AA7AE] sm:flex-row">
                <p>© 2026 TripWise. Made for the love of travel.</p>

                <div className="flex gap-5">
                  <a href="#" className="transition hover:text-[#263D4E]">
                    Privacy
                  </a>
                  <a href="#" className="transition hover:text-[#263D4E]">
                    Terms
                  </a>
                  <a href="#" className="transition hover:text-[#263D4E]">
                    Support
                  </a>
                </div>
              </footer>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
