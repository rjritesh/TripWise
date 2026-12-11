import DashboardIcon from "./DashboardIcon";

const DashboardHeader = ({ setActiveNav }) => (
  <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E8EDF0] bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
    <div className="flex items-center gap-3 lg:hidden">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#263D4E] text-white">
        <DashboardIcon name="plane" size={18} />
      </div>
      <span className="text-lg font-bold">TripWise.</span>
    </div>

    <div className="relative hidden w-full max-w-[350px] md:block">
      <DashboardIcon
        name="search"
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A1ADB4]"
      />

      <input
        type="text"
        placeholder="Search trips, destinations..."
        className="h-11 w-full rounded-xl border border-[#E8EDF0] bg-[#F8FAFB] pl-11 pr-4 text-xs outline-none transition focus:border-[#718B9B]"
      />
    </div>

    <div className="flex items-center gap-4 sm:gap-6">
      <button
        aria-label="Notifications"
        onClick={() => setActiveNav("Notifications")}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8EDF0] text-[#71818B] transition hover:bg-[#F4F7F8]"
      >
        <DashboardIcon name="bell" size={18} />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#D58B72]" />
      </button>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-bold">Ritesh Kumar</p>
          <p className="mt-1 text-[10px] text-[#91A0A8]">Traveler</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7EB] text-xs font-bold">
          RK
        </div>
      </div>
    </div>
  </header>
);

export default DashboardHeader;
