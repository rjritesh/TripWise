
import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Clock3,
  Plane,
  Sparkles,
  Plus,
  Share2,
  MoreHorizontal,
  CheckCircle2,
  Map,
} from "lucide-react";
import { trips } from "../data/trips";

const TripDetails = () => {
  const { tripId } = useParams();

  const trip = trips.find((item) => item.id === Number(tripId));

  if (!trip) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center font-['Montserrat']">
        <MapPin size={40} className="mb-4 text-[#718B9B]" />
        <h2 className="text-2xl font-bold text-[#172936]">
          Trip not found
        </h2>
        <p className="mt-2 text-sm text-[#718B9B]">
          The trip you're looking for doesn't exist.
        </p>
        <Link
          to="/dashboard/my-trips"
          className="mt-6 rounded-xl bg-[#263D4E] px-5 py-3 text-sm font-semibold text-white"
        >
          Back to My Trips
        </Link>
      </div>
    );
  }

  const budgetPercentage = Math.min(
    (trip.spent / Number(trip.budget.replace(/[^0-9.]/g, ""))) * 100,
    100
  );

  return (
    <div className="min-h-screen bg-[#F6F8F9] px-4 py-6 font-['Montserrat'] text-[#263D4E] sm:px-6 lg:px-10 lg:py-8">
      <div className="mx-auto max-w-[1450px]">

        {/* Breadcrumb */}
        <Link
          to="/dashboard/my-trips"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#718B9B] transition hover:text-[#263D4E]"
        >
          <ArrowLeft size={17} />
          Back to My Trips
        </Link>

        {/* Trip Cover */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[300px] overflow-hidden rounded-3xl sm:h-[380px]"
        >
          <img
            src={trip.image}
            alt={trip.location}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#142936]/90 via-[#142936]/20 to-transparent" />

          <div className="absolute right-5 top-5 flex gap-2 sm:right-7 sm:top-7">
            <button
              aria-label="Share trip"
              className="rounded-xl border border-white/20 bg-white/15 p-3 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <Share2 size={18} />
            </button>
            <button
              aria-label="More options"
              className="rounded-xl border border-white/20 bg-white/15 p-3 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <span className="mb-4 inline-flex rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#263D4E]">
              {trip.status}
            </span>

            <p className="flex items-center gap-2 text-sm font-medium text-white/80">
              <MapPin size={16} />
              {trip.location}
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {trip.name}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
              {trip.description}
            </p>
          </div>
        </motion.section>

        {/* Quick Information */}
        <section className="my-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Travel Dates",
              value: trip.dates,
              icon: CalendarDays,
            },
            {
              label: "Duration",
              value: trip.duration,
              icon: Clock3,
            },
            {
              label: "Travelers",
              value: `${trip.travelers} ${trip.travelers === 1 ? "Traveler" : "Travelers"}`,
              icon: Users,
            },
            {
              label: "Total Budget",
              value: trip.budget,
              icon: Wallet,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-[#E8EEF1] bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                <Icon size={19} />
              </div>
              <p className="text-xs font-medium text-[#91A2AC]">{label}</p>
              <p className="mt-2 text-sm font-bold text-[#263D4E]">
                {value}
              </p>
            </div>
          ))}
        </section>

        {/* Main Content */}
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_330px]">

          {/* Itinerary */}
          <section className="rounded-2xl border border-[#E8EEF1] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#91A2AC]">
                  Your travel schedule
                </p>
                <h2 className="text-2xl font-bold text-[#172936]">
                  Trip Itinerary
                </h2>
                <p className="mt-1 text-sm text-[#91A2AC]">
                  Your journey, day by day.
                </p>
              </div>

              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#172936]">
                <Plus size={16} />
                Add Activity
              </button>
            </div>

            {trip.itinerary.length > 0 ? (
              <div className="space-y-6">
                {trip.itinerary.map((day, index) => (
                  <div key={day.day} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#263D4E] text-sm font-bold text-white">
                        {day.day}
                      </div>
                      {index !== trip.itinerary.length - 1 && (
                        <div className="mt-2 min-h-16 w-px flex-1 bg-[#DCE5E9]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pb-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-[#91A2AC]">
                            {day.date}
                          </p>
                          <h3 className="mt-1 text-base font-bold text-[#263D4E]">
                            {day.title}
                          </h3>
                        </div>
                        <button className="rounded-lg p-2 text-[#91A2AC] hover:bg-[#F3F6F7]">
                          <MoreHorizontal size={19} />
                        </button>
                      </div>

                      <div className="mt-4 space-y-3">
                        {day.activities.map((activity) => (
                          <div
                            key={activity}
                            className="flex items-start gap-3 rounded-xl bg-[#F7F9FA] p-3"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-[#718B9B]"
                            />
                            <span className="text-sm text-[#526F80]">
                              {activity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DCE5E9] bg-[#FAFBFC] px-5 py-12 text-center">
                <CalendarDays
                  size={32}
                  className="mx-auto mb-4 text-[#91A2AC]"
                />
                <h3 className="font-bold text-[#263D4E]">
                  Your itinerary is waiting
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#91A2AC]">
                  Start adding activities and places to make your travel plan.
                </p>
                <button className="mt-5 rounded-xl bg-[#263D4E] px-5 py-3 text-sm font-semibold text-white">
                  Create Itinerary
                </button>
              </div>
            )}

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE5E9] py-3 text-sm font-semibold text-[#526F80] transition hover:bg-[#F3F6F7]">
              View Full Itinerary
              <ArrowRight size={17} />
            </button>
          </section>

          {/* Right Sidebar */}
          <aside className="space-y-5">

            {/* Travelers */}
            <section className="rounded-2xl border border-[#E8EEF1] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#172936]">Travel Companions</h3>
                <button className="text-xs font-semibold text-[#718B9B]">
                  Manage
                </button>
              </div>

              <div className="mt-5 flex items-center">
                {trip.initials.map((initial, index) => (
                  <div
                    key={index}
                    className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-[#DCE7EC] text-xs font-bold text-[#263D4E] first:ml-0"
                  >
                    {initial}
                  </div>
                ))}
              </div>

              <p className="mt-3 text-sm text-[#718B9B]">
                {trip.travelers} people are part of this journey.
              </p>

              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE5E9] py-3 text-sm font-semibold text-[#526F80] hover:bg-[#F3F6F7]">
                <Plus size={16} />
                Invite Travelers
              </button>
            </section>

            {/* Budget */}
            <section className="rounded-2xl border border-[#E8EEF1] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#172936]">Budget Overview</h3>
                <Wallet size={19} className="text-[#718B9B]" />
              </div>

              <p className="mt-5 text-xs text-[#91A2AC]">
                Total estimated budget
              </p>
              <h2 className="mt-1 text-3xl font-bold text-[#172936]">
                {trip.budget}
              </h2>

              <div className="mt-5 flex items-center justify-between text-xs">
                <span className="text-[#91A2AC]">Spent so far</span>
                <span className="font-bold text-[#263D4E]">
                  ${trip.spent.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDF2F4]">
                <div
                  className="h-full rounded-full bg-[#718B9B]"
                  style={{ width: `${budgetPercentage}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-[#91A2AC]">
                {Math.round(budgetPercentage)}% of your budget used
              </p>

              <Link
                to="/dashboard/budget-expenses"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#DCE5E9] py-3 text-xs font-semibold text-[#526F80] transition hover:bg-[#F3F6F7]"
              >
                Manage Expenses
                <ArrowRight size={15} />
              </Link>
            </section>

            {/* AI Planner */}
            <section className="overflow-hidden rounded-2xl bg-[#172936] p-6 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Sparkles size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold">
                Need help planning?
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/65">
                Let TripWise AI help you discover activities and organize your journey.
              </p>
              <Link
                to="/dashboard/ai-planner"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#EAF0F3]"
              >
                Open AI Planner
                <ArrowRight size={15} />
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;
