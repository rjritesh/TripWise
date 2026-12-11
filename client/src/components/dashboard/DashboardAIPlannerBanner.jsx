import { motion } from "motion/react";
import DashboardIcon from "./DashboardIcon";

const DashboardAIPlannerBanner = ({
  reveal,
  shouldReduceMotion,
  setActiveNav,
}) => (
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
          <DashboardIcon name="sparkles" size={14} />
          YOUR PERSONAL AI TRAVEL ASSISTANT
        </div>

        <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          Dream it. Plan it.
          <br />
          Let AI handle the details.
        </h2>

        <p className="mt-3 max-w-md text-xs leading-6 text-[#B7C6CD] sm:text-sm">
          Get personalized itineraries, discover new destinations, and turn
          your travel ideas into unforgettable adventures.
        </p>

        <motion.button
          whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
          onClick={() => setActiveNav("AI Planner")}
          className="mt-6 flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#EAF0F2]"
        >
          Start planning with AI
          <DashboardIcon name="arrow" size={16} />
        </motion.button>
      </div>

      <motion.div
        animate={
          shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [0, 2, 0] }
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
);

export default DashboardAIPlannerBanner;
