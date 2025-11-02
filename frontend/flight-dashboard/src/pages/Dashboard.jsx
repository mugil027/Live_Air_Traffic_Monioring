import { useEffect, useState } from "react";
import axios from "axios";
import { FaMapMarkedAlt, FaCity } from "react-icons/fa";
import RegionGrid from "../components/RegionGrid";
import CityGrid from "../components/CityGrid";
import RegionBar from "../components/charts/RegionBar";
import PhasePie from "../components/charts/PhasePie";
import SpeedLine from "../components/charts/SpeedLine";

export default function Dashboard() {
  const [regionData, setRegionData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "http://127.0.0.1:8000";

  const fetchData = async () => {
    try {
      const [r1, r2] = await Promise.all([
        axios.get(`${BASE_URL}/api/metrics`),
        axios.get(`${BASE_URL}/api/top_cities`),
      ]);
      setRegionData(r1.data.data || []);
      setCityData(r2.data.data || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg md:text-2xl font-semibold tracking-tight text-white">
            ✈️ Live Airspace Dashboard
          </h1>

          <nav className="hidden md:flex items-center gap-8 text-slate-300 text-sm font-medium">
            <a href="/" className="hover:text-sky-400 transition-colors">Home</a>
            <a href="/workflow" className="hover:text-sky-400 transition-colors">Workflow</a>
            <a href="/dashboard" className="hover:text-sky-400 transition-colors">Dashboard</a>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-6 space-y-16">
        {/* SECTION 1: REGIONAL SNAPSHOT */}
        <section className="text-center">
          <div className="relative inline-block mb-3">
            <div className="flex items-center justify-center gap-3">
              <FaMapMarkedAlt className="text-sky-400 text-4xl md:text-5xl animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Regional Flight Snapshot
              </h2>
            </div>
          </div>

          <RegionGrid data={regionData} loading={loading} />
        </section>

        {/* SECTION 2: TOP CITIES */}
        <section className="text-center">
          <div className="relative inline-block mb-3">
            <div className="flex items-center justify-center gap-3">
              <FaCity className="text-indigo-400 text-4xl md:text-5xl animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
                Top Cities (updated every 5 mins)
              </h2>
            </div>
          </div>
          <CityGrid data={cityData} loading={loading} />
        </section>

        {/* SECTION 3: CHARTS */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-3 text-white">
              Active flights by region
            </h3>
            <RegionBar data={regionData} />
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-3 text-white">
              Phase distribution (approx)
            </h3>
            <PhasePie data={regionData} />
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-3 text-white">
              Avg speed per region
            </h3>
            <SpeedLine data={regionData} />
          </div>
        </section>
      </main>
    </div>
  );
}
