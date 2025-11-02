import json
import time
import psycopg2
from kafka import KafkaConsumer
from collections import defaultdict

# --- Database Connection ---
conn = psycopg2.connect(
    dbname="flights",
    user="postgres",
    password="@M1m2s3s4",
    host="localhost",
    port="5432"
)
cur = conn.cursor()

# --- Kafka Consumer ---
consumer = KafkaConsumer(
    "flights_enriched",
    bootstrap_servers="localhost:9092",
    value_deserializer=lambda v: json.loads(v.decode("utf-8")),
    auto_offset_reset="latest",
    enable_auto_commit=True,
    group_id="flight-aggregator"
)

print("🚀 Aggregator started... reading from flights_enriched")

BUFFER = []
WINDOW_SECONDS = 30
start_time = time.time()


# --------------------------------------------
# 🔁 Function: Flush accumulated data to DB
# --------------------------------------------
def flush_to_db():
    """Aggregate both region and city metrics and insert into PostgreSQL."""
    global BUFFER
    if not BUFFER:
        return

    by_region = defaultdict(lambda: {
        "active": 0,
        "landing": 0,
        "takeoff": 0,
        "cruise": 0,
        "sum_speed": 0.0,
        "speed_count": 0,
        "sum_alt": 0.0,
        "alt_count": 0
    })

    by_city = defaultdict(lambda: {
        "active": 0,
        "landing": 0,
        "takeoff": 0,
        "cruise": 0,
        "sum_speed": 0.0,
        "speed_count": 0,
        "sum_alt": 0.0,
        "alt_count": 0
    })

    # --- Aggregate ---
    for rec in BUFFER:
        region = rec.get("region", "Unknown")
        city = rec.get("city", "Unknown")
        phase = rec.get("phase", "cruise")

        # ✅ Convert values to proper numeric types
        speed = rec.get("velocity_kmh")
        altitude = rec.get("altitude")

        try:
            speed = float(speed) if speed is not None else None
        except (ValueError, TypeError):
            speed = None

        try:
            altitude = float(altitude) if altitude is not None else None
        except (ValueError, TypeError):
            altitude = None

        # --- Region aggregation ---
        by_region[region]["active"] += 1
        if phase == "landing":
            by_region[region]["landing"] += 1
        elif phase == "takeoff":
            by_region[region]["takeoff"] += 1
        elif phase == "cruise":
            by_region[region]["cruise"] += 1

        if speed is not None:
            by_region[region]["sum_speed"] += speed
            by_region[region]["speed_count"] += 1

        if altitude is not None:
            by_region[region]["sum_alt"] += altitude
            by_region[region]["alt_count"] += 1

        # --- City aggregation ---
        by_city[city]["active"] += 1
        if phase == "landing":
            by_city[city]["landing"] += 1
        elif phase == "takeoff":
            by_city[city]["takeoff"] += 1
        elif phase == "cruise":
            by_city[city]["cruise"] += 1

        if speed is not None:
            by_city[city]["sum_speed"] += speed
            by_city[city]["speed_count"] += 1

        if altitude is not None:
            by_city[city]["sum_alt"] += altitude
            by_city[city]["alt_count"] += 1

    # --- Insert Region Metrics ---
    for region, stats in by_region.items():
        if region == "Unknown":
            continue

        avg_speed = (stats["sum_speed"] / stats["speed_count"]) if stats["speed_count"] else None
        avg_alt = (stats["sum_alt"] / stats["alt_count"]) if stats["alt_count"] else None

        cur.execute(
            """
            INSERT INTO flight_region_metrics
            (region, active_flights, landing, taking_off, cruise, avg_speed_kmh, avg_altitude_m)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (region, stats["active"], stats["landing"],
             stats["takeoff"], stats["cruise"], avg_speed, avg_alt)
        )

    # --- Insert City Metrics ---
    for city, stats in by_city.items():
        if city == "Unknown":
            continue

        avg_speed = (stats["sum_speed"] / stats["speed_count"]) if stats["speed_count"] else None
        avg_alt = (stats["sum_alt"] / stats["alt_count"]) if stats["alt_count"] else None

        cur.execute(
            """
            INSERT INTO flight_city_metrics
            (city, active_flights, landing, taking_off, cruise, avg_speed_kmh, avg_altitude_m)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (city, stats["active"], stats["landing"],
             stats["takeoff"], stats["cruise"], avg_speed, avg_alt)
        )

    conn.commit()
    print(f"✅ Inserted {len(by_region)} regions and {len(by_city)} cities into DB.")
    BUFFER.clear()


# --------------------------------------------
# 🔁 Main Streaming Loop
# --------------------------------------------
for msg in consumer:
    BUFFER.append(msg.value)

    if time.time() - start_time >= WINDOW_SECONDS:
        flush_to_db()
        start_time = time.time()
