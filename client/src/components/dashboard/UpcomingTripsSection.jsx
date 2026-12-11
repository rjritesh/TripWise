import { motion } from "motion/react";
import DashboardIcon from "./DashboardIcon";

const UpcomingTripsSection = ({
  trips,
  reveal,
  cardHover,
  shouldReduceMotion,
  navigate,
}) => (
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
        View all <DashboardIcon name="arrow" size={15} />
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
                  <DashboardIcon name="map" size={14} />
                  {trip.location}
                </p>
              </div>

              <button className="rounded-lg p-2 text-[#91A0A8] transition hover:bg-[#F2F5F6]">
                <span className="text-xl leading-none">···</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDF0F2] pt-5">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#87969E]">
                <DashboardIcon name="clock" size={15} />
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
);

export default UpcomingTripsSection;
