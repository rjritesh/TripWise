
import React, { useState } from "react";
import Login from "../components/Login";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

const destinations = [
  {
    name: "New York",
    country: "USA",
    label: "Popular this week",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=700",
  },
  {
    name: "Kyiv",
    country: "Ukraine",
    label: "Top pick",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700",
  },
  {
    name: "Santorini",
    country: "Greece",
    label: "Top pick",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=700",
  },
];

const explorePlaces = [
  {
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    description: "Tropical escapes & island life",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    description: "Mountains & breathtaking views",
  },
  {
    name: "Kyoto",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    description: "Culture, history & traditions",
  },
];

const features = [
  {
    number: "01",
    icon: "✦",
    title: "AI-Powered Planning",
    description:
      "Create personalized travel itineraries based on your interests, budget and travel style.",
  },
  {
    number: "02",
    icon: "⌖",
    title: "Smart Destinations",
    description:
      "Discover places worth visiting with recommendations tailored to your preferences.",
  },
  {
    number: "03",
    icon: "▤",
    title: "Organized Itineraries",
    description:
      "Keep your activities, destinations and travel details together in one organized space.",
  },
  {
    number: "04",
    icon: "♧",
    title: "Travel Together",
    description:
      "Plan trips with friends, share ideas and collaborate on your next adventure.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your destination",
    description:
      "Tell us where you want to go, when you are travelling and what kind of experience you want.",
  },
  {
    number: "02",
    title: "Let AI plan your trip",
    description:
      "Get a personalized itinerary with places to visit, activities and recommendations.",
  },
  {
    number: "03",
    title: "Customize & explore",
    description:
      "Make changes, organize your schedule and invite friends to plan together.",
  },
];

// Reusable animation settings
const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Landing = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const openAuthModel = () => {
    setIsAuthOpen(true);
    setIsSignUp(false);
  };

  // Respect user's reduced-motion preference
  const fadeUp = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : reveal;

  const containerAnimation = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : stagger;

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white text-[#252525]">

      {/* HERO SECTION */}
      <div
        className="relative w-full overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255, 255, 255, 0.88),
              rgba(255, 255, 255, 0.30)
            ),
            url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2000')
          `,
        }}
      >
        <div className="absolute inset-0 backdrop-blur-[1px]" />

        <div className="relative z-10">

          {/* NAVBAR */}
          <motion.nav
            initial={shouldReduceMotion ? false : { opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-7 sm:px-10 lg:px-14"
          >
            <a
              href="#"
              className="text-2xl font-black italic tracking-tight text-[#172936]"
            >
              TripWise
            </a>

            <div className="hidden items-center gap-10 text-sm font-medium text-[#172936] md:flex">
              {[
                ["Home", "#"],
                ["Tools", "#features"],
                ["About Us", "#about"],
                ["How it works", "#how-it-works"],
              ].map(([label, href]) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -2, opacity: 0.65 }}
                  transition={{ duration: 0.2 }}
                >
                  {label}
                </motion.a>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-2xl bg-[#263d4e] px-6 py-3 text-sm font-semibold text-white shadow-lg"
              onClick={openAuthModel}
            >
              Sign In
            </motion.button>
          </motion.nav>

          {/* HERO */}
          <section className="mx-auto flex max-w-[1050px] flex-col items-center px-5 pb-16 pt-12 text-center sm:pt-16">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerAnimation}
            >
              <motion.h1
                variants={fadeUp}
                className="text-4xl font-extrabold leading-tight tracking-tight text-[#101c25] sm:text-5xl md:text-6xl lg:text-[66px]"
              >
                Plan your Travel with AI
                <motion.span
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { rotate: [0, 15, -10, 0] }
                  }
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="ml-2 inline-block text-[#263d4e]"
                >
                  ✦
                </motion.span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mx-auto mt-5 max-w-[650px] text-base font-medium leading-relaxed text-[#142936] sm:text-xl"
              >
                Experience a smarter way to explore the world with AI-powered
                planning built around your interests.
              </motion.p>
            </motion.div>

            {/* SEARCH */}
            <motion.form
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.35 }}
              whileHover={
                shouldReduceMotion ? {} : { y: -3 }
              }
              className="mt-20 flex w-full max-w-[800px] items-center gap-3 rounded-[24px] border border-white/70 bg-white/95 p-2 shadow-[0_15px_45px_rgba(15,35,50,0.20)] backdrop-blur-xl sm:mt-24"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("discover")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <span className="pl-3 text-3xl font-light text-gray-700">+</span>

              <input
                type="text"
                placeholder="Where do you want to go?"
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-500 sm:text-base"
              />

              <button
                type="button"
                aria-label="Voice search"
                className="hidden px-2 text-xl text-gray-700 sm:block"
              >
                ♩
              </button>

              <motion.button
                type="submit"
                aria-label="Search destinations"
                whileHover={{ scale: 1.08, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#263d4e] text-2xl text-white shadow-md"
              >
                ↑
              </motion.button>
            </motion.form>

            {/* POPULAR DESTINATIONS */}
            <div id="discover" className="mt-7 w-full max-w-[800px] text-left">
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="mb-6 text-xl font-bold text-white drop-shadow-md"
              >
                Popular Destinations
              </motion.h2>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={containerAnimation}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {destinations.map((place) => (
                  <motion.article
                    key={place.name}
                    variants={fadeUp}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : { y: -9, scale: 1.015 }
                    }
                    transition={{ duration: 0.3 }}
                    className="group rounded-[23px] border border-white/70 bg-white p-3 shadow-[0_12px_35px_rgba(15,35,50,0.20)]"
                  >
                    <div className="relative overflow-hidden rounded-[17px]">
                      <motion.img
                        src={place.image}
                        alt={place.name}
                        className="h-[175px] w-full object-cover"
                        whileHover={
                          shouldReduceMotion ? {} : { scale: 1.07 }
                        }
                        transition={{ duration: 0.6 }}
                      />

                      <button
                        aria-label={`Save ${place.name}`}
                        className="absolute right-3 top-3 rounded-full bg-black/10 p-2 text-xl text-white backdrop-blur-sm"
                      >
                        ♧
                      </button>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#111827]">
                      {place.name}
                      <span className="ml-1 font-medium">
                        , {place.country}
                      </span>
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      {place.label} ✧
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={openAuthModel}
                      className="mt-3 w-full rounded-xl border border-[#172d3d] bg-[#30475a] py-2 text-sm font-medium text-white transition hover:bg-[#172d3d]"
                    >
                      Plan a trip
                    </motion.button>
                  </motion.article>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.7 }}
              className="mt-12 flex items-center gap-2 text-xs font-medium tracking-wide text-white"
            >
              <span className="h-2 w-2 rounded-full bg-white" />
              YOUR NEXT ADVENTURE STARTS HERE
            </motion.div>
          </section>
        </div>
      </div>

      {/* WHY TRIPWISE */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerAnimation}
        className="px-5 py-24 sm:px-10 lg:px-14"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 md:grid-cols-2">

          <motion.div variants={fadeUp}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]">
              A smarter way to travel
            </p>

            <h2 className="max-w-[550px] text-3xl font-bold leading-tight tracking-tight text-[#172936] sm:text-4xl lg:text-5xl">
              Less time planning.
              <span className="block text-[#718b9b]">More time exploring.</span>
            </h2>

            <p className="mt-6 max-w-[500px] text-base leading-8 text-gray-500">
              Planning a trip should feel exciting, not overwhelming. TripWise
              brings your travel ideas, personalized recommendations and
              itineraries together in one place.
            </p>

            <a
              href="#features"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#263d4e] transition-all hover:gap-5"
            >
              Discover what you can do
              <span className="text-xl">→</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative"
            whileHover={shouldReduceMotion ? {} : { y: -5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1100"
              alt="Beautiful mountain lake travel destination"
              className="h-[400px] w-full rounded-[30px] object-cover shadow-xl sm:h-[480px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="absolute -bottom-6 left-5 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:left-10"
            >
              <p className="text-sm font-semibold text-[#172936]">
                Your journey, your way.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Thoughtfully planned with AI.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* EXPLORE DESTINATIONS */}
      <section className="bg-[#f5f7f8] px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1200px]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerAnimation}
            className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
          >
            <motion.div variants={fadeUp}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]">
                Find your next escape
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
                Explore the world
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Discover destinations that make every journey memorable.
              </p>
            </motion.div>

            <motion.a
              variants={fadeUp}
              href="#discover"
              whileHover={{ x: 5 }}
              className="text-sm font-bold text-[#263d4e]"
            >
              Explore destinations →
            </motion.a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={containerAnimation}
            className="grid gap-7 md:grid-cols-3"
          >
            {explorePlaces.map((place) => (
              <motion.article
                key={place.name}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : { y: -8 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[25px]">
                  <motion.img
                    src={place.image}
                    alt={place.name}
                    className="h-[330px] w-full object-cover"
                    whileHover={
                      shouldReduceMotion ? {} : { scale: 1.07 }
                    }
                    transition={{ duration: 0.7 }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs font-medium uppercase tracking-widest text-white/80">
                      {place.country}
                    </p>
                    <h3 className="mt-2 text-3xl font-bold">{place.name}</h3>
                    <p className="mt-2 text-sm text-white/80">
                      {place.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1200px]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerAnimation}
            className="mx-auto mb-16 max-w-[650px] text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]"
            >
              Everything in one place
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl"
            >
              Travel planning, reimagined.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-sm leading-7 text-gray-500 sm:text-base"
            >
              From the first idea to the final itinerary, everything you need
              to plan a better trip is right here.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={containerAnimation}
            className="grid gap-x-12 gap-y-14 sm:grid-cols-2"
          >
            {features.map((feature) => (
              <motion.article
                key={feature.number}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : { x: 5 }}
                className="group border-b border-gray-200 pb-9 transition duration-300 hover:border-[#718b9b]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <motion.div
                    whileHover={
                      shouldReduceMotion ? {} : { rotate: 8, scale: 1.1 }
                    }
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf2f5] text-2xl text-[#263d4e] transition group-hover:bg-[#263d4e] group-hover:text-white"
                  >
                    {feature.icon}
                  </motion.div>

                  <span className="text-sm font-semibold text-gray-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#172936]">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-[470px] text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-[#172d3d] px-5 py-24 text-white sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1200px]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerAnimation}
            className="mx-auto mb-16 max-w-[650px] text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#a9bdc9]"
            >
              Simple by design
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Your next trip in three steps.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-sm leading-7 text-[#c0ccd3]"
            >
              A simpler way to turn your travel ideas into a real plan.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={containerAnimation}
            className="grid gap-12 md:grid-cols-3"
          >
            {steps.map((step) => (
              <motion.article
                key={step.number}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="relative"
              >
                <p className="text-5xl font-light tracking-tight text-[#718b9b]">
                  {step.number}
                </p>

                <div className="my-7 h-px w-full bg-white/20" />

                <h3 className="text-xl font-bold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#c0ccd3]">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRAVEL INSPIRATION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerAnimation}
        className="px-5 py-24 sm:px-10 lg:px-14"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2">

          <motion.div
            variants={fadeUp}
            className="overflow-hidden rounded-[30px]"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1100"
              alt="Mountain landscape"
              className="h-[400px] w-full object-cover sm:h-[460px]"
              whileHover={
                shouldReduceMotion ? {} : { scale: 1.05 }
              }
              transition={{ duration: 0.7 }}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="md:pl-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]">
              Make it personal
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172936] sm:text-4xl">
              Every traveller is different.
              <span className="block text-[#718b9b]">
                Your itinerary should be too.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-500">
              Whether you love quiet mountain escapes, vibrant city life or
              spontaneous adventures, TripWise helps shape a journey around
              the things you enjoy.
            </p>

            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={openAuthModel}
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#263d4e] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#172936]"
            >
              Start planning
              <span>→</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* FINAL CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="px-5 pb-24 sm:px-10 lg:px-14"
      >
        <div
          className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-cover bg-center px-7 py-20 text-center sm:px-16"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,45,61,0.85), rgba(23,45,61,0.90)),
              url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600')
            `,
          }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerAnimation}
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 text-xs font-bold uppercase tracking-[3px] text-[#c0d0da]"
            >
              Your adventure awaits
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mx-auto max-w-[700px] text-3xl font-bold leading-tight text-white sm:text-5xl"
            >
              The world is waiting.
              <span className="block text-[#b7cbd7]">
                Let's plan your next journey.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-[550px] text-sm leading-7 text-white/75 sm:text-base"
            >
              Turn your travel inspiration into a personalized itinerary
              with TripWise.
            </motion.p>

            <motion.button
              variants={fadeUp}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={openAuthModel}
              className="mt-9 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-[#172d3d] shadow-lg transition hover:bg-[#eaf0f3]"
            >
              Get Started →
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-[#f5f7f8] px-5 pb-8 pt-16 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-12 border-b border-gray-200 pb-14 sm:grid-cols-2 lg:grid-cols-4">

            <div className="lg:col-span-2">
              <a
                href="#"
                className="text-3xl font-black italic tracking-tight text-[#172936]"
              >
                TripWise
              </a>

              <p className="mt-5 max-w-[350px] text-sm leading-7 text-gray-500">
                A smarter way to discover the world, plan meaningful journeys
                and make every travel experience count.
              </p>

              <div className="mt-7 flex gap-3">
                {["ig", "X", "in"].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    aria-label={social}
                    whileHover={{ y: -4, scale: 1.1 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-[#263d4e] transition hover:bg-[#263d4e] hover:text-white"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold text-[#172936]">Explore</h3>

              <ul className="space-y-4 text-sm text-gray-500">
                {[
                  ["Destinations", "#discover"],
                  ["Features", "#features"],
                  ["How it works", "#how-it-works"],
                  ["About us", "#about"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-[#172936]">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold text-[#172936]">Account</h3>

              <ul className="space-y-4 text-sm text-gray-500">
                {["Sign in", "Create account", "My trips", "Contact"].map(
                  (label) => (
                    <li key={label}>
                      <button
                        onClick={openAuthModel}
                        className="transition hover:text-[#172936]"
                      >
                        {label}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-gray-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} TripWise. All rights reserved.</p>

            <div className="flex gap-6">
              <a href="#" className="hover:text-[#172936]">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#172936]">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* AUTH MODAL */}
      <AnimatePresence mode="wait">
        {isAuthOpen && (
          <Login
            setIsAuthOpen={setIsAuthOpen}
            isSignUp={isSignUp}
            setIsSignUp={setIsSignUp}
          />
        )}
      </AnimatePresence>

    </main>
  );
};

export default Landing;
