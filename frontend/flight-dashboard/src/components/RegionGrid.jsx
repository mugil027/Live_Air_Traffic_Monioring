import { motion } from "framer-motion";

export default function RegionGrid({ data, loading }) {
  if (loading) {
    return <p className="text-slate-400 text-sm">Loading regions…</p>;
  }

  const latestByRegion = {};
  data.forEach((row) => {
    if (!latestByRegion[row.region]) latestByRegion[row.region] = row;
  });
  const rows = Object.values(latestByRegion).filter(
    (r) => r.region && r.region.toLowerCase() !== "unknown"
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {rows.map((item) => (
        <motion.div
          key={item.region + item.ts}
          whileHover={{ scale: 1.03 }}
          className="relative overflow-hidden rounded-2xl border border-sky-700/40 bg-gradient-to-br from-slate-900/70 to-slate-800/40 backdrop-blur-md p-5 shadow-md hover:shadow-sky-500/30 transition-all duration-300"
        >
          {/* Accent gradient line */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 opacity-80" />

          {/* Region name */}
          <h2
            className="text-2xl md:text-3xl font-extrabold tracking-wide mb-4 
            bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 
            bg-clip-text text-transparent 
            drop-shadow-[0_2px_6px_rgba(56,189,248,0.4)]
            animate-textShine"
          >
            {item.region}
          </h2>


          {/* Active flights */}
          <p className="text-5xl font-bold text-white mb-1 drop-shadow-lg">
            {item.active_flights ?? 0}
          </p>
          <p className="text-[13px] text-slate-400 mb-3 font-medium uppercase tracking-wide">
            Active Flights
          </p>

          {/* Stats row */}
          <div className="flex flex-col gap-2 text-[12px] text-slate-200 mt-2">
            <div className="flex items-center gap-2">
              <span className="text-sky-400">🛬</span>
              <span>Landings:</span>
              <span className="font-semibold">{item.landing ?? 0}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-400">🛫</span>
              <span>Take-offs:</span>
              <span className="font-semibold">{item.taking_off ?? 0}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-400">✈️</span>
              <span>Cruising:</span>
              <span className="font-semibold">{item.cruise ?? 0}</span>
            </div>
          </div>

          {/* Avg speed */}
         <div className="mt-3 space-y-1">
            <p
              className="text-base md:text-xs font-semibold 
              text-white drop-shadow-[0_0_6px_rgba(56,189,248,0.6)]
              tracking-wide flex items-center justify-start gap-2"
            >
              <span className="text-sky-400 text-xs">⚡</span>
              Avg Speed:&nbsp;
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent font-semibold">
                {item.avg_speed_kmh
                  ? `${item.avg_speed_kmh.toFixed(1)} km/h`
                  : "—"}
              </span>
            </p>

            <p
              className="text-base md:text-xs font-semibold 
              text-white drop-shadow-[0_0_6px_rgba(99,102,241,0.6)]
              tracking-wide flex items-center justify-start gap-2"
            >
              <span className="text-indigo-400 text-xs">🏔️</span>
              Avg Altitude:&nbsp;
              <span className="bg-gradient-to-r from-indigo-300 via-blue-400 to-sky-400 bg-clip-text text-transparent font-semibold">
                {item.avg_altitude_m ? `${item.avg_altitude_m.toFixed(0)} m` : "—"}
              </span>
            </p>
          </div>



        </motion.div>
      ))}
    </motion.div>
  );
}
