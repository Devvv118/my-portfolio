# Drone Security Analyst Agent

A docked drone patrols a fixed property. This system ingests its telemetry and video frames, logs what it sees, raises rule-based alerts, and indexes every frame so the owner can search history or ask questions in plain English.

## How It Works

1. **Ingest:** telemetry and frames are merged into one timeline
2. **Analyse:** each frame becomes structured detections, from a vision-language model for real video
3. **Alert:** 12 rules check for loitering, restricted zones, unknown vehicles, low battery, geofence breaches and more
4. **Index:** everything is stored in SQLite with full-text search
5. **Ask:** a LangChain agent answers questions using only the stored data

## Key Features

- **Severity-ranked alerts:** some rules escalate at night
- **Simulated live stream:** frames are processed one at a time at a fixed pace
- **Per-frame cache:** reruns do not repeat model calls
- **Honest failures:** frames that cannot be analysed are marked unprocessed, never treated as empty
- **Tunable rules:** thresholds are edited from the dashboard and re-applied to stored data
- **Works without a key:** the synthetic day, rules, search and dashboard need no API access

## Tech Stack

| Layer | Technology |
|---|---|
| Vision and agent | Gemini, LangChain |
| Video | OpenCV |
| Storage and search | SQLite (FTS5) |
| Interfaces | CLI, Streamlit |
| Testing | pytest |
