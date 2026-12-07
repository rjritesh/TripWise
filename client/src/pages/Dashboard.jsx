import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLocation, useNavigate, useOutlet } from "react-router-dom";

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

const navigation = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", icon: "grid" },
      { label: "My Trips", icon: "plane", count: "2" },
      { label: "Explore", icon: "compass" },
      { label: "AI Planner", icon: "sparkles" },
      { label: "Saved Places", icon: "bookmark" },
    ],
  },
  {
    title: "Manage",
    items: [
      { label: "Budget & Expenses", icon: "wallet" },
      { label: "Collaborations", icon: "users" },
      { label: "Notifications", icon: "bell", count: "3" },
    ],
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

const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    plane: (
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16Z" />
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m16.2 7.8-2.4 6-6 2.4 2.4-6 6-2.4Z" />
      </>
    ),
    bookmark: (
      <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    sparkles: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
        <path d="M9 3v15m6-12v15" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 9h18m-5 5h2" />
        <path d="M7 5V3h10v2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5" />
        <path d="M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
};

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
        {/* SIDEBAR */}
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[250px] flex-col border-r border-[#E8EDF0] bg-white px-6 py-7 lg:flex">
          {/* LOGO */}
          <a href="#" className="mb-10 flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#263D4E] text-white">
              <Icon name="plane" size={21} />
            </div>
            <span className="text-[22px] font-bold tracking-tight">
              TripWise<span className="text-[#718B9B]">.</span>
            </span>
          </a>

          {/* NAVIGATION */}
          <nav className="min-h-0 flex-1 space-y-8 overflow-y-auto pr-1">
            {navigation.map((group) => (
              <div key={group.title}>
                <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#A0ABB2]">
                  {group.title}
                </p>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const isActive = currentNav === item.label;

                    return (
                      <button
                        key={item.label}
                        onClick={() => {
                          setActiveNav(item.label);
                          if (item.label === "My Trips") {
                            navigate("/dashboard/my-trips");
                          } else if (item.label === "Overview") {
                            navigate("/dashboard");
                          } else if( item.label === "AI Planner") {
                            navigate("/dashboard/ai-planner");
                          } else if( item.label === "Explore") {
                            navigate("/dashboard/explore");
                          } else if( item.label === "Saved Places") {
                            navigate("/dashboard/saved-places");
                          }
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[12px] font-semibold transition-all ${
                          isActive
                            ? "bg-[#263D4E] text-white shadow-lg shadow-[#263D4E]/10"
                            : "text-[#71818B] hover:bg-[#F2F5F6] hover:text-[#263D4E]"
                        }`}
                      >
                        <Icon name={item.icon} size={18} />
                        <span className="flex-1">{item.label}</span>

                        {item.count && (
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] ${
                              isActive
                                ? "bg-white/15 text-white"
                                : "bg-[#EDF2F4] text-[#718B9B]"
                            }`}
                          >
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* SETTINGS */}
            <div>
              <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#A0ABB2]">
                Preferences
              </p>

              <button
                onClick={() => setActiveNav("Settings")}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[12px] font-semibold transition ${
                  activeNav === "Settings"
                    ? "bg-[#263D4E] text-white"
                    : "text-[#71818B] hover:bg-[#F2F5F6]"
                }`}
              >
                <Icon name="settings" size={18} />
                Settings
              </button>
            </div>
          </nav>

          {/* AI PROMO */}
          <div className="mt-5 shrink-0 rounded-2xl bg-[#F1F5F6] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#718B9B]">
              <Icon name="sparkles" size={19} />
            </div>

            <h3 className="text-xs font-bold">Travel smarter with AI</h3>

            <p className="mt-2 text-[10px] leading-5 text-[#82919A]">
              Create personalized travel plans with your AI assistant.
            </p>

            <button
              onClick={() => setActiveNav("AI Planner")}
              className="mt-3 flex items-center gap-2 text-[10px] font-bold text-[#263D4E]"
            >
              Explore AI Planner
              <Icon name="arrow" size={13} />
            </button>
          </div>

          {/* FIXED PROFILE AREA */}
          <div className="mt-5 flex shrink-0 items-center gap-3 border-t border-[#E8EDF0] pt-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5ECEF] text-xs font-bold">
              RK
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">Ritesh Kumar</p>
              <p className="mt-1 text-[10px] text-[#91A0A8]">Free account</p>
            </div>

            <button
              aria-label="Logout"
              className="text-[#91A0A8] transition hover:text-[#263D4E]"
            >
              <Icon name="logout" size={17} />
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 lg:ml-[250px]">
          {/* TOPBAR */}
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E8EDF0] bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#263D4E] text-white">
                <Icon name="plane" size={18} />
              </div>
              <span className="text-lg font-bold">TripWise.</span>
            </div>

            <div className="relative hidden w-full max-w-[350px] md:block">
              <Icon
                name="search"
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A1ADB4]"
              />

              <input
                type="text"
                placeholder="Search trips, destinations..."
                className="h-11 w-full rounded-xl border border-[#E8EDF0] bg-[#F8FAFB] pl-11 pr-4 text-xs outline-none transition focus:border-[#718B9B]"
              />
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <button
                aria-label="Notifications"
                onClick={() => setActiveNav("Notifications")}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8EDF0] text-[#71818B] transition hover:bg-[#F4F7F8]"
              >
                <Icon name="bell" size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#D58B72]" />
              </button>

              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-bold">Ritesh Kumar</p>
                  <p className="mt-1 text-[10px] text-[#91A0A8]">Traveler</p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7EB] text-xs font-bold">
                  RK
                </div>
              </div>
            </div>
          </header>

          {/* DASHBOARD CONTENT */}
          {outlet ?? (
          <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
            {/* WELCOME */}
            <motion.section
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                  Friday, December 4, 2026
                </p>

                <h1 className="text-[28px] font-bold tracking-tight text-[#172936] sm:text-[36px]">
                  Welcome back, Ritesh <span>✈️</span>
                </h1>

                <p className="mt-2 text-sm text-[#87969E]">
                  Your next adventure is closer than you think.
                </p>
              </div>

              <motion.button
                whileHover={shouldReduceMotion ? {} : { scale: 1.035, y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-6 text-xs font-bold text-white shadow-lg shadow-[#263D4E]/15 transition hover:bg-[#172936]"
              >
                <Icon name="plus" size={17} />
                Create New Trip
              </motion.button>
            </motion.section>

            {/* OVERVIEW STATS */}
            <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.article
                  key={stat.label}
                  variants={reveal}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.08 }}
                  whileHover={cardHover}
                  className="rounded-2xl border border-[#E8EDF0] bg-white p-5 shadow-[0_3px_15px_rgba(38,61,78,0.025)] transition-shadow hover:shadow-[0_12px_30px_rgba(38,61,78,0.07)]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#87969E]">
                      {stat.label}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                      <Icon name={stat.icon} size={19} />
                    </div>
                  </div>

                  <p className="text-[30px] font-bold tracking-tight text-[#172936]">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-[10px] font-medium text-[#91A0A8]">
                    {stat.note}
                  </p>
                </motion.article>
              ))}
            </section>

            {/* UPCOMING TRIPS */}
            <section className="mb-10">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                    Your travel plans
                  </p>
                  <h2 className="text-xl font-bold tracking-tight text-[#172936]">
                    Upcoming Trips
                  </h2>
                </div>

                <button
                  onClick={() => navigate("/dashboard/my-trips")}
                  className="flex items-center gap-2 text-xs font-bold text-[#718B9B] transition hover:text-[#263D4E]"
                >
                  View all <Icon name="arrow" size={15} />
                </button>
              </div>

              <div className="grid gap-5 xl:grid-cols-2">
                {trips.map((trip) => (
                  <motion.article
                    key={trip.id}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={cardHover}
                    className="group overflow-hidden rounded-2xl border border-[#E8EDF0] bg-white shadow-[0_3px_15px_rgba(38,61,78,0.025)] transition-shadow hover:shadow-[0_15px_35px_rgba(38,61,78,0.08)]"
                  >
                    <div className="relative h-[195px] overflow-hidden">
                      <motion.img
                        src={trip.image}
                        alt={trip.name}
                        className="h-full w-full object-cover"
                        whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
                        transition={{ duration: 0.7 }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#172936]/60 via-transparent to-transparent" />

                      <span
                        className={`absolute left-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-bold backdrop-blur-md ${
                          trip.status === "Upcoming"
                            ? "bg-white/90 text-[#263D4E]"
                            : "bg-[#F3E9D8]/95 text-[#977342]"
                        }`}
                      >
                        {trip.status}
                      </span>

                      <span className="absolute bottom-5 left-5 text-xs font-semibold text-white/90">
                        {trip.duration} journey
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-[#172936]">
                            {trip.name}
                          </h3>

                          <p className="mt-2 flex items-center gap-2 text-xs text-[#87969E]">
                            <Icon name="map" size={14} />
                            {trip.location}
                          </p>
                        </div>

                        <button className="rounded-lg p-2 text-[#91A0A8] transition hover:bg-[#F2F5F6]">
                          <span className="text-xl leading-none">···</span>
                        </button>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDF0F2] pt-5">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#87969E]">
                          <Icon name="clock" size={15} />
                          {trip.dates}
                        </div>

                        <div className="flex items-center">
                          {trip.people.map((person, i) => (
                            <div
                              key={i}
                              className={`-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold ${
                                i === 0
                                  ? "bg-[#DCE7EB] text-[#263D4E]"
                                  : i === 1
                                    ? "bg-[#E9E2D8] text-[#806F58]"
                                    : "bg-[#E6E9DF] text-[#68775E]"
                              }`}
                            >
                              {person}
                            </div>
                          ))}

                          <span className="ml-2 text-[10px] text-[#91A0A8]">
                            {trip.people.length} travelers
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* AI PLANNER */}
            <motion.section
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative mb-10 overflow-hidden rounded-3xl bg-[#172936] px-6 py-9 text-white sm:px-10 sm:py-11"
            >
              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-5 -top-20 h-60 w-60 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#718B9B]/15 blur-3xl" />

              <div className="relative z-10 flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#D5E1E6]">
                    <Icon name="sparkles" size={14} />
                    YOUR PERSONAL AI TRAVEL ASSISTANT
                  </div>

                  <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    Dream it. Plan it.
                    <br />
                    Let AI handle the details.
                  </h2>

                  <p className="mt-3 max-w-md text-xs leading-6 text-[#B7C6CD] sm:text-sm">
                    Get personalized itineraries, discover new destinations, and
                    turn your travel ideas into unforgettable adventures.
                  </p>

                  <motion.button
                    whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                    onClick={() => setActiveNav("AI Planner")}
                    className="mt-6 flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#EAF0F2]"
                  >
                    Start planning with AI
                    <Icon name="arrow" size={16} />
                  </motion.button>
                </div>

                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { y: [0, -10, 0], rotate: [0, 2, 0] }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden h-40 w-40 items-center justify-center rounded-[35px] border border-white/15 bg-white/[0.07] text-7xl backdrop-blur-md md:flex"
                >
                  ✈️
                </motion.div>
              </div>
            </motion.section>

            {/* BUDGET + COLLABORATION */}
            <section className="mb-10 grid gap-5 xl:grid-cols-2">
              {/* BUDGET CARD */}
              <motion.article
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-[#E8EDF0] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                      Travel finances
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-[#172936]">
                      Budget Overview
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                    <Icon name="wallet" size={20} />
                  </div>
                </div>

                <div className="mt-7">
                  <p className="text-xs text-[#91A0A8]">Total planned budget</p>

                  <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#172936]">
                    ₹85,000
                  </h3>

                  <div className="mt-5 flex justify-between text-[11px]">
                    <span className="font-semibold text-[#718B9B]">
                      ₹32,000 spent
                    </span>
                    <span className="text-[#91A0A8]">₹53,000 remaining</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDF1F3]">
                    <div className="h-full w-[38%] rounded-full bg-[#718B9B]" />
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EDF0F2] pt-5">
                    <p className="text-[11px] text-[#91A0A8]">
                      Across your planned trips
                    </p>

                    <button
                      onClick={() => setActiveNav("Budget & Expenses")}
                      className="flex items-center gap-2 text-[11px] font-bold text-[#263D4E] hover:text-[#718B9B]"
                    >
                      Manage budget
                      <Icon name="arrow" size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>

              {/* COLLABORATION CARD */}
              <motion.article
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-[#E8EDF0] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                      Travel together
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-[#172936]">
                      Collaborations
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                    <Icon name="users" size={20} />
                  </div>
                </div>

                <div className="mt-7 rounded-xl bg-[#F6F8F9] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#172936]">
                        Bali Adventure
                      </p>
                      <p className="mt-1 text-[10px] text-[#91A0A8]">
                        Shared trip · 2 members
                      </p>
                    </div>

                    <span className="rounded-full bg-[#E6EFE9] px-3 py-1 text-[9px] font-bold text-[#66836D]">
                      Active
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center">
                      {["RK", "AS"].map((person, i) => (
                        <div
                          key={person}
                          className={`-ml-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${
                            i === 0
                              ? "bg-[#DCE7EB] text-[#263D4E]"
                              : "bg-[#E9E2D8] text-[#806F58]"
                          }`}
                        >
                          {person}
                        </div>
                      ))}

                      <span className="ml-3 text-[10px] text-[#87969E]">
                        Planning together
                      </span>
                    </div>

                    <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3E9EC] bg-white text-[#718B9B]">
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <p className="text-[11px] text-[#91A0A8]">
                    Plan your next trip together
                  </p>

                  <button
                    onClick={() => setActiveNav("Collaborations")}
                    className="flex items-center gap-2 text-[11px] font-bold text-[#263D4E] hover:text-[#718B9B]"
                  >
                    View all
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </motion.article>
            </section>

            {/* EXPLORE DESTINATIONS */}
            <section className="mb-10">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                    Find your next escape
                  </p>
                  <h2 className="text-xl font-bold tracking-tight text-[#172936]">
                    Explore destinations
                  </h2>
                </div>

                <button
                  onClick={() => setActiveNav("Explore")}
                  className="flex items-center gap-2 text-xs font-bold text-[#718B9B] transition hover:text-[#263D4E]"
                >
                  Explore all <Icon name="arrow" size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {destinations.map((destination) => (
                  <motion.article
                    key={destination.name}
                    whileHover={cardHover}
                    className="group relative h-[220px] overflow-hidden rounded-2xl bg-[#DCE5E9]"
                  >
                    <motion.img
                      src={destination.image}
                      alt={destination.name}
                      className="h-full w-full object-cover"
                      whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
                      transition={{ duration: 0.8 }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#142631]/80 via-[#142631]/10 to-transparent" />

                    <div className="absolute bottom-5 left-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-white/75">
                        {destination.country}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-white">
                        {destination.name}
                      </h3>
                    </div>

                    <button
                      aria-label={`Explore ${destination.name}`}
                      onClick={() => setActiveNav("Explore")}
                      className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-[#263D4E]"
                    >
                      <Icon name="arrow" size={16} />
                    </button>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* RECENT ACTIVITY */}
            <section className="mb-10">
              <div className="mb-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                  What's happening
                </p>
                <h2 className="text-xl font-bold tracking-tight text-[#172936]">
                  Recent Activity
                </h2>
              </div>

              <div className="rounded-2xl border border-[#E8EDF0] bg-white p-5 sm:p-7">
                {activities.map((activity, index) => (
                  <div
                    key={activity.title}
                    className={`flex items-start gap-4 py-4 ${
                      index !== activities.length - 1
                        ? "border-b border-[#EDF0F2]"
                        : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                      <Icon name={activity.icon} size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold text-[#263D4E]">
                        {activity.title}
                      </h3>

                      <p className="mt-1 text-[11px] leading-5 text-[#91A0A8]">
                        {activity.description}
                      </p>
                    </div>

                    <span className="shrink-0 text-[10px] text-[#A0ABB2]">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </section>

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
