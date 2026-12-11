import { motion } from "motion/react";
import DashboardIcon from "./DashboardIcon";

const DashboardDestinations = ({
  destinations,
  cardHover,
  shouldReduceMotion,
  setActiveNav,
}) => (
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
        Explore all <DashboardIcon name="arrow" size={15} />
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
            <DashboardIcon name="arrow" size={16} />
          </button>
        </motion.article>
      ))}
    </div>
  </section>
);

export default DashboardDestinations;
