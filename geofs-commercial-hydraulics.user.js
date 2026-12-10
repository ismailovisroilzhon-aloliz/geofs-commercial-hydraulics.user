// ==UserScript==
// @name         GeoFS Commercial Startup & Shutdown Sounds (Airbus PTU & Boeing Hydraulics)
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Adds Airbus PTU bark and Boeing hydraulic pump whine on engine startup and shutdown in GeoFS.
// @author       ismailovisroilzhon-aloliz
// @license      MIT
// @match        https://www.geo-fs.com/geofs.php*
// @match        https://geo-fs.com/geofs.php*
// @match        https://beta.geo-fs.com/geofs.php*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ==========================================
    // 1. GITHUB REPO & AUDIO CONFIGURATION
    // ==========================================
    // Replace YOUR_USERNAME and YOUR_REPO with your public GitHub repo details
    const GITHUB_BASE_URL = "https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/geofs-commercial-hydraulics.user/main/audio";

    const AUDIO_FILES = {
        airbusPTU: `${GITHUB_BASE_URL}/airbus-ptu.mp3`,
        boeingHyd: `${GITHUB_BASE_URL}/boeing-hyd.mp3`
    };

    const SETTINGS = {
        startupVolume: 0.80,    // Full volume on startup (0.0 to 1.0)
        shutdownVolume: 0.45,  // Lower volume on shutdown (0.0 to 1.0)
        startupDelayMs: 2500,  // 2.5s delay after pressing 'E' so engines start spooling first
        groundOnly: true       // Prevent triggering mid-flight on air spawns or restarts
    };

    // ==========================================
    // 2. PRELOAD AUDIO ELEMENTS
    // ==========================================
    const sounds = {
        airbus: new Audio(AUDIO_FILES.airbusPTU),
        boeing: new Audio(AUDIO_FILES.boeingHyd)
    };

    sounds.airbus.preload = "auto";
    sounds.boeing.preload = "auto";

    // ==========================================
    // 3. STATE TRACKING & HELPERS
    // ==========================================
    let wasEngineOn = null;
    let lastAircraftId = null;
    let pendingTimer = null;

    function getAircraftType() {
        if (!window.geofs || !geofs.aircraft || !geofs.aircraft.instance) return null;

        const record = geofs.aircraft.instance.aircraftRecord || {};
        const name = (record.name || "").toLowerCase();

        // Airbus commercial jets
        if (
            name.includes("airbus") ||
            /\ba3(18|19|20|21|30|40|50|80)\b/.test(name) ||
            name.includes("a220")
        ) {
            return "airbus";
        }

        // Boeing & regional commercial jets
        if (
            name.includes("boeing") ||
            /\bb?7(07|17|27|37|47|57|67|77|87)\b/.test(name) ||
            name.includes("embraer") ||
            name.includes("crj")
        ) {
            return "boeing";
        }

        return null;
    }

    function isOnGround() {
        if (!window.geofs || !geofs.animation || !geofs.animation.values) return true;
        return Boolean(geofs.animation.values.groundContact);
    }

    function triggerHydraulicSound(type, isStartup) {
        const audio = sounds[type];
        if (!audio) return;

        // Clear any pending delayed sound if user toggles 'E' quickly
        if (pendingTimer) {
            clearTimeout(pendingTimer);
            pendingTimer = null;
        }

        const playAction = () => {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = isStartup ? SETTINGS.startupVolume : SETTINGS.shutdownVolume;
            audio.playbackRate = (type === "boeing" && !isStartup) ? 0.88 : 1.0;

            audio.play().catch(err => {
                console.warn("[GeoFS Hydraulics] Click anywhere on the GeoFS screen first to enable audio:", err);
            });
        };

        // Delay startup slightly so it syncs with engine spool-up; play shutdown immediately
        if (isStartup && SETTINGS.startupDelayMs > 0) {
            pendingTimer = setTimeout(playAction, SETTINGS.startupDelayMs);
        } else {
            playAction();
        }
    }

    // ==========================================
    // 4. MAIN SIMULATION LOOP
    // ==========================================
    setInterval(() => {
        if (!window.geofs || !geofs.aircraft || !geofs.aircraft.instance) return;

        const currentId = geofs.aircraft.instance.id;
        const isEngineOn = Boolean(geofs.aircraft.instance.engine && geofs.aircraft.instance.engine.on);

        // Reset when switching planes
        if (currentId !== lastAircraftId) {
            lastAircraftId = currentId;
            wasEngineOn = isEngineOn;
            if (pendingTimer) clearTimeout(pendingTimer);
            return;
        }

        if (wasEngineOn === null) {
            wasEngineOn = isEngineOn;
            return;
        }

        // Detect 'E' key engine toggle
        if (isEngineOn !== wasEngineOn) {
            if (!SETTINGS.groundOnly || isOnGround()) {
                const type = getAircraftType();
                if (type) {
                    triggerHydraulicSound(type, isEngineOn);
                }
            }
            wasEngineOn = isEngineOn;
        }
    }, 250);
})();
