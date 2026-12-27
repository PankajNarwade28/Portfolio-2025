const StatusCard = ({ title, status }) => {
  const isActive =
    status === "ONLINE" || status === "CONNECTED";

  return (
    <div
      data-admin-card
      className="flex min-h-28 w-full items-center justify-between rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-800/95 to-slate-900/95 p-5 shadow-lg shadow-black/10"
    >
      <div>
        <h3 className="text-sm text-slate-400">{title}</h3>
        <p
          className={`mt-1 text-lg font-bold tracking-wide ${
            isActive ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          {status}
        </p>
      </div>

      <div
        aria-hidden="true"
        className={`flex h-11 w-11 items-center justify-center rounded-full border ${
          isActive
            ? "border-emerald-400/20 bg-emerald-400/10"
            : "border-rose-400/20 bg-rose-400/10"
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isActive
              ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
              : "bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.65)]"
          }`}
        />
      </div>
    </div>
  );
};

export default StatusCard;