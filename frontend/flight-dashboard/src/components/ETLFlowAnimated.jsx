import { motion } from "framer-motion";
import {
  FaDatabase,
  FaServer,
  FaCloudUploadAlt,
  FaPlane,
  FaProjectDiagram,
  FaChartLine,
} from "react-icons/fa";

export default function ETLFlowAnimated() {
  const stages = [
    {
      title: "Extract",
      icon: <FaCloudUploadAlt className="text-blue-400 text-5xl" />,
      desc: "Kafka Producer fetches live flight data from ADS-B Exchange API and publishes to flights_raw topic.",
      color: "from-blue-800 to-blue-600",
    },
    {
      title: "Transform",
      icon: <FaProjectDiagram className="text-yellow-400 text-5xl" />,
      desc: "Kafka Consumer cleans, enriches, assigns region/city, converts speed, and classifies flight phase.",
      color: "from-yellow-800 to-yellow-600",
    },
    {
      title: "Load",
      icon: <FaDatabase className="text-green-400 text-5xl" />,
      desc: "Aggregator groups data by region/city, computes metrics, and loads into PostgreSQL.",
      color: "from-green-800 to-green-600",
    },
    {
      title: "Serve",
      icon: <FaServer className="text-pink-400 text-5xl" />,
      desc: "FastAPI exposes REST endpoints /api/metrics & /api/top_cities for real-time dashboards.",
      color: "from-pink-800 to-pink-600",
    },
    {
      title: "Visualize",
      icon: <FaChartLine className="text-cyan-400 text-5xl" />,
      desc: "React dashboard visualizes active flights, regional insights, and speed analytics.",
      color: "from-cyan-800 to-cyan-600",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white flex flex-col items-center justify-center py-24 px-6 overflow-hidden">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        ✈️ ETL PIPELINE WORKFLOW
      </motion.h2>

      <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 px-2 md:px-6 flex-nowrap overflow-x-auto scrollbar-none max-w-[95vw] mx-auto scale-[0.95] md:scale-[0.9]">


        {stages.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.4, duration: 0.8 }}
            className={`relative flex flex-col items-center justify-center text-center bg-gradient-to-br ${s.color} p-5 md:p-6 rounded-2xl shadow-xl w-56 md:w-64 border border-gray-700`}
          >
            <motion.div
              className="mb-4"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {s.icon}
            </motion.div>

            <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-sm text-gray-200 leading-relaxed">{s.desc}</p>

            {/* glowing line animation between blocks (only for desktop) */}
            {i < stages.length - 1 && (
              <motion.div
                className="hidden md:block absolute right-[-80px] top-1/2 transform -translate-y-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.6 }}
              >
                <div className="relative w-20 h-1 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full overflow-hidden">
                  <motion.div
                    className="absolute top-0 left-0 w-1/3 h-full bg-white blur-sm"
                    animate={{ x: ["0%", "200%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "linear",
                      delay: i * 0.3,
                    }}
                  />
                </div>
                <FaPlane className="text-blue-400 text-3xl mt-2 mx-auto animate-pulse" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* glowing footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="mt-20 text-gray-400 text-center text-sm"
      >
        ⚙️ Powered by Kafka • FastAPI • PostgreSQL • React • Tailwind • Framer Motion
      </motion.div>
    </section>
  );
}
