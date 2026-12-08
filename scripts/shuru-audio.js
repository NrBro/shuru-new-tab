/*
 * Shuru New Tab 3.0 - Procedural Ambient Focus Soundscapes
 * 100% offline Web Audio API synthesizer (zero external audio files).
 * Channels: rain, brown, ocean, wind, cafe, binaural.
 * Licensed under GNU General Public License v3.0 (GPL-3.0)
 */

(() => {
    "use strict";

    const STORAGE_KEY = "shuruAudioState";

    const CHANNELS = ["rain", "brown", "ocean", "wind", "cafe", "binaural"];

    const PRESETS = {
        monsoon: { rain: 0.72, brown: 0.28, ocean: 0, wind: 0.24, cafe: 0, binaural: 0 },
        deepWork: { rain: 0.25, brown: 0.45, ocean: 0, wind: 0, cafe: 0, binaural: 0.35 },
        nightStudy: { rain: 0.45, brown: 0, ocean: 0, wind: 0.15, cafe: 0.38, binaural: 0 },
        oceanCalm: { rain: 0, brown: 0.15, ocean: 0.75, wind: 0.25, cafe: 0, binaural: 0 }
    };

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                const levels = {};
                CHANNELS.forEach(ch => {
                    const v = Number(parsed?.levels?.[ch]);
                    levels[ch] = Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
                });
                const master = Number(parsed?.master);
                return {
                    levels,
                    master: Number.isFinite(master) ? Math.min(1, Math.max(0, master)) : 0.7,
                    autoWithTimer: Boolean(parsed?.autoWithTimer)
                };
            }
        } catch { /* ignore */ }
        return {
            levels: { ...PRESETS.monsoon },
            master: 0.7,
            autoWithTimer: false
        };
    }

    let state = loadState();
    let playing = false;
    let ctx = null;
    let masterGain = null;
    let nodes = {};
    const listeners = new Set();

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch { /* ignore */ }
    }

    function emit() {
        const snapshot = getState();
        listeners.forEach(fn => {
            try { fn(snapshot); } catch { /* ignore */ }
        });
    }

    function createNoiseBuffer(audioCtx, type = "white", seconds = 4) {
        const length = audioCtx.sampleRate * seconds;
        const buffer = audioCtx.createBuffer(2, length, audioCtx.sampleRate);
        for (let c = 0; c < 2; c++) {
            const data = buffer.getChannelData(c);
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            let lastOut = 0;
            for (let i = 0; i < length; i++) {
                const white = Math.random() * 2 - 1;
                if (type === "pink") {
                    b0 = 0.99886 * b0 + white * 0.0555179;
                    b1 = 0.99332 * b1 + white * 0.0750759;
                    b2 = 0.96900 * b2 + white * 0.1538520;
                    b3 = 0.86650 * b3 + white * 0.3104856;
                    b4 = 0.55000 * b4 + white * 0.5329522;
                    b5 = -0.7616 * b5 - white * 0.0168980;
                    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
                    b6 = white * 0.115926;
                } else if (type === "brown") {
                    lastOut = (lastOut + 0.02 * white) / 1.02;
                    data[i] = lastOut * 2.8;
                } else {
                    data[i] = white * 0.3;
                }
            }
        }
        return buffer;
    }

    function makeLoop(audioCtx, buffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        return src;
    }

    function ensureGraph() {
        if (ctx) return true;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;

        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.connect(ctx.destination);

        const whiteBuf = createNoiseBuffer(ctx, "white", 5);
        const pinkBuf = createNoiseBuffer(ctx, "pink", 5);
        const brownBuf = createNoiseBuffer(ctx, "brown", 5);

        // 1. Rain: filtered white + pink droplets shimmer
        {
            const g = ctx.createGain();
            const src = makeLoop(ctx, pinkBuf);
            const bp = ctx.createBiquadFilter();
            bp.type = "bandpass";
            bp.frequency.value = 1400;
            bp.Q.value = 0.55;
            const hi = ctx.createBiquadFilter();
            hi.type = "highshelf";
            hi.frequency.value = 4000;
            hi.gain.value = 3;
            src.connect(bp).connect(hi).connect(g).connect(masterGain);
            src.start();
            nodes.rain = { gain: g, scale: 0.7 };
        }

        // 2. Warm Brown Noise (deep focus rumble)
        {
            const g = ctx.createGain();
            const src = makeLoop(ctx, brownBuf);
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 280;
            src.connect(lp).connect(g).connect(masterGain);
            src.start();
            nodes.brown = { gain: g, scale: 0.85 };
        }

        // 3. Ocean Waves: pink/brown modulated slowly by 0.11Hz LFO
        {
            const g = ctx.createGain();
            const swellGain = ctx.createGain();
            swellGain.gain.value = 0.55;
            const src = makeLoop(ctx, brownBuf);
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 480;

            const lfo = ctx.createOscillator();
            lfo.type = "sine";
            lfo.frequency.value = 0.11;
            const lfoDepth = ctx.createGain();
            lfoDepth.gain.value = 0.4;
            lfo.connect(lfoDepth).connect(swellGain.gain);

            const freqDepth = ctx.createGain();
            freqDepth.gain.value = 260;
            lfo.connect(freqDepth).connect(lp.frequency);

            src.connect(lp).connect(swellGain).connect(g).connect(masterGain);
            src.start();
            lfo.start();
            nodes.ocean = { gain: g, scale: 0.8 };
        }

        // 4. Forest Wind: gentle sweeping bandpass on pink noise
        {
            const g = ctx.createGain();
            const src = makeLoop(ctx, pinkBuf);
            const bp = ctx.createBiquadFilter();
            bp.type = "bandpass";
            bp.frequency.value = 520;
            bp.Q.value = 2.4;

            const lfo = ctx.createOscillator();
            lfo.type = "sine";
            lfo.frequency.value = 0.08;
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 240;
            lfo.connect(lfoGain).connect(bp.frequency);

            src.connect(bp).connect(g).connect(masterGain);
            src.start();
            lfo.start();
            nodes.wind = { gain: g, scale: 0.65 };
        }

        // 5. Café Murmur: warm mid-band textured ambient room tone
        {
            const g = ctx.createGain();
            const src = makeLoop(ctx, whiteBuf);
            const bp1 = ctx.createBiquadFilter();
            bp1.type = "bandpass";
            bp1.frequency.value = 620;
            bp1.Q.value = 1.2;
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 1600;

            const lfo = ctx.createOscillator();
            lfo.type = "triangle";
            lfo.frequency.value = 0.23;
            const mod = ctx.createGain();
            mod.gain.value = 110;
            lfo.connect(mod).connect(bp1.frequency);

            src.connect(bp1).connect(lp).connect(g).connect(masterGain);
            src.start();
            lfo.start();
            nodes.cafe = { gain: g, scale: 0.45 };
        }

        // 6. Focus Binaural Drone: 200Hz left / 240Hz right (40Hz Gamma focus beat)
        {
            const g = ctx.createGain();
            const merger = ctx.createChannelMerger(2);
            const leftOsc = ctx.createOscillator();
            const rightOsc = ctx.createOscillator();
            leftOsc.type = "sine";
            rightOsc.type = "sine";
            leftOsc.frequency.value = 200;
            rightOsc.frequency.value = 240;

            const warmPad = ctx.createOscillator();
            warmPad.type = "sine";
            warmPad.frequency.value = 100;
            const padGain = ctx.createGain();
            padGain.gain.value = 0.25;

            leftOsc.connect(merger, 0, 0);
            rightOsc.connect(merger, 0, 1);
            warmPad.connect(padGain).connect(g);
            merger.connect(g);
            g.connect(masterGain);

            leftOsc.start();
            rightOsc.start();
            warmPad.start();
            nodes.binaural = { gain: g, scale: 0.14 };
        }

        syncNodeGains(true);
        return true;
    }

    function syncNodeGains(immediate = false) {
        if (!ctx) return;
        const now = ctx.currentTime;
        CHANNELS.forEach(ch => {
            const node = nodes[ch];
            if (!node) return;
            const target = Math.pow(state.levels[ch] || 0, 1.5) * node.scale;
            node.gain.gain.cancelScheduledValues(now);
            if (immediate) node.gain.gain.setValueAtTime(target, now);
            else node.gain.gain.setTargetAtTime(target, now, 0.08);
        });
        if (masterGain) {
            const mTarget = playing ? Math.max(0.0001, Math.pow(state.master, 1.3)) : 0.0001;
            masterGain.gain.cancelScheduledValues(now);
            masterGain.gain.setTargetAtTime(mTarget, now, playing ? 0.18 : 0.12);
        }
    }

    function hasAnyActiveChannel() {
        return CHANNELS.some(ch => (state.levels[ch] || 0) > 0.01);
    }

    async function play() {
        if (!hasAnyActiveChannel()) {
            state.levels = { ...PRESETS.monsoon };
            saveState();
        }
        if (!ensureGraph()) return false;
        if (ctx.state === "suspended") {
            try { await ctx.resume(); } catch { /* ignore */ }
        }
        playing = true;
        syncNodeGains();
        emit();
        return true;
    }

    function pause() {
        playing = false;
        syncNodeGains();
        emit();
    }

    function toggle() {
        return playing ? (pause(), false) : play();
    }

    function setChannel(ch, value) {
        if (!CHANNELS.includes(ch)) return;
        const v = Math.min(1, Math.max(0, Number(value) || 0));
        state.levels[ch] = v;
        saveState();
        if (v > 0 && !playing) {
            play();
            return;
        }
        if (!hasAnyActiveChannel() && playing) {
            pause();
            return;
        }
        syncNodeGains();
        emit();
    }

    function setMaster(value) {
        state.master = Math.min(1, Math.max(0, Number(value) || 0));
        saveState();
        syncNodeGains();
        emit();
    }

    function applyPreset(name, autoStart = true) {
        const preset = PRESETS[name];
        if (!preset) return;
        state.levels = { ...preset };
        saveState();
        if (autoStart) play();
        else { syncNodeGains(); emit(); }
    }

    function setAutoWithTimer(on) {
        state.autoWithTimer = Boolean(on);
        saveState();
        emit();
    }

    function getState() {
        return {
            playing,
            master: state.master,
            autoWithTimer: state.autoWithTimer,
            levels: { ...state.levels },
            channels: CHANNELS,
            presets: Object.keys(PRESETS)
        };
    }

    function onChange(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
    }

    window.ShuruAudio = {
        CHANNELS,
        PRESETS,
        play,
        pause,
        toggle,
        setChannel,
        setMaster,
        applyPreset,
        setAutoWithTimer,
        getState,
        onChange
    };
})();
