import { motion } from "motion/react";
import DashboardIcon from "./DashboardIcon";

const DashboardStats = ({ stats, reveal, cardHover }) => (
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
            <DashboardIcon name={stat.icon} size={19} />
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
);

export default DashboardStats;
