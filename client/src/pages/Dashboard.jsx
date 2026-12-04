
import React from "react";

const trips = [
  {
    name: "Paris Getaway",
    location: "Paris, France",
    date: "12 - 18 Dec, 2026",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    status: "Upcoming",
    days: "6 Days",
  },
  {
    name: "Bali Adventure",
    location: "Bali, Indonesia",
    date: "05 - 12 Jan, 2027",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    status: "Planning",
    days: "7 Days",
  },
];

const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=500",
  },
  {
    name: "Kyoto",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500",
  },
  {
    name: "New York",
    country: "USA",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500",
  },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-white text-[#252525] font-[Montserrat]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-[#E8E5E1]">
        <h1 className="text-2xl font-bold">
          Trip<span className="text-[#F26B38]">Wise.</span>
        </h1>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#77716C]">
          <a href="#" className="text-[#F26B38] font-semibold">Dashboard</a>
          <a href="#">My Trips</a>
          <a href="#">Explore</a>
          <a href="#">AI Planner</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="text-xl">🔔</button>
          <div className="w-10 h-10 rounded-full bg-[#FCE8DF] flex items-center justify-center font-bold text-[#F26B38]">
            R
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-10">

        {/* Welcome */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-sm text-[#77716C] mb-2">Thursday, December 4, 2026</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Welcome back, Ritesh 👋
            </h2>
            <p className="text-[#77716C] mt-2">
              Ready to plan your next adventure?
            </p>
          </div>

          <button className="bg-[#F26B38] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#df592b] transition">
            + Create New Trip
          </button>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {[
            { title: "Total Trips", value: "12", icon: "🧳" },
            { title: "Countries Visited", value: "08", icon: "🌍" },
            { title: "Upcoming Trips", value: "02", icon: "✈️" },
          ].map((stat) => (
            <div
              key={stat.title}
              className="border border-[#E8E5E1] rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_20px_rgba(37,37,37,0.04)]"
            >
              <div>
                <p className="text-sm text-[#77716C]">{stat.title}</p>
                <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
          ))}
        </section>

        {/* Upcoming Trips */}
        <section className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold">Your Trips</h3>
              <p className="text-sm text-[#77716C] mt-1">
                Your next adventures are waiting
              </p>
            </div>
            <a href="#" className="text-sm font-semibold text-[#F26B38]">
              View all →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trips.map((trip) => (
              <div
                key={trip.name}
                className="border border-[#E8E5E1] rounded-2xl overflow-hidden group hover:shadow-[0_10px_30px_rgba(37,37,37,0.10)] transition"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
                    {trip.status}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h4 className="text-xl font-bold">{trip.name}</h4>
                      <p className="text-sm text-[#77716C] mt-1">
                        📍 {trip.location}
                      </p>
                    </div>
                    <span className="text-sm text-[#F26B38] font-semibold">
                      {trip.days}
                    </span>
                  </div>

                  <div className="border-t border-[#E8E5E1] mt-5 pt-4 flex justify-between items-center">
                    <p className="text-sm text-[#77716C]">📅 {trip.date}</p>
                    <button className="text-sm font-semibold">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Planner Banner */}
        <section className="rounded-3xl bg-[#FFF3ED] border border-[#F6D8C9] p-7 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          <div>
            <span className="text-sm font-semibold text-[#F26B38]">
              ✨ YOUR PERSONAL TRAVEL ASSISTANT
            </span>
            <h3 className="text-2xl md:text-3xl font-bold mt-3">
              Let AI plan your next adventure
            </h3>
            <p className="text-[#77716C] mt-2 max-w-xl text-sm">
              Tell us your destination, budget and travel preferences.
              We'll help you create a personalized travel itinerary.
            </p>
            <button className="mt-6 bg-[#F26B38] text-white px-6 py-3 rounded-xl text-sm font-semibold">
              Explore AI Planner →
            </button>
          </div>

          <div className="text-7xl md:text-8xl">🗺️</div>
        </section>

        {/* Explore Destinations */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold">Explore Destinations</h3>
              <p className="text-sm text-[#77716C] mt-1">
                Find inspiration for your next journey
              </p>
            </div>
            <a href="#" className="text-sm font-semibold text-[#F26B38]">
              Explore all →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {destinations.map((destination) => (
              <div
                key={destination.name}
                className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <h4 className="text-xl font-bold">{destination.name}</h4>
                  <p className="text-sm text-white/80">
                    {destination.country}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#E8E5E1] px-6 md:px-12 py-6 text-center text-sm text-[#77716C]">
        © 2026 TripWise. Made for curious travellers.
      </footer>
    </div>
  );
};

export default Dashboard;
