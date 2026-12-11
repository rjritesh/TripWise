import { motion } from "motion/react";
import DashboardIcon from "./DashboardIcon";

const DashboardBudgetCollaboration = ({ reveal, setActiveNav }) => (
  <section className="mb-10 grid gap-5 xl:grid-cols-2">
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
          <DashboardIcon name="wallet" size={20} />
        </div>
      </div>

      <div className="mt-7">
        <p className="text-xs text-[#91A0A8]">Total planned budget</p>

        <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#172936]">
          ₹85,000
        </h3>

        <div className="mt-5 flex justify-between text-[11px]">
          <span className="font-semibold text-[#718B9B]">₹32,000 spent</span>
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
            <DashboardIcon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </motion.article>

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
          <DashboardIcon name="users" size={20} />
        </div>
      </div>

      <div className="mt-7 rounded-xl bg-[#F6F8F9] p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-[#172936]">Bali Adventure</p>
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
            <DashboardIcon name="plus" size={16} />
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
          <DashboardIcon name="arrow" size={14} />
        </button>
      </div>
    </motion.article>
  </section>
);

export default DashboardBudgetCollaboration;
