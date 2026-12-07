
import React from "react";
import { motion, useReducedMotion } from "motion/react";

const trips = [
  {
    id: 1,
    name: "Paris Getaway",
    location: "Paris, France",
    dates: "12 – 18 Dec, 2026",
    duration: "6 Days",
    travelers: 3,
    status: "Upcoming",
    budget: "$2,400",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900",
    initials: ["R", "A", "S"],
  },
  {
    id: 2,
    name: "Bali Adventure",
    location: "Bali, Indonesia",
    dates: "05 – 12 Jan, 2027",
    duration: "7 Days",
    travelers: 2,
    status: "Planning",
    budget: "$1,800",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    initials: ["R", "A"],
  },
  {
    id: 3,
    name: "Kyoto Exploration",
    location: "Kyoto, Japan",
    dates: "20 – 26 Mar, 2027",
    duration: "6 Days",
    travelers: 2,
    status: "Planning",
    budget: "$2,100",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    initials: ["R", "M"],
  },
  {
    id: 4,
    name: "New York Escape",
    location: "New York, USA",
    dates: "10 – 15 Oct, 2026",
    duration: "5 Days",
    travelers: 1,
    status: "Completed",
    budget: "$1,600",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900",
    initials: ["R"],
  },
];

const filters = ["All Trips", "Upcoming", "Planning", "Completed"];

const Icon = ({ name, size = 18 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    arrow: <><path d="M5 12h14M12 5l7 7-7 7" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 15h.01" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
};

const Status = ({ status }) => {
  const styles = {
    Upcoming: "bg-emerald-50 text-emerald-700",
    Planning: "bg-amber-50 text-amber-700",
    Completed: "bg-slate-100 text-slate-600",
  };

  return (
    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
};

const MyTrips = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] font-['Montserrat'] text-[#263D4E]">

      {/* Main Content */}
      <main className="mx-auto max-w-[1500px] px-6 py-8 md:px-10 lg:px-12">

        {/* Page Heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div>
            <p className="mb-2 text-sm font-medium text-[#718B9B]">
              Workspace / My Trips
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#172936] md:text-4xl">
              My Trips
            </h1>

            <p className="mt-2 text-sm text-[#718B9B]">
              All your travel plans, organized in one place.
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#263D4E]/10 transition hover:-translate-y-0.5 hover:bg-[#172936]">
            <Icon name="plus" size={17} />
            Create New Trip
          </button>
        </motion.div>

        {/* Overview Stats */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {[
            { label: "Total Trips", value: "12", detail: "All your adventures", icon: "map" },
            { label: "Upcoming", value: "02", detail: "Trips on the horizon", icon: "calendar" },
            { label: "Planning", value: "03", detail: "Trips in progress", icon: "plus" },
            { label: "Completed", value: "07", detail: "Memories made", icon: "users" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E8EEF1] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium text-[#718B9B]">{stat.label}</p>
                <div className="rounded-xl bg-[#F0F4F6] p-2.5 text-[#526F80]">
                  <Icon name={stat.icon} />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-[#172936]">{stat.value}</h2>
              <p className="mt-1 text-xs text-[#91A2AC]">{stat.detail}</p>
            </div>
          ))}
        </motion.div>

        {/* Trip List Header */}
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#172936]">Your Adventures</h2>
            <p className="mt-1 text-sm text-[#91A2AC]">
              Manage and keep track of your journeys.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search */}
            <div className="flex items-center gap-2 rounded-xl border border-[#E5ECEF] bg-white px-4 py-3">
              <Icon name="search" size={17} />
              <input
                type="text"
                placeholder="Search trips..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#A1AFB7] sm:w-44"
              />
            </div>

            <button className="rounded-xl border border-[#E5ECEF] bg-white px-4 py-3 text-sm font-medium text-[#526F80]">
              Recently Added ↓
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter, index) => (
            <button
              key={filter}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                index === 0
                  ? "bg-[#263D4E] text-white shadow-md shadow-[#263D4E]/10"
                  : "border border-[#E5ECEF] bg-white text-[#718B9B] hover:bg-[#EDF2F4]"
              }`}
            >
              {filter}
              {index === 0 && <span className="ml-2 text-xs opacity-70">12</span>}
            </button>
          ))}
        </div>

        {/* Trips Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {trips.map((trip) => (
            <motion.article
              key={trip.id}
              variants={reveal}
              transition={{ duration: 0.45 }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="group overflow-hidden rounded-2xl border border-[#E7EDF0] bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-200/60"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.location}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4">
                  <Status status={trip.status} />
                </div>

                <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#263D4E] backdrop-blur transition hover:bg-white">
                  <Icon name="more" />
                </button>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-5 pt-12">
                  <p className="text-sm font-medium text-white/80">{trip.location}</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{trip.name}</h3>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="mb-5 grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <Icon name="calendar" size={17} />
                    <div>
                      <p className="text-[11px] font-medium text-[#91A2AC]">Travel Dates</p>
                      <p className="mt-1 text-xs font-semibold text-[#405969]">{trip.dates}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Icon name="wallet" size={17} />
                    <div>
                      <p className="text-[11px] font-medium text-[#91A2AC]">Estimated Budget</p>
                      <p className="mt-1 text-xs font-semibold text-[#405969]">{trip.budget}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Icon name="calendar" size={17} />
                    <div>
                      <p className="text-[11px] font-medium text-[#91A2AC]">Duration</p>
                      <p className="mt-1 text-xs font-semibold text-[#405969]">{trip.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Icon name="users" size={17} />
                    <div>
                      <p className="text-[11px] font-medium text-[#91A2AC]">Travelers</p>
                      <p className="mt-1 text-xs font-semibold text-[#405969]">
                        {trip.travelers} {trip.travelers === 1 ? "Traveler" : "Travelers"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Travelers */}
                <div className="mb-5 flex items-center justify-between border-t border-[#EEF2F4] pt-4">
                  <div className="flex -space-x-2">
                    {trip.initials.map((initial, index) => (
                      <div
                        key={index}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#DCE7EC] text-xs font-bold text-[#405969]"
                      >
                        {initial}
                      </div>
                    ))}
                    <span className="ml-3 self-center text-xs text-[#91A2AC]">
                      {trip.travelers} {trip.travelers === 1 ? "traveler" : "travelers"}
                    </span>
                  </div>

                  <span className="text-xs font-medium text-[#91A2AC]">
                    {trip.status === "Completed" ? "Trip ended" : "Trip details"}
                  </span>
                </div>

                {/* Action */}
                <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE5E9] py-3 text-sm font-semibold text-[#405969] transition hover:border-[#263D4E] hover:bg-[#263D4E] hover:text-white">
                  View Trip
                  <Icon name="arrow" size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#EAF0F3] p-7 md:flex-row md:p-9"
        >
          <div>
            <p className="text-sm font-semibold text-[#718B9B]">Your next adventure starts here</p>
            <h3 className="mt-2 text-xl font-bold text-[#172936] md:text-2xl">
              Have a destination in mind?
            </h3>
            <p className="mt-2 text-sm text-[#718B9B]">
              Let TripWise AI help you turn your travel ideas into a plan.
            </p>
          </div>

          <button className="flex shrink-0 items-center gap-2 rounded-xl bg-[#263D4E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#172936]">
            <Icon name="plus" size={17} />
            Plan a New Trip
          </button>
        </motion.div>

      </main>
    </div>
  );
};

export default MyTrips;
