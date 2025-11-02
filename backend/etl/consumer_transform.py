import json
import time
from kafka import KafkaConsumer, KafkaProducer
from datetime import datetime
from regions import assign_region

# Kafka topics
RAW_TOPIC = "flights_raw"
ENRICHED_TOPIC = "flights_enriched"

# ----------- City tagging function -----------
def get_city(lat, lon):
    """Rough bounding boxes for major Indian airports."""
    if lat is None or lon is None:
        return "Unknown"

    cities = [
        ("Delhi", 28.4, 28.9, 76.8, 77.5),
        ("Mumbai", 18.8, 19.3, 72.7, 73.1),
        ("Bangalore", 12.7, 13.2, 77.4, 77.8),
        ("Hyderabad", 17.2, 17.6, 78.3, 78.7),
        ("Chennai", 12.8, 13.2, 80.0, 80.4),
        ("Kolkata", 22.4, 22.8, 88.2, 88.5),
        ("Pune", 18.4, 18.7, 73.7, 73.9),
        ("Ahmedabad", 22.9, 23.1, 72.4, 72.7),
        ("Jaipur", 26.7, 26.9, 75.7, 75.9),
        ("Cochin", 9.9, 10.1, 76.2, 76.4),
    ]
    for name, lat_min, lat_max, lon_min, lon_max in cities:
        if lat_min <= lat <= lat_max and lon_min <= lon <= lon_max:
            return name
    return "Unknown"


# ----------- Helper functions -----------
def classify_phase(on_ground, vertical_rate, altitude):
    """Simplified: return only takeoff, landing, or cruise."""
    if on_ground:
        return "takeoff"  # treat on-ground as preparing for takeoff
    if vertical_rate is None:
        return "cruise"
    if vertical_rate > 2:
        return "takeoff"
    if vertical_rate < -2:
        return "landing"
    return "cruise"



def to_kmh(velocity_m_s):
    """Convert velocity (m/s) → (km/h)."""
    if velocity_m_s is None:
        return None
    return velocity_m_s * 3.6


# ----------- Kafka setup -----------
consumer = KafkaConsumer(
    RAW_TOPIC,
    bootstrap_servers="localhost:9092",
    value_deserializer=lambda v: json.loads(v.decode("utf-8")),
    auto_offset_reset="latest",
    enable_auto_commit=True,
    group_id="flight-transformer"
)

producer = KafkaProducer(
    bootstrap_servers="localhost:9092",
    value_serializer=lambda v: json.dumps(v).encode("utf-8")
)

print("🚀 Transformation consumer started... reading from flights_raw")

# ----------- Stream Processing Loop -----------
for msg in consumer:
    rec = msg.value
    lat = rec.get("latitude")
    lon = rec.get("longitude")
    if lat is None or lon is None:
        continue

    # --- Assign region & city ---
    region = assign_region(lat, lon)
    city = get_city(lat, lon)

    altitude = rec.get("baro_altitude") or rec.get("geo_altitude")
    vertical_rate = rec.get("vertical_rate")

    enriched = {
        "event_time": datetime.utcfromtimestamp(rec["timestamp"]).isoformat() + "Z"
        if rec.get("timestamp") else None,
        "icao24": rec.get("icao24"),
        "callsign": rec.get("callsign"),
        "origin_country": rec.get("origin_country"),
        "region": region,
        "city": city,  # 🏙️ new field added
        "latitude": lat,
        "longitude": lon,
        "altitude": altitude,
        "velocity_kmh": to_kmh(rec.get("velocity")),
        "phase": classify_phase(rec.get("on_ground"), vertical_rate, altitude)
    }

    producer.send(ENRICHED_TOPIC, enriched)
    print(f"✅ Enriched flight | City: {city} | Region: {region}")

producer.flush()
