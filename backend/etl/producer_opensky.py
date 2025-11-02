import json, time, requests, os
from kafka import KafkaProducer
from dotenv import load_dotenv

# --- Load API key from .env file ---
load_dotenv()
API_KEY = os.getenv("RAPID_API_KEY")
if not API_KEY:
    raise RuntimeError("❌ RAPID_API_KEY not found in .env file")

# --- ADS-B Exchange endpoint (RapidAPI v2) ---
API_URL = "https://adsbexchange-com1.p.rapidapi.com/v2/lat/22/lon/79/dist/1400"
HEADERS = {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": "adsbexchange-com1.p.rapidapi.com"
}

# --- Kafka setup ---
producer = KafkaProducer(
    bootstrap_servers="localhost:9092",
    value_serializer=lambda v: json.dumps(v).encode("utf-8")
)

print("🚀 ADS-B Exchange Producer started — sending to Kafka topic 'flights_raw'")

# --- Timing ---
base_interval = 270  # 4.5 minutes (~10k calls/month)
sleep_time = base_interval
max_backoff = 1200   # 20 min cap

# --- Loop ---
while True:
    try:
        response = requests.get(API_URL, headers=HEADERS, timeout=20)

        if response.status_code == 200:
            data = response.json()
            flights = data.get("ac", [])

            if not flights:
                print("⚠️  No aircraft data. Increasing wait time...")
                sleep_time = min(sleep_time * 1.5, max_backoff)
            else:
                count = 0
                for f in flights:
                    record = {
                        "icao24": f.get("icao"),
                        "callsign": f.get("call", "UNKNOWN"),
                        "origin_country": f.get("cou", "UNKNOWN"),
                        "longitude": f.get("lon"),
                        "latitude": f.get("lat"),
                        "baro_altitude": f.get("alt_baro"),
                        "on_ground": f.get("gnd", False),
                        "velocity": f.get("gs"),
                        "vertical_rate": f.get("roc"),
                        "geo_altitude": f.get("alt_geom"),
                        "timestamp": time.time()
                    }
                    producer.send("flights_raw", record)
                    count += 1

                producer.flush()
                print(f"✅ Sent {count} flight records from ADS-B Exchange.")
                sleep_time = base_interval

        else:
            print(f"❌ HTTP {response.status_code}: {response.text}")
            sleep_time = min(sleep_time * 2, max_backoff)

    except Exception as e:
        print(f"❌ Error: {e}")
        sleep_time = min(sleep_time * 2, max_backoff)

    print(f"⏳ Sleeping for {sleep_time/60:.1f} minutes...\n")
    time.sleep(sleep_time)
