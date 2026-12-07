
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  MapPin,
  Heart,
  ArrowUpRight,
  SlidersHorizontal,
  Compass,
  Trash2,
  Globe2,
  Sparkles,
  X,
} from "lucide-react";

const initialPlaces = [
  {
    id: 1,
    name: "Santorini",
    country: "Greece",
    category: "Beach",
    description: "Whitewashed villages, blue domes and breathtaking sunsets.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
  },
  {
    id: 2,
    name: "Kyoto",
    country: "Japan",
    category: "Culture",
    description: "Ancient temples, peaceful gardens and traditional streets.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
  },
  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    category: "Nature",
    description: "Tropical landscapes, beautiful beaches and island escapes.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
  },
  {
    id: 4,
    name: "Paris",
    country: "France",
    category: "City",
    description: "Romantic streets, iconic landmarks and charming cafes.",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900",
  },
  {
    id: 5,
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Adventure",
    description: "Snow-covered peaks, scenic trains and alpine villages.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
  },
  {
    id: 6,
    name: "New York",
    country: "United States",
    category: "City",
    description: "A vibrant city filled with culture, food and iconic sights.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900",
  },
];

const categories = ["All Places", "Beach", "City", "Nature", "Culture", "Adventure"];

const SavedPlaces = () => {
  const [places, setPlaces] = useState(initialPlaces);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Places");

  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All Places" ||
      place.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const removePlace = (id) => {
    setPlaces((prev) => prev.filter((place) => place.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#91A0A8]">
              <Heart size={14} />
              Your personal collection
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
              Saved Places
            </h1>

            <p className="mt-2 text-sm text-[#87969E]">
              All the places you've fallen in love with, in one place.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#E8EDF0] bg-white px-5 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#263D4E]">
              <Heart size={19} />
            </div>
            <div>
              <p className="text-xl font-bold text-[#172936]">{places.length}</p>
              <p className="text-[10px] text-[#91A0A8]">Saved destinations</p>
            </div>
          </div>
        </motion.div>

        {/* DISCOVER BANNER */}
        <section className="relative mb-8 overflow-hidden rounded-2xl bg-[#172936] p-6 sm:p-8">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#718B9B]/20 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#B9CED8]">
                <Sparkles size={15} />
                YOUR NEXT ADVENTURE STARTS HERE
              </div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Dream destinations. One collection.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
                Keep your favourite destinations close and turn your travel
                inspiration into your next journey.
              </p>
            </div>

            <button className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#EAF0F2]">
              <Compass size={16} />
              Explore destinations
              <ArrowUpRight size={15} />
            </button>
          </div>
        </section>

        {/* SEARCH */}
        <section className="mb-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A0A8]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved destinations..."
                className="h-12 w-full rounded-xl border border-[#E8EDF0] bg-white pl-11 pr-4 text-sm text-[#263D4E] outline-none transition focus:border-[#718B9B]"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#91A0A8]"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal size={16} className="mr-1 text-[#91A0A8]" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#263D4E] text-white"
                      : "border border-[#E8EDF0] bg-white text-[#71818B] hover:border-[#718B9B]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTS HEADER */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#172936]">
              Your collection
            </h2>
            <p className="mt-1 text-xs text-[#91A0A8]">
              {filteredPlaces.length} destinations found
            </p>
          </div>
        </div>

        {/* DESTINATION GRID */}
        {filteredPlaces.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredPlaces.map((place) => (
                <motion.article
                  layout
                  key={place.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group overflow-hidden rounded-2xl border border-[#E8EDF0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-[220px] overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#142936]/45 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#263D4E] backdrop-blur-md">
                      {place.category}
                    </span>

                    <button
                      onClick={() => removePlace(place.id)}
                      aria-label={`Remove ${place.name} from saved places`}
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#C47777] shadow-sm transition hover:bg-white hover:text-red-600"
                    >
                      <Heart size={17} fill="currentColor" />
                    </button>

                    <div className="absolute bottom-4 left-5 text-white">
                      <h3 className="text-2xl font-bold">{place.name}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-white/85">
                        <MapPin size={13} />
                        {place.country}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="min-h-[42px] text-xs leading-6 text-[#87969E]">
                      {place.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EDF0F2] pt-4">
                      <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#91A0A8]">
                        <Globe2 size={14} />
                        Saved destination
                      </span>

                      <button className="flex items-center gap-2 text-xs font-bold text-[#263D4E] transition hover:text-[#718B9B]">
                        View details
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* EMPTY STATE */
          <div className="rounded-2xl border border-dashed border-[#DCE4E8] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFF4F6] text-[#718B9B]">
              <Heart size={28} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#172936]">
              {places.length === 0
                ? "Your collection is waiting"
                : "No destinations found"}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#91A0A8]">
              {places.length === 0
                ? "Explore the world and save the places you'd love to visit."
                : "Try another search or category to find your saved destinations."}
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Places");
              }}
              className="mt-6 rounded-xl bg-[#263D4E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#172936]"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* FOOTER NOTE */}
        <div className="mt-10 flex items-center justify-center gap-2 border-t border-[#E6ECEF] py-6 text-center text-xs text-[#9AA7AE]">
          <Heart size={13} />
          Your travel inspiration, all in one place.
        </div>
      </div>
    </div>
  );
};

export default SavedPlaces;
