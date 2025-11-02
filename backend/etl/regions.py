REGIONS = [
    {"name": "North India", "lat_min": 27, "lat_max": 37, "lon_min": 73, "lon_max": 85},
    {"name": "South India", "lat_min": 8, "lat_max": 18, "lon_min": 74, "lon_max": 85},
    {"name": "West India",  "lat_min": 15, "lat_max": 27, "lon_min": 68, "lon_max": 77},
    {"name": "East India",  "lat_min": 18, "lat_max": 27, "lon_min": 82, "lon_max": 90},
    {"name": "North-East India", "lat_min": 23, "lat_max": 29, "lon_min": 90, "lon_max": 97},

    # Subregions (Cities)
    {"name": "Delhi", "lat_min": 27.9, "lat_max": 29.3, "lon_min": 76.5, "lon_max": 77.8},
    {"name": "Mumbai", "lat_min": 18.5, "lat_max": 19.5, "lon_min": 72.6, "lon_max": 73.2},
    {"name": "Bengaluru", "lat_min": 12.7, "lat_max": 13.3, "lon_min": 77.3, "lon_max": 77.9},
    {"name": "Chennai", "lat_min": 12.8, "lat_max": 13.3, "lon_min": 80.0, "lon_max": 80.4},
    {"name": "Hyderabad", "lat_min": 17.0, "lat_max": 17.8, "lon_min": 78.2, "lon_max": 78.7},
    {"name": "Kolkata", "lat_min": 22.3, "lat_max": 23.1, "lon_min": 88.2, "lon_max": 88.6},
    {"name": "Ahmedabad", "lat_min": 22.9, "lat_max": 23.2, "lon_min": 72.3, "lon_max": 72.7},
]

def assign_region(lat, lon):
    if lat is None or lon is None:
        return "Unknown"
    for r in REGIONS:
        if r["lat_min"] <= lat <= r["lat_max"] and r["lon_min"] <= lon <= r["lon_max"]:
            return r["name"]
    return "Unknown"
