
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Search,
  MapPin,
  ArrowUpRight,
  Heart,
  Sparkles,
  Compass,
  Mountain,
  Waves,
  Building2,
  Trees,
  ArrowRight,
} from "lucide-react";

const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    category: "Beach",
    description: "Whitewashed villages and breathtaking sunsets.",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
    price: "From $850",
  },
  {
    name: "Kyoto",
    country: "Japan",
    category: "Culture",
    description: "Ancient temples and beautiful Japanese gardens.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    price: "From $1,200",
  },
  {
    name: "Bali",
    country: "Indonesia",
    category: "Nature",
    description: "Tropical escapes, waterfalls and island life.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    price: "From $650",
  },
  {
    name: "New York",
    country: "United States",
    category: "City",
    description: "Iconic skylines and endless city experiences.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900",
    price: "From $1,100",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Adventure",
    description: "Mountain landscapes and unforgettable views.",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    price: "From $1,400",
  },
  {
    name: "Amalfi Coast",
    country: "Italy",
    category: "Beach",
    description: "Coastal villages and Mediterranean charm.",
    image:
      "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=900",
    price: "From $950",
  },
];

const travelStyles = [
  { name: "Beach Escapes", icon: Waves, count: "120+ places" },
  { name: "Mountain Adventures", icon: Mountain, count: "85+ places" },
  { name: "City Exploration", icon: Building2, count: "150+ places" },
  { name: "Nature & Wildlife", icon: Trees, count: "90+ places" },
];

const Explore = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] font-['Montserrat'] text-[#263D4E]">
      <main className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

        {/* HEADER */}
        <motion.section
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
              Discover the world
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
              Explore destinations
            </h1>

            <p className="mt-2 text-sm text-[#87969E]">
              Find inspiration for your next unforgettable journey.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#E5ECEF] bg-white px-4 py-3 text-sm text-[#718B9B]">
            <Compass size={17} />
            <span>Explore the world</span>
          </div>
        </motion.section>

        {/* SEARCH */}
        <section className="mb-9">
          <div className="flex flex-col gap-3 rounded-2xl border border-[#E6ECEF] bg-white p-3 shadow-sm sm:flex-row sm:items-center">
            <Search size={20} className="ml-2 hidden text-[#91A0A8] sm:block" />

            <input
              type="text"
              placeholder="Search destinations, countries or cities..."
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-[#A0ADB5]"
            />

            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#172936]">
              <Search size={16} />
              Discover
            </button>
          </div>
        </section>

        {/* FEATURED DESTINATION */}
        <motion.section
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="relative mb-12 min-h-[340px] overflow-hidden rounded-[25px] sm:min-h-[390px]"
        >
          <img
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1800"
            alt="Cinque Terre, Italy"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#142936]/85 via-[#142936]/40 to-transparent" />

          <div className="relative flex min-h-[340px] max-w-2xl flex-col items-start justify-center px-7 py-10 text-white sm:min-h-[390px] sm:px-12">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles size={14} />
              Featured destination
            </span>

            <p className="text-xs font-semibold uppercase tracking-[2px] text-white/75">
              Italy · Mediterranean
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Discover Italy
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
              From charming coastal villages to historic cities,
              discover the beauty and magic of Italy.
            </p>

            <button className="mt-7 flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#263D4E] transition hover:-translate-y-1 hover:bg-[#EDF2F4]">
              Explore destination
              <ArrowUpRight size={17} />
            </button>
          </div>
        </motion.section>

        {/* POPULAR DESTINATIONS */}
        <section className="mb-12">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
                Handpicked for you
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#172936]">
                Popular destinations
              </h2>
              <p className="mt-2 text-sm text-[#87969E]">
                Explore places travelers love.
              </p>
            </div>

            <button className="hidden items-center gap-2 text-xs font-bold text-[#718B9B] transition hover:text-[#263D4E] sm:flex">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {destinations.map((place, index) => (
              <motion.article
                key={place.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={reveal}
                transition={{ delay: index * 0.07 }}
                whileHover={shouldReduceMotion ? {} : { y: -5 }}
                className="group overflow-hidden rounded-2xl border border-[#E6ECEF] bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="relative h-[215px] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#405969] backdrop-blur-md">
                    {place.category}
                  </div>

                  <button
                    aria-label={`Save ${place.name}`}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#526F80] transition hover:bg-white hover:text-rose-500"
                  >
                    <Heart size={17} />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142936]/70 to-transparent p-5 pt-12">
                    <h3 className="text-xl font-bold text-white">
                      {place.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                      <MapPin size={13} />
                      {place.country}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="min-h-10 text-xs leading-5 text-[#87969E]">
                    {place.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EDF1F3] pt-4">
                    <span className="text-xs font-bold text-[#405969]">
                      {place.price}
                    </span>

                    <button className="flex items-center gap-2 text-xs font-bold text-[#718B9B] transition hover:text-[#263D4E]">
                      Explore <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* BROWSE BY TRAVEL STYLE */}
        <section className="mb-12">
          <div className="mb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
              Find your kind of adventure
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-[#172936]">
              Explore by travel style
            </h2>

            <p className="mt-2 text-sm text-[#87969E]">
              What kind of experience are you looking for?
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {travelStyles.map((style, index) => {
              const StyleIcon = style.icon;

              return (
                <motion.button
                  key={style.name}
                  whileHover={shouldReduceMotion ? {} : { y: -4 }}
                  className="flex items-center gap-4 rounded-2xl border border-[#E6ECEF] bg-white p-5 text-left transition hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#526F80]">
                    <StyleIcon size={23} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#263D4E]">
                      {style.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#91A0A8]">
                      {style.count}
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="shrink-0 text-[#91A0A8]" />
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* AI DISCOVERY BANNER */}
        <section className="relative mb-10 overflow-hidden rounded-3xl bg-[#172936] px-7 py-9 text-white sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 right-40 h-72 w-72 rounded-full bg-[#718B9B]/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-[#D5E1E6]">
                <Sparkles size={14} />
                AI-POWERED DISCOVERY
              </span>

              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                Not sure where to go next?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#B7C6CD]">
                Tell TripWise what you love. Discover destinations
                and travel experiences tailored to your interests.
              </p>

              <button className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#EAF0F2]">
                Discover with AI
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="hidden h-32 w-32 items-center justify-center rounded-[30px] border border-white/15 bg-white/[0.07] text-[#D5E1E6] md:flex">
              <Sparkles size={65} strokeWidth={1} />
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#E6ECEF] py-6 text-center text-xs text-[#9AA7AE]">
          Discover more. Travel better. Experience the world with TripWise.
        </footer>
      </main>
    </div>
  );
};

export default Explore;
