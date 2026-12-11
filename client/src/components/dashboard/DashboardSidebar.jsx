import { Link } from "react-router-dom";
import DashboardIcon from "./DashboardIcon";

const navigation = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", icon: "grid" },
      { label: "My Trips", icon: "plane", count: "2" },
      { label: "Explore", icon: "compass" },
      { label: "AI Planner", icon: "sparkles" },
      { label: "Saved Places", icon: "bookmark" },
    ],
  },
  {
    title: "Manage",
    items: [
      { label: "Budget & Expenses", icon: "wallet" },
      { label: "Collaborations", icon: "users" },
    ],
  },
  {
    title: "Preferences",
    items: [{ label: "Settings", icon: "settings" }],
  },
];

const DashboardSidebar = ({ currentNav, setActiveNav, navigate }) => (
  <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[250px] flex-col border-r border-[#E8EDF0] bg-white px-6 py-7 lg:flex">
    <Link to="/" className="mb-10 flex shrink-0 items-center">
      <img
        src="/logo.png"
        alt="TripWise"
        className="h-12 w-auto max-w-[120px] object-contain sm:h-14"
      />
    </Link>

    <nav className="min-h-0 flex-1 space-y-8 overflow-y-auto pr-1">
      {navigation.map((group) => (
        <div key={group.title}>
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#A0ABB2]">
            {group.title}
          </p>

          <div className="space-y-1">
            {group.items.map((item) => {
              const isActive = currentNav === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveNav(item.label);
                    if (item.label === "My Trips") {
                      navigate("/dashboard/my-trips");
                    } else if (item.label === "Overview") {
                      navigate("/dashboard");
                    } else if (item.label === "AI Planner") {
                      navigate("/dashboard/ai-planner");
                    } else if (item.label === "Explore") {
                      navigate("/dashboard/explore");
                    } else if (item.label === "Saved Places") {
                      navigate("/dashboard/saved-places");
                    } else if (item.label === "Budget & Expenses") {
                      navigate("/dashboard/budget-expenses");
                    } else if (item.label === "Settings") {
                      navigate("/dashboard/settings");
                    } else if (item.label === "Collaborations") {
                      navigate("/dashboard/collaboration");
                    }
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 cursor-pointer text-left text-[12px] font-semibold transition-all ${
                    isActive
                      ? "bg-[#263D4E] text-white shadow-lg shadow-[#263D4E]/10"
                      : "text-[#71818B] hover:bg-[#F2F5F6] hover:text-[#263D4E]"
                  }`}
                >
                  <DashboardIcon name={item.icon} size={18} />
                  <span className="flex-1">{item.label}</span>

                  {item.count && (
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-[#EDF2F4] text-[#718B9B]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>

    <div className="mt-5 flex shrink-0 items-center gap-3 border-t border-[#E8EDF0] pt-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5ECEF] text-xs font-bold">
        RK
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-bold">Ritesh Kumar</p>
        <p className="mt-1 text-[10px] text-[#91A0A8]">Free account</p>
      </div>

      <button
        aria-label="Logout"
        className="text-[#91A0A8] transition hover:text-[#263D4E]"
      >
        <DashboardIcon name="logout" size={17} />
      </button>
    </div>
  </aside>
);

export default DashboardSidebar;
