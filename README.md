# GeoFS Commercial Startup & Shutdown Sounds

A lightweight, plug-and-play **Tampermonkey** userscript that adds realistic Airbus PTU and Boeing hydraulic pump sounds during engine startup and shutdown in **GeoFS**.

**Free to use (MIT License) with zero setup.** All audio files are already hosted in this repository—just paste the raw script link into Tampermonkey and fly.

## Features

- **Airbus (`A220`, `A318`–`A380`):** Plays the iconic **PTU "barking"** self-test and pressure-transfer sound.
- **Boeing & Regional Jets (`707`–`787`, `Embraer`, `CRJ`):** Plays the **electric hydraulic pump whine**.
- **Smart Volume & Timing:**
  - **Engine Startup (`E`):** Plays at **100% volume** after a **2.5-second spool-up delay**.
  - **Engine Shutdown (`E`):** Plays immediately at **45% volume** (with a subtle pitch wind-down on Boeing aircraft).
- **Ground-Only Check:** Only triggers on the ground and ignores general aviation, helicopters, and military jets.

## Installation

1. Install the Tampermonkey browser extension.
2. Open the **Tampermonkey Dashboard** -> **Utilities** tab -> paste the raw script URL from this repository into **Import from URL** and click **Install**:
   `https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/geofs-commercial-hydraulics.user/main/geofs-commercial-hydraulics.user.js`
3. Open GeoFS and select any Airbus or Boeing airliner.

## How to Use

1. **Click anywhere on the GeoFS screen** after the simulator loads (required by browsers to unlock audio).
2. Press **`E`** on the ground to start or shut down your engines.

## Repository Files

- `geofs-commercial-hydraulics.user.js` — Main Tampermonkey userscript (`v1.2`)
- `audio/airbus-ptu.mp3` — Airbus PTU bark audio
- `audio/boeing-hyd.mp3` — Boeing hydraulic pump audio
- `LICENSE` — MIT License

## License

MIT License — free to use, modify, and share.
