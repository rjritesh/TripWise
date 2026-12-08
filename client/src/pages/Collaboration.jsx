
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Users,
  UserPlus,
  Plane,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Clock,
  MoreHorizontal,
  Mail,
  Check,
  X,
  MessageCircle,
  ShieldCheck,
  Activity,
  Search,
  Plus,
  Send,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const sharedTrips = [
  {
    id: 1,
    name: "Paris Summer Escape",
    location: "Paris, France",
    dates: "12 Dec – 18 Dec, 2026",
    members: [
      { name: "Ritesh", initials: "RJ", color: "bg-[#DCE7EB]" },
      { name: "Aarav", initials: "AK", color: "bg-[#E9E2D8]" },
      { name: "Sneha", initials: "SP", color: "bg-[#E6E9DF]" },
    ],
    status: "Upcoming",
    role: "Owner",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900",
    activities: 12,
  },
  {
    id: 2,
    name: "Bali Adventure",
    location: "Bali, Indonesia",
    dates: "05 Jan – 12 Jan, 2027",
    members: [
      { name: "Ritesh", initials: "RJ", color: "bg-[#DCE7EB]" },
      { name: "Aarav", initials: "AK", color: "bg-[#E9E2D8]" },
    ],
    status: "Planning",
    role: "Collaborator",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    activities: 8,
  },
  {
    id: 3,
    name: "Goa Weekend",
    location: "Goa, India",
    dates: "20 Feb – 23 Feb, 2027",
    members: [
      { name: "Ritesh", initials: "RJ", color: "bg-[#DCE7EB]" },
      { name: "Sneha", initials: "SP", color: "bg-[#E6E9DF]" },
      { name: "Rahul", initials: "RM", color: "bg-[#F1E2DD]" },
      { name: "Priya", initials: "PS", color: "bg-[#E7E1F0]" },
    ],
    status: "Planning",
    role: "Owner",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    activities: 5,
  },
];

const invitations = [
  {
    id: 1,
    name: "Rahul Mehta",
    initials: "RM",
    trip: "Goa Weekend",
    date: "2 hours ago",
    color: "bg-[#F1E2DD]",
  },
  {
    id: 2,
    name: "Priya Sharma",
    initials: "PS",
    trip: "Bali Adventure",
    date: "Yesterday",
    color: "bg-[#E7E1F0]",
  },
];

const activities = [
  {
    name: "Aarav Kumar",
    action: "added a new activity to",
    trip: "Paris Summer Escape",
    detail: "Eiffel Tower visit",
    time: "15 minutes ago",
    initials: "AK",
    color: "bg-[#E9E2D8]",
  },
  {
    name: "Sneha Patel",
    action: "updated the itinerary of",
    trip: "Paris Summer Escape",
    detail: "Day 2 itinerary updated",
    time: "1 hour ago",
    initials: "SP",
    color: "bg-[#E6E9DF]",
  },
  {
    name: "Aarav Kumar",
    action: "added an expense to",
    trip: "Bali Adventure",
    detail: "Hotel booking · ₹8,500",
    time: "Yesterday",
    initials: "AK",
    color: "bg-[#E9E2D8]",
  },
];

const tabs = ["All Trips", "Created by Me", "Shared with Me"];

const Collaboration = () => {
  const [activeTab, setActiveTab] = useState("All Trips");
  const [search, setSearch] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [selectedTrip, setSelectedTrip] = useState("Paris Summer Escape");
  const [inviteRole, setInviteRole] = useState("Collaborator");
  const [pendingInvites, setPendingInvites] = useState(invitations);
  const [acceptedInvites, setAcceptedInvites] = useState([]);
  const [rejectedInvites, setRejectedInvites] = useState([]);

  const filteredTrips = sharedTrips.filter((trip) => {
    const matchesSearch =
      trip.name.toLowerCase().includes(search.toLowerCase()) ||
      trip.location.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All Trips" ||
      (activeTab === "Created by Me" && trip.role === "Owner") ||
      (activeTab === "Shared with Me" && trip.role === "Collaborator");

    return matchesSearch && matchesTab;
  });

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    alert(`Invitation sent to ${inviteEmail} (UI demo)`);

    setInviteEmail("");
    setInviteOpen(false);
  };

  const handleInvitation = (id, accepted) => {
    const invitation = pendingInvites.find((item) => item.id === id);

    if (accepted) {
      setAcceptedInvites((prev) => [...prev, invitation]);
    } else {
      setRejectedInvites((prev) => [...prev, invitation]);
    }

    setPendingInvites((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] font-[Montserrat] text-[#263D4E]">
      <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
              Travel together
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
              Collaboration
            </h1>
            <p className="mt-2 text-sm text-[#87969E]">
              Plan amazing journeys together with your travel companions.
            </p>
          </div>

          <button
            onClick={() => setInviteOpen(true)}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-6 text-xs font-bold text-white shadow-lg shadow-[#263D4E]/15 transition hover:bg-[#172936]"
          >
            <UserPlus size={17} />
            Invite a Friend
          </button>
        </motion.div>

        {/* STATS */}
        <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Shared Trips",
              value: "03",
              note: "Trips with companions",
              icon: Plane,
            },
            {
              label: "Travel Companions",
              value: "05",
              note: "Across all your trips",
              icon: Users,
            },
            {
              label: "Pending Invitations",
              value: String(pendingInvites.length).padStart(2, "0"),
              note: "Waiting for response",
              icon: Mail,
            },
            {
              label: "Recent Activities",
              value: "08",
              note: "Updates from your team",
              icon: Activity,
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className="rounded-2xl border border-[#E8EDF0] bg-white p-5 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#87969E]">
                    {stat.label}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
                    <Icon size={19} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#172936]">
                  {stat.value}
                </h3>
                <p className="mt-2 text-[10px] text-[#91A0A8]">
                  {stat.note}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* MAIN GRID */}
        <div className="grid items-start gap-7 xl:grid-cols-[1fr_340px]">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            {/* SHARED TRIPS */}
            <section className="mb-8">
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-[#172936]">
                    Shared Trips
                  </h2>
                  <p className="mt-1 text-xs text-[#91A0A8]">
                    All your collaborative travel plans in one place.
                  </p>
                </div>

                <div className="relative w-full sm:w-[230px]">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1ADB4]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search shared trips..."
                    className="h-10 w-full rounded-xl border border-[#E8EDF0] bg-white pl-9 pr-3 text-xs outline-none focus:border-[#718B9B]"
                  />
                </div>
              </div>

              {/* TABS */}
              <div className="mb-5 flex gap-2 overflow-x-auto border-b border-[#E6ECEF]">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap border-b-2 px-4 py-3 text-xs font-semibold transition ${
                      activeTab === tab
                        ? "border-[#263D4E] text-[#263D4E]"
                        : "border-transparent text-[#91A0A8] hover:text-[#263D4E]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* TRIP CARDS */}
              <div className="grid gap-5 lg:grid-cols-2">
                {filteredTrips.map((trip, index) => (
                  <motion.article
                    key={trip.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="group overflow-hidden rounded-2xl border border-[#E8EDF0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-[180px] overflow-hidden">
                      <img
                        src={trip.image}
                        alt={trip.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#172936]/65 to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#263D4E]">
                        {trip.status}
                      </span>

                      <span className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                        {trip.location}
                      </span>

                      <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#263D4E]">
                        <MoreHorizontal size={17} />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[#172936]">
                            {trip.name}
                          </h3>
                          <p className="mt-2 flex items-center gap-2 text-[11px] text-[#87969E]">
                            <CalendarDays size={14} />
                            {trip.dates}
                          </p>
                        </div>

                        <span className="rounded-lg bg-[#EFF4F6] px-2.5 py-1 text-[9px] font-bold text-[#718B9B]">
                          {trip.role}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F2] pt-4">
                        <div className="flex items-center">
                          {trip.members.map((member, i) => (
                            <div
                              key={member.initials}
                              title={member.name}
                              className={`-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-[#263D4E] first:ml-0 ${member.color}`}
                            >
                              {member.initials}
                            </div>
                          ))}
                          <span className="ml-2 text-[10px] text-[#91A0A8]">
                            {trip.members.length} members
                          </span>
                        </div>

                        <span className="text-[10px] text-[#91A0A8]">
                          {trip.activities} activities
                        </span>
                      </div>

                      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE5E9] py-3 text-xs font-bold text-[#263D4E] transition hover:bg-[#263D4E] hover:text-white">
                        Open Shared Trip
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </motion.article>
                ))}

                {filteredTrips.length === 0 && (
                  <div className="col-span-full rounded-2xl border border-dashed border-[#DCE5E9] bg-white p-10 text-center">
                    <Plane size={28} className="mx-auto text-[#91A0A8]" />
                    <p className="mt-3 text-sm font-semibold text-[#263D4E]">
                      No shared trips found
                    </p>
                    <p className="mt-1 text-xs text-[#91A0A8]">
                      Try another search or tab.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* RECENT ACTIVITY */}
            <section className="rounded-2xl border border-[#E8EDF0] bg-white p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#172936]">
                    Recent Activity
                  </h2>
                  <p className="mt-1 text-xs text-[#91A0A8]">
                    Stay updated with your travel companions.
                  </p>
                </div>
                <Activity size={20} className="text-[#718B9B]" />
              </div>

              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[#263D4E] ${activity.color}`}
                    >
                      {activity.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-6 text-[#71818B]">
                        <span className="font-bold text-[#263D4E]">
                          {activity.name}
                        </span>{" "}
                        {activity.action}{" "}
                        <span className="font-bold text-[#263D4E]">
                          {activity.trip}
                        </span>
                      </p>
                      <p className="text-[11px] font-medium text-[#526D7D]">
                        {activity.detail}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[10px] text-[#A1ADB4]">
                        <Clock size={12} />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">

            {/* INVITATIONS */}
            <section className="rounded-2xl border border-[#E8EDF0] bg-white p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#172936]">
                    Invitations
                  </h2>
                  <p className="mt-1 text-[10px] text-[#91A0A8]">
                    People who want to join your trips.
                  </p>
                </div>
                <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#EFF4F6] px-2 text-xs font-bold text-[#526D7D]">
                  {pendingInvites.length}
                </span>
              </div>

              <div className="space-y-4">
                {pendingInvites.map((invite) => (
                  <div
                    key={invite.id}
                    className="border-b border-[#EDF0F2] pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-[#263D4E] ${invite.color}`}
                      >
                        {invite.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#263D4E]">
                          {invite.name}
                        </p>
                        <p className="mt-1 text-[10px] text-[#91A0A8]">
                          {invite.date}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-[11px] text-[#87969E]">
                      Invitation to join{" "}
                      <span className="font-bold text-[#526D7D]">
                        {invite.trip}
                      </span>
                    </p>

                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => handleInvitation(invite.id, true)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#263D4E] py-2 text-[10px] font-bold text-white hover:bg-[#172936]"
                      >
                        <Check size={13} />
                        Accept
                      </button>
                      <button
                        onClick={() => handleInvitation(invite.id, false)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E8EDF0] py-2 text-[10px] font-bold text-[#71818B] hover:bg-[#F5F7F8]"
                      >
                        <X size={13} />
                        Decline
                      </button>
                    </div>
                  </div>
                ))}

                {pendingInvites.length === 0 && (
                  <p className="py-5 text-center text-xs text-[#91A0A8]">
                    No pending invitations.
                  </p>
                )}
              </div>
            </section>

            {/* QUICK INVITE */}
            <section className="rounded-2xl border border-[#E8EDF0] bg-white p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#526D7D]">
                <UserPlus size={20} />
              </div>
              <h3 className="text-base font-bold text-[#172936]">
                Bring your friends along
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#87969E]">
                Invite your travel buddies and plan your next adventure
                together.
              </p>
              <button
                onClick={() => setInviteOpen(true)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#263D4E] py-3 text-xs font-bold text-white transition hover:bg-[#172936]"
              >
                <Plus size={16} />
                Invite Travelers
              </button>
            </section>

            {/* COLLABORATION INFO */}
            <section className="relative overflow-hidden rounded-2xl bg-[#172936] p-5 text-white">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/10" />
              <div className="relative">
                <Sparkles size={21} className="text-[#B8CBD4]" />
                <h3 className="mt-4 text-base font-bold">
                  Better trips, together.
                </h3>
                <p className="mt-2 text-[11px] leading-5 text-[#B7C6CD]">
                  Share itineraries, coordinate expenses and make every
                  travel decision together.
                </p>
                <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold text-[#D5E1E6]">
                  <ShieldCheck size={15} />
                  Collaborative travel planning
                </div>
              </div>
            </section>
          </aside>
        </div>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-[#E6ECEF] py-6 text-[10px] text-[#9AA7AE]">
          © 2026 TripWise. Made for the love of travel.
        </footer>
      </div>

      {/* INVITE MODAL */}
      {inviteOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#172936]/45 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-[460px] rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#172936]">
                  Invite Travelers
                </h2>
                <p className="mt-1 text-xs text-[#91A0A8]">
                  Add friends to your shared trip.
                </p>
              </div>
              <button
                onClick={() => setInviteOpen(false)}
                className="rounded-full bg-[#F2F5F6] p-2 text-[#526D7D] hover:bg-[#E8EDF0]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleInvite} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Select Trip
                </label>
                <select
                  value={selectedTrip}
                  onChange={(e) => setSelectedTrip(e.target.value)}
                  className="w-full rounded-xl border border-[#E3E9EC] bg-white px-4 py-3 text-sm outline-none focus:border-[#718B9B]"
                >
                  {sharedTrips
                    .filter((trip) => trip.role === "Owner")
                    .map((trip) => (
                      <option key={trip.id}>{trip.name}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Email Address
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-[#E3E9EC] px-4">
                  <Mail size={17} className="text-[#91A0A8]" />
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="friend@example.com"
                    className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Permission
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full rounded-xl border border-[#E3E9EC] bg-white px-4 py-3 text-sm outline-none focus:border-[#718B9B]"
                >
                  <option>Collaborator</option>
                  <option>Viewer</option>
                </select>
                <p className="mt-2 text-[10px] text-[#91A0A8]">
                  {inviteRole === "Viewer"
                    ? "They can view the trip but cannot make changes."
                    : "They can participate in planning and editing the trip."}
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#263D4E] py-3.5 text-sm font-bold text-white transition hover:bg-[#172936]"
              >
                <Send size={16} />
                Send Invitation
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Collaboration;
