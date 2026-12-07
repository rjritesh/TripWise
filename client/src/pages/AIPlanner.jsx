
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Compass,
  Mountain,
  Waves,
  Building2,
  TreePine,
  Camera,
  Utensils,
  Heart,
  ArrowRight,
  Plus,
  Minus,
  Plane
} from "lucide-react";

const travelStyles = [
  { name: "Relaxation", icon: Waves, description: "Slow down and unwind" },
  { name: "Adventure", icon: Mountain, description: "Explore and experience" },
  { name: "City Explorer", icon: Building2, description: "Discover city life" },
  { name: "Nature", icon: TreePine, description: "Connect with nature" }
];

const interests = [
  "Food & Dining",
  "Photography",
  "Culture & History",
  "Shopping",
  "Nightlife",
  "Beaches",
  "Architecture",
  "Hidden Gems"
];

const AIPlanner = () => {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState("Moderate");
  const [style, setStyle] = useState("Adventure");
  const [pace, setPace] = useState("Balanced");
  const [selectedInterests, setSelectedInterests] = useState([
    "Food & Dining",
    "Photography"
  ]);

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-[#172936] p-7 text-white sm:p-10"
        >
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
              <Sparkles size={14} />
              AI POWERED TRAVEL PLANNING
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your next adventure,
              <br />
              planned intelligently.
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-white/70 sm:text-base">
              Tell us what your dream trip looks like. We'll help you turn
              your travel ideas into a personalized itinerary.
            </p>
          </div>

          <Plane className="absolute bottom-7 right-10 hidden rotate-[-15deg] text-white/10 sm:block" size={125} />
          <Sparkles className="absolute right-36 top-9 text-white/20" size={24} />
        </motion.div>

        {/* Form */}
        <div className="grid gap-6 lg:grid-cols-[1fr_310px]">

          <div className="space-y-6">

            {/* Destination */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#EDF2F4] p-2.5 text-[#263D4E]">
                  <MapPin size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Where do you want to go?</h2>
                  <p className="text-sm text-slate-500">Start with your dream destination</p>
                </div>
              </div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Destination
              </label>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Paris, France"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#263D4E] focus:ring-2 focus:ring-[#263D4E]/10"
              />
            </section>

            {/* Dates and Travelers */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#EDF2F4] p-2.5 text-[#263D4E]">
                  <CalendarDays size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">When are you travelling?</h2>
                  <p className="text-sm text-slate-500">Choose your travel dates and group size</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Start date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-[#263D4E]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">End date</label>
                  <input
                    type="date"
                    min={startDate || undefined}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-[#263D4E]"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <Users size={19} className="text-slate-500" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">Travellers</p>
                    <p className="text-xs text-slate-500">Including yourself</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold">{travelers}</span>
                  <button
                    type="button"
                    onClick={() => setTravelers((n) => n + 1)}
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            </section>

            {/* Budget */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#EDF2F4] p-2.5 text-[#263D4E]">
                  <Wallet size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">What's your budget?</h2>
                  <p className="text-sm text-slate-500">Choose a comfortable spending range</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["Budget", "Moderate", "Luxury"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBudget(item)}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      budget === item
                        ? "border-[#263D4E] bg-[#263D4E] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* Travel style */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#EDF2F4] p-2.5 text-[#263D4E]">
                  <Compass size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">What's your travel style?</h2>
                  <p className="text-sm text-slate-500">Pick the vibe that suits your trip</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {travelStyles.map(({ name, icon: Icon, description }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setStyle(name)}
                    className={`rounded-xl border p-4 text-left transition ${
                      style === name
                        ? "border-[#263D4E] bg-[#F0F4F6]"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <Icon size={21} className={style === name ? "text-[#263D4E]" : "text-slate-400"} />
                    <p className="mt-3 text-sm font-semibold text-slate-800">{name}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Interests */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#EDF2F4] p-2.5 text-[#263D4E]">
                  <Heart size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">What interests you?</h2>
                  <p className="text-sm text-slate-500">Select all the things you enjoy</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {interests.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`rounded-full border px-4 py-2.5 text-sm transition ${
                      selectedInterests.includes(item)
                        ? "border-[#263D4E] bg-[#263D4E] text-white"
                        : "border-slate-200 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* Pace */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="font-semibold text-slate-900">How do you like to explore?</h2>
              <p className="mb-5 mt-1 text-sm text-slate-500">Choose your preferred travel pace</p>

              <div className="grid grid-cols-3 gap-3">
                {["Relaxed", "Balanced", "Packed"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPace(item)}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      pace === item
                        ? "border-[#263D4E] bg-[#263D4E] text-white"
                        : "border-slate-200 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* Generate */}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#172936] px-6 py-4 font-semibold text-white shadow-md transition hover:bg-[#263D4E]"
            >
              <Sparkles size={19} />
              Generate My Itinerary
              <ArrowRight size={18} />
            </button>
            <p className="text-center text-xs text-slate-400">
              Your travel preferences will help shape your personalized itinerary.
            </p>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900">Your trip at a glance</h3>
              <p className="mt-1 text-xs text-slate-500">A quick overview of your preferences</p>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <MapPin size={17} className="text-slate-400" />
                  <span className="text-slate-600">{destination || "Destination not selected"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarDays size={17} className="text-slate-400" />
                  <span className="text-slate-600">
                    {startDate && endDate ? `${startDate} – ${endDate}` : "Travel dates not selected"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={17} className="text-slate-400" />
                  <span className="text-slate-600">{travelers} Travellers</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wallet size={17} className="text-slate-400" />
                  <span className="text-slate-600">{budget} budget</span>
                </div>
              </div>

              <div className="my-5 border-t border-slate-100" />

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Selected interests
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedInterests.length > 0 ? (
                  selectedInterests.map((item) => (
                    <span key={item} className="rounded-full bg-[#EDF2F4] px-2.5 py-1 text-xs text-[#263D4E]">
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">No interests selected</span>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#EAF0F3]">
              <img
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700"
                alt="Mountain travel destination"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#263D4E]">
                  <Sparkles size={16} />
                  <span className="text-xs font-semibold uppercase tracking-wide">Travel tip</span>
                </div>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                  A little flexibility in your itinerary leaves room for unexpected discoveries.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AIPlanner;
