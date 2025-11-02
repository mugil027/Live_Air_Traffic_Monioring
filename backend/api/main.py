from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import psycopg2

app = FastAPI(title="Flight Metrics API ✈️")

# --- Allow frontend access (React / localhost / Vercel) ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # in production, restrict to your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- PostgreSQL Connection ---
def get_connection():
    return psycopg2.connect(
        dbname="flights",
        user="postgres",
        password="@M1m2s3s4",
        host="localhost",
        port="5432"
    )

# --- Root route ---
@app.get("/")
def home():
    return {"message": "🚀 Flight Metrics API is running successfully!"}


# --- 1️⃣ Region Metrics Endpoint ---
@app.get("/api/metrics")
def get_region_metrics():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("""
        SELECT region, active_flights, landing, taking_off, cruise, 
               avg_speed_kmh, avg_altitude_m, ts
        FROM flight_region_metrics
        WHERE ts > NOW() - INTERVAL '5 minutes'
          AND region != 'Unknown'
        ORDER BY ts DESC
        LIMIT 10;
    """)
    rows = cur.fetchall()
    conn.close()

    columns = ["region", "active_flights", "landing", "taking_off", 
               "cruise", "avg_speed_kmh", "avg_altitude_m", "ts"]
    data = [dict(zip(columns, row)) for row in rows]
    return {"data": data}



# --- 2️⃣ Top Cities Endpoint ---
@app.get("/api/top_cities")
def get_top_cities():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("""
        SELECT city, SUM(active_flights) AS active_flights,
               SUM(landing) AS landing,
               SUM(taking_off) AS taking_off,
               SUM(cruise) AS cruise,
               ROUND(AVG(avg_speed_kmh), 2) AS avg_speed_kmh,
               ROUND(AVG(avg_altitude_m), 2) AS avg_altitude_m
        FROM flight_city_metrics
        WHERE ts > NOW() - INTERVAL '10 minutes'
          AND city != 'Unknown'
        GROUP BY city
        ORDER BY active_flights DESC
        LIMIT 10;
    """)
    rows = cur.fetchall()
    conn.close()

    columns = ["city", "active_flights", "landing", "taking_off", 
               "cruise", "avg_speed_kmh", "avg_altitude_m"]
    data = [dict(zip(columns, row)) for row in rows]
    return {"data": data}

