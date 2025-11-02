import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import LiquidEther from "./LiquidEther";


export default function Hero({ onStart }) {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">

      {/* 🔵 Liquid background */}
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

     
      {/* ✨ Foreground content */}
      <div className="relative z-[2] text-white px-6">
        {/* animated headline (Typewriter) */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
          <TypeAnimation
            sequence={[
              "Welcome to Live Air Tracking ✈️",
              1500,
            ]}
            wrapper="span"
            speed={50}
            style={{
              background: "linear-gradient(to right, #38bdf8, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            repeat={0}
          />
        </h1>

        {/* subtitle */}
        <p className="text-slate-300 max-w-2xl mb-8 text-lg md:text-xl mx-auto">
          Built with a Real-Time{" "}
          <span className="text-sky-400 font-semibold">ETL Pipeline</span> using{" "}
          <span className="text-indigo-400 font-semibold">Kafka</span>,{" "}
          <span className="text-indigo-400 font-semibold">FastAPI</span>,{" "}
          <span className="text-indigo-400 font-semibold">PostgreSQL</span>, and{" "}
          <span className="text-indigo-400 font-semibold">React</span> to monitor aircraft flying over India in real-time.
        </p>

        {/* action button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => (window.location.href = "/dashboard")}
          className="px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30 hover:shadow-indigo-500/40 transition-all duration-300"
        >
          Click to Monitor Flights
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => (window.location.href = "/workflow")}
          className="px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-purple-500/40 transition-all duration-300 ml-4"
        >
          View Workflow
        </motion.button>



        {/* tech badges */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center mt-12 text-sm text-slate-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          {["Kafka", "FastAPI", "PostgreSQL", "React", "Recharts", "TailwindCSS"].map((tech) => (
            <span
              key={tech}
              className="border border-slate-700 px-3 py-1 rounded-lg bg-slate-800/40"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
