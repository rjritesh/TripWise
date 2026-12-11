
import { motion } from "motion/react";
import { useState } from "react";
import DashboardIcon from "./DashboardIcon";
import CreateTripModal from "./CreateTripModal";

const DashboardWelcome = ({ reveal, shouldReduceMotion }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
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
          onClick={() => setIsModalOpen(true)}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-6 text-xs font-bold text-white shadow-lg shadow-[#263D4E]/15 transition hover:bg-[#172936]"
        >
          <DashboardIcon name="plus" size={17} />
          Create New Trip
        </motion.button>
      </motion.section>

      <CreateTripModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        shouldReduceMotion={shouldReduceMotion}
      />
    </>
  );
};

export default DashboardWelcome;
