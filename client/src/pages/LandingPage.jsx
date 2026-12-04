import React from "react";
import { useState } from "react";
import Login from "../components/Login";
import { AnimatePresence } from "motion/react";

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

const Landing = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false); // ' login' or 'signup'

  const openAuthModel = () => {
    setIsAuthOpen(true);
    setIsSignUp(false);
  };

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
          <nav className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-7 sm:px-10 lg:px-14">
            <a
              href="#"
              className="text-2xl font-black italic tracking-tight text-[#172936]"
            >
              TripWise
            </a>

            <div className="hidden items-center gap-10 text-sm font-medium text-[#172936] md:flex">
              <a href="#" className="transition hover:opacity-60">
                Home
              </a>
              <a href="#features" className="transition hover:opacity-60">
                Tools
              </a>
              <a href="#about" className="transition hover:opacity-60">
                About Us
              </a>
              <a href="#how-it-works" className="transition hover:opacity-60">
                How it works
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="rounded-2xl bg-[#263d4e] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#172936] cursor-pointer"
                onClick={openAuthModel}
              >
                Sign In
              </button>
            </div>
          </nav>

          {/* HERO */}
          <section className="mx-auto flex max-w-[1050px] flex-col items-center px-5 pb-16 pt-12 text-center sm:pt-16">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#101c25] sm:text-5xl md:text-6xl lg:text-[66px]">
              Plan your Travel with AI
              <span className="ml-2 inline-block text-[#263d4e]">✦</span>
            </h1>

            <p className="mt-5 max-w-[650px] text-base font-medium leading-relaxed text-[#142936] sm:text-xl">
              Experience a smarter way to explore the world with AI-powered
              planning built around your interests.
            </p>

            {/* SEARCH */}
            <form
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

              <button
                type="submit"
                aria-label="Search destinations"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#263d4e] text-2xl text-white shadow-md transition hover:bg-[#142936]"
              >
                ↑
              </button>
            </form>

            {/* POPULAR DESTINATIONS */}
            <div id="discover" className="mt-7 w-full max-w-[800px] text-left">
              <h2 className="mb-6 text-xl font-bold text-white drop-shadow-md">
                Popular Destinations
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {destinations.map((place) => (
                  <article
                    key={place.name}
                    className="group rounded-[23px] border border-white/70 bg-white p-3 shadow-[0_12px_35px_rgba(15,35,50,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="relative overflow-hidden rounded-[17px]">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="h-[175px] w-full object-cover transition duration-500 group-hover:scale-105"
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

                    <button className="mt-3 w-full rounded-xl border border-[#172d3d] bg-[#30475a] py-2 text-sm font-medium text-white transition hover:bg-[#172d3d]">
                      Plan a trip
                    </button>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-12 flex items-center gap-2 text-xs font-medium tracking-wide text-[#ffffff]">
              <span className="h-2 w-2 rounded-full bg-[#ffffff]" />
              YOUR NEXT ADVENTURE STARTS HERE
            </div>
          </section>
        </div>
      </div>

      {/* WHY TRIPWISE */}
      <section id="about" className="px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 md:grid-cols-2">
          <div>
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
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#263d4e] transition hover:gap-5"
            >
              Discover what you can do
              <span className="text-xl">→</span>
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1100"
              alt="Beautiful mountain lake travel destination"
              className="h-[400px] w-full rounded-[30px] object-cover shadow-xl sm:h-[480px]"
            />

            <div className="absolute -bottom-6 left-5 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:left-10">
              <p className="text-sm font-semibold text-[#172936]">
                Your journey, your way.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Thoughtfully planned with AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE DESTINATIONS */}
      <section className="bg-[#f5f7f8] px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]">
                Find your next escape
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
                Explore the world
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Discover destinations that make every journey memorable.
              </p>
            </div>

            <a
              href="#discover"
              className="text-sm font-bold text-[#263d4e] transition hover:opacity-60"
            >
              Explore destinations →
            </a>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {explorePlaces.map((place) => (
              <article key={place.name} className="group">
                <div className="relative overflow-hidden rounded-[25px]">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="h-[330px] w-full object-cover transition duration-700 group-hover:scale-105"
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-16 max-w-[650px] text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#647c8b]">
              Everything in one place
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
              Travel planning, reimagined.
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              From the first idea to the final itinerary, everything you need to
              plan a better trip is right here.
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group border-b border-gray-200 pb-9 transition duration-300 hover:border-[#718b9b]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf2f5] text-2xl text-[#263d4e] transition group-hover:bg-[#263d4e] group-hover:text-white">
                    {feature.icon}
                  </div>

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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-[#172d3d] px-5 py-24 text-white sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-16 max-w-[650px] text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#a9bdc9]">
              Simple by design
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your next trip in three steps.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#c0ccd3]">
              A simpler way to turn your travel ideas into a real plan.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="relative">
                <p className="text-5xl font-light tracking-tight text-[#718b9b]">
                  {step.number}
                </p>

                <div className="my-7 h-px w-full bg-white/20" />

                <h3 className="text-xl font-bold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#c0ccd3]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL INSPIRATION */}
      <section className="px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-[30px]">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1100"
              alt="Mountain landscape"
              className="h-[400px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[460px]"
            />
          </div>

          <div className="md:pl-8">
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
              spontaneous adventures, TripWise helps shape a journey around the
              things you enjoy.
            </p>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#263d4e] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#172936]"
            >
              Start planning
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 sm:px-10 lg:px-14">
        <div
          className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-cover bg-center px-7 py-20 text-center sm:px-16"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,45,61,0.85), rgba(23,45,61,0.90)),
              url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600')
            `,
          }}
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-[#c0d0da]">
            Your adventure awaits
          </p>

          <h2 className="mx-auto max-w-[700px] text-3xl font-bold leading-tight text-white sm:text-5xl">
            The world is waiting.
            <span className="block text-[#b7cbd7]">
              Let's plan your next journey.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[550px] text-sm leading-7 text-white/75 sm:text-base">
            Turn your travel inspiration into a personalized itinerary with
            TripWise.
          </p>

          <button className="mt-9 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-[#172d3d] shadow-lg transition hover:-translate-y-1 hover:bg-[#eaf0f3]">
            Get Started →
          </button>
        </div>
      </section>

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
                  <a
                    key={social}
                    href="#"
                    aria-label={social}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-[#263d4e] transition hover:bg-[#263d4e] hover:text-white"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold text-[#172936]">Explore</h3>

              <ul className="space-y-4 text-sm text-gray-500">
                <li>
                  <a href="#discover" className="hover:text-[#172936]">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#172936]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#172936]">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#172936]">
                    About us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold text-[#172936]">Account</h3>

              <ul className="space-y-4 text-sm text-gray-500">
                <li>
                  <a href="#" className="hover:text-[#172936]">
                    Sign in
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#172936]">
                    Create account
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#172936]">
                    My trips
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#172936]">
                    Contact
                  </a>
                </li>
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

      <AnimatePresence>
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
