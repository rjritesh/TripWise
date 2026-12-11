import DashboardIcon from "./DashboardIcon";

const DashboardRecentActivity = ({ activities }) => (
  <section className="mb-10">
    <div className="mb-5">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
        What's happening
      </p>
      <h2 className="text-xl font-bold tracking-tight text-[#172936]">
        Recent Activity
      </h2>
    </div>

    <div className="rounded-2xl border border-[#E8EDF0] bg-white p-5 sm:p-7">
      {activities.map((activity, index) => (
        <div
          key={activity.title}
          className={`flex items-start gap-4 py-4 ${
            index !== activities.length - 1 ? "border-b border-[#EDF0F2]" : ""
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F6] text-[#718B9B]">
            <DashboardIcon name={activity.icon} size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-bold text-[#263D4E]">
              {activity.title}
            </h3>

            <p className="mt-1 text-[11px] leading-5 text-[#91A0A8]">
              {activity.description}
            </p>
          </div>

          <span className="shrink-0 text-[10px] text-[#A0ABB2]">
            {activity.time}
          </span>
        </div>
      ))}
    </div>
  </section>
);

export default DashboardRecentActivity;
