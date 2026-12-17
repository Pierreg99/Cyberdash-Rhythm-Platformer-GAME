/**
 * CYBER DASH // EXPANDED 12-SECTOR UNIVERSE (EASY, HARD & OMEGA TIERS)
 * Handcrafted, rhythmic, fair, and fully configurable tracks with procedural synthesis.
 */

import { BASE_TILE_SIZE } from '../engine/player.js';
import { OBJECT_TYPES } from '../engine/physics.js';

export const LEVELS = [
    // =========================================================================
    // TIER 1: EASY SECTORS (Entry, Rhythm & Flow / 1-2★)
    // =========================================================================
    {
        id: 1,
        tier: "EASY",
        name: "CYBER ALLEYWAY",
        subtitle: "Neon Street Run",
        desc: "Master kinetic jumps, yellow pads, jump orbs, and spacious ship flight.",
        diff: "EASY",
        stars: 1,
        length: 200,
        color: "#00f0ff",
        bg: "#050518",
        forms: ["CUBE", "SHIP"],
        audioTrack: { bpm: 128, rootFreq: 32.70, scale: "AEOLIAN" },
        data: [
            [8, 0, OBJECT_TYPES.BLOCK], [9, 0, OBJECT_TYPES.BLOCK], [10, 0, OBJECT_TYPES.BLOCK],
            [14, 0, OBJECT_TYPES.SPIKE],
            [18, 0, OBJECT_TYPES.BLOCK], [19, 0, OBJECT_TYPES.BLOCK],
            [23, 0, OBJECT_TYPES.SPIKE],
            [27, 0, OBJECT_TYPES.BLOCK], [28, 1, OBJECT_TYPES.BLOCK], [29, 2, OBJECT_TYPES.BLOCK],
            [33, 0, OBJECT_TYPES.PAD_YELLOW],
            [37, 3, OBJECT_TYPES.ORB_YELLOW],
            [38, 2, OBJECT_TYPES.CYBER_COIN, 0],
            [42, 0, OBJECT_TYPES.BLOCK], [43, 0, OBJECT_TYPES.BLOCK],
            [48, 0, OBJECT_TYPES.PORTAL_SHIP],
            [54, 2, OBJECT_TYPES.BLOCK], [60, 5, OBJECT_TYPES.BLOCK],
            [66, 1, OBJECT_TYPES.BLOCK], [72, 4, OBJECT_TYPES.BLOCK],
            [76, 5, OBJECT_TYPES.CYBER_COIN, 1],
            [80, 2, OBJECT_TYPES.BLOCK],
            [88, 0, OBJECT_TYPES.PORTAL_CUBE],
            [94, 0, OBJECT_TYPES.SPIKE],
            [98, 0, OBJECT_TYPES.PAD_PINK], [103, 3, OBJECT_TYPES.ORB_YELLOW],
            [108, 0, OBJECT_TYPES.BLOCK], [109, 1, OBJECT_TYPES.BLOCK],
            [114, 0, OBJECT_TYPES.SPIKE], [115, 0, OBJECT_TYPES.SPIKE],
            [120, 0, OBJECT_TYPES.PAD_YELLOW], [125, 4, OBJECT_TYPES.ORB_YELLOW],
            [129, 3, OBJECT_TYPES.CYBER_COIN, 2],
            [134, 0, OBJECT_TYPES.BLOCK], [135, 0, OBJECT_TYPES.BLOCK],
            [140, 0, OBJECT_TYPES.SPIKE], [145, 0, OBJECT_TYPES.PAD_YELLOW],
            [152, 0, OBJECT_TYPES.BLOCK], [153, 1, OBJECT_TYPES.BLOCK], [154, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 2,
        tier: "EASY",
        name: "CIRCUIT BREAKER",
        subtitle: "Emerald Pulse Grid",
        desc: "Relaxing rhythm jumps with pink bounce pads and smooth UFO flight.",
        diff: "EASY",
        stars: 1,
        length: 220,
        color: "#39ff14",
        bg: "#051808",
        forms: ["CUBE", "UFO"],
        audioTrack: { bpm: 132, rootFreq: 34.65, scale: "PENTATONIC" },
        data: [
            [8, 0, OBJECT_TYPES.BLOCK], [9, 0, OBJECT_TYPES.BLOCK],
            [13, 0, OBJECT_TYPES.PAD_PINK], [18, 3, OBJECT_TYPES.ORB_PINK],
            [22, 0, OBJECT_TYPES.BLOCK], [23, 1, OBJECT_TYPES.BLOCK],
            [28, 0, OBJECT_TYPES.SPIKE],
            [32, 0, OBJECT_TYPES.PAD_YELLOW], [36, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [40, 0, OBJECT_TYPES.PORTAL_UFO],
            [46, 2, OBJECT_TYPES.SAWBLADE], [52, 5, OBJECT_TYPES.SAWBLADE],
            [58, 2, OBJECT_TYPES.SAWBLADE], [64, 4, OBJECT_TYPES.CYBER_COIN, 1],
            [70, 3, OBJECT_TYPES.SAWBLADE],
            [78, 0, OBJECT_TYPES.PORTAL_CUBE],
            [84, 0, OBJECT_TYPES.PAD_PINK], [89, 3, OBJECT_TYPES.ORB_PINK],
            [94, 0, OBJECT_TYPES.BLOCK], [95, 1, OBJECT_TYPES.BLOCK],
            [100, 0, OBJECT_TYPES.SPIKE],
            [106, 0, OBJECT_TYPES.PAD_YELLOW], [112, 4, OBJECT_TYPES.ORB_YELLOW],
            [116, 3, OBJECT_TYPES.CYBER_COIN, 2],
            [122, 0, OBJECT_TYPES.BLOCK], [123, 1, OBJECT_TYPES.BLOCK], [124, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 3,
        tier: "EASY",
        name: "NEON ROOFS",
        subtitle: "Skyline Parkour",
        desc: "Gentle cruise introducing wide wave corridors and rhythmic jump pads.",
        diff: "NORMAL",
        stars: 2,
        length: 240,
        color: "#00f0ff",
        bg: "#05101a",
        forms: ["CUBE", "WAVE"],
        audioTrack: { bpm: 135, rootFreq: 32.70, scale: "DORIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [12, 0, OBJECT_TYPES.PAD_YELLOW],
            [17, 3, OBJECT_TYPES.ORB_YELLOW], [22, 0, OBJECT_TYPES.BLOCK], [23, 1, OBJECT_TYPES.BLOCK],
            [28, 0, OBJECT_TYPES.PORTAL_WAVE],
            [34, 2, OBJECT_TYPES.BLOCK], [34, 6, OBJECT_TYPES.BLOCK],
            [40, 1, OBJECT_TYPES.BLOCK], [40, 5, OBJECT_TYPES.BLOCK],
            [46, 3, OBJECT_TYPES.CYBER_COIN, 0],
            [52, 2, OBJECT_TYPES.BLOCK], [52, 6, OBJECT_TYPES.BLOCK],
            [58, 0, OBJECT_TYPES.PORTAL_CUBE],
            [64, 0, OBJECT_TYPES.PAD_PINK], [69, 3, OBJECT_TYPES.ORB_PINK],
            [74, 0, OBJECT_TYPES.SPIKE], [78, 0, OBJECT_TYPES.PAD_YELLOW],
            [83, 4, OBJECT_TYPES.ORB_YELLOW], [87, 3, OBJECT_TYPES.CYBER_COIN, 1],
            [92, 0, OBJECT_TYPES.BLOCK], [93, 1, OBJECT_TYPES.BLOCK],
            [98, 0, OBJECT_TYPES.SPIKE], [104, 0, OBJECT_TYPES.PAD_RED],
            [112, 5, OBJECT_TYPES.CYBER_COIN, 2],
            [118, 0, OBJECT_TYPES.BLOCK], [119, 1, OBJECT_TYPES.BLOCK], [120, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 4,
        tier: "EASY",
        name: "DATA SHARD",
        subtitle: "Packet Rush",
        desc: "Rhythmic double spikes, UFO aerial hops, and gravity flip pads.",
        diff: "NORMAL",
        stars: 2,
        length: 260,
        color: "#ff003c",
        bg: "#18050a",
        forms: ["CUBE", "UFO"],
        audioTrack: { bpm: 138, rootFreq: 36.71, scale: "PHRYGIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [9, 0, OBJECT_TYPES.SPIKE],
            [14, 0, OBJECT_TYPES.PAD_YELLOW], [19, 4, OBJECT_TYPES.ORB_YELLOW],
            [23, 0, OBJECT_TYPES.BLOCK], [24, 1, OBJECT_TYPES.BLOCK],
            [29, 0, OBJECT_TYPES.SPEED_2X],
            [33, 0, OBJECT_TYPES.PAD_PINK], [38, 3, OBJECT_TYPES.ORB_PINK],
            [41, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [44, 0, OBJECT_TYPES.BLOCK], [45, 0, OBJECT_TYPES.BLOCK],
            [50, 0, OBJECT_TYPES.PAD_BLUE_GRAV], [55, 3, OBJECT_TYPES.ORB_BLUE_GRAV],
            [60, 0, OBJECT_TYPES.BLOCK], [61, 1, OBJECT_TYPES.BLOCK],
            [66, 0, OBJECT_TYPES.SPIKE], [70, 0, OBJECT_TYPES.PAD_YELLOW],
            [74, 2, OBJECT_TYPES.CYBER_COIN, 1],
            [80, 0, OBJECT_TYPES.PORTAL_UFO],
            [86, 2, OBJECT_TYPES.SAWBLADE], [92, 5, OBJECT_TYPES.SAWBLADE],
            [98, 2, OBJECT_TYPES.SAWBLADE], [104, 4, OBJECT_TYPES.CYBER_COIN, 2],
            [110, 3, OBJECT_TYPES.SAWBLADE],
            [118, 0, OBJECT_TYPES.SPEED_1X], [120, 0, OBJECT_TYPES.PORTAL_CUBE],
            [126, 0, OBJECT_TYPES.PAD_RED], [134, 5, OBJECT_TYPES.ORB_RED],
            [142, 0, OBJECT_TYPES.BLOCK], [143, 0, OBJECT_TYPES.BLOCK],
            [148, 0, OBJECT_TYPES.SPIKE], [149, 0, OBJECT_TYPES.SPIKE],
            [155, 0, OBJECT_TYPES.PAD_YELLOW],
            [162, 0, OBJECT_TYPES.BLOCK], [163, 1, OBJECT_TYPES.BLOCK], [164, 2, OBJECT_TYPES.BLOCK]
        ]
    },

    // =========================================================================
    // TIER 2: HARD SECTORS (Velocity, Precision & Modifiers / 3-4★)
    // =========================================================================
    {
        id: 5,
        tier: "HARD",
        name: "GRID OVERLOAD",
        subtitle: "Violet Highway",
        desc: "High-speed Wave diagonal corridors and mini size portals.",
        diff: "HARD",
        stars: 3,
        length: 320,
        color: "#b026ff",
        bg: "#120520",
        forms: ["CUBE", "WAVE", "SHIP"],
        audioTrack: { bpm: 144, rootFreq: 41.20, scale: "DORIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [12, 0, OBJECT_TYPES.PAD_YELLOW],
            [17, 4, OBJECT_TYPES.ORB_PINK], [21, 2, OBJECT_TYPES.ORB_YELLOW],
            [26, 0, OBJECT_TYPES.BLOCK], [27, 1, OBJECT_TYPES.BLOCK],
            [33, 0, OBJECT_TYPES.PORTAL_WAVE],
            [38, 2, OBJECT_TYPES.BLOCK], [38, 5, OBJECT_TYPES.BLOCK],
            [44, 1, OBJECT_TYPES.BLOCK], [44, 4, OBJECT_TYPES.BLOCK],
            [49, 3, OBJECT_TYPES.CYBER_COIN, 0],
            [54, 2, OBJECT_TYPES.SAWBLADE], [60, 5, OBJECT_TYPES.SAWBLADE],
            [66, 2, OBJECT_TYPES.SAWBLADE],
            [72, 0, OBJECT_TYPES.PORTAL_MINI],
            [77, 2, OBJECT_TYPES.BLOCK], [77, 6, OBJECT_TYPES.BLOCK],
            [82, 1, OBJECT_TYPES.BLOCK], [82, 5, OBJECT_TYPES.BLOCK],
            [87, 3, OBJECT_TYPES.CYBER_COIN, 1],
            [92, 0, OBJECT_TYPES.PORTAL_GROWTH],
            [98, 0, OBJECT_TYPES.PORTAL_CUBE],
            [104, 0, OBJECT_TYPES.PAD_BLUE_GRAV], [110, 4, OBJECT_TYPES.ORB_GREEN_GRAV],
            [116, 0, OBJECT_TYPES.BLOCK], [117, 0, OBJECT_TYPES.BLOCK],
            [123, 0, OBJECT_TYPES.PAD_YELLOW], [128, 4, OBJECT_TYPES.ORB_YELLOW],
            [134, 3, OBJECT_TYPES.CYBER_COIN, 2],
            [140, 0, OBJECT_TYPES.BLOCK], [141, 1, OBJECT_TYPES.BLOCK], [142, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 6,
        tier: "HARD",
        name: "MATRIX CORTEX",
        subtitle: "Toxic Core Sync",
        desc: "Ball mode gravity switches and 3x hyper speed reaction sequences.",
        diff: "HARD",
        stars: 3,
        length: 340,
        color: "#39ff14",
        bg: "#051808",
        forms: ["CUBE", "BALL", "ROBOT"],
        audioTrack: { bpm: 150, rootFreq: 49.00, scale: "PENTATONIC" },
        data: [
            [8, 0, OBJECT_TYPES.PAD_YELLOW], [13, 4, OBJECT_TYPES.ORB_PINK],
            [17, 2, OBJECT_TYPES.ORB_BLACK_SLAM], [19, 0, OBJECT_TYPES.PAD_RED],
            [25, 5, OBJECT_TYPES.CYBER_COIN, 0],
            [29, 0, OBJECT_TYPES.BLOCK], [30, 1, OBJECT_TYPES.BLOCK],
            [36, 0, OBJECT_TYPES.PORTAL_BALL],
            [41, 0, OBJECT_TYPES.SPIKE], [44, 3, OBJECT_TYPES.BLOCK],
            [49, 0, OBJECT_TYPES.SPIKE], [53, 4, OBJECT_TYPES.BLOCK],
            [58, 0, OBJECT_TYPES.SPIKE], [62, 3, OBJECT_TYPES.BLOCK],
            [67, 2, OBJECT_TYPES.CYBER_COIN, 1],
            [74, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [80, 0, OBJECT_TYPES.SPIKE], [81, 0, OBJECT_TYPES.SPIKE],
            [86, 0, OBJECT_TYPES.BLOCK], [87, 1, OBJECT_TYPES.BLOCK], [88, 2, OBJECT_TYPES.BLOCK],
            [94, 0, OBJECT_TYPES.SPIKE], [95, 0, OBJECT_TYPES.SPIKE],
            [101, 4, OBJECT_TYPES.CYBER_COIN, 2],
            [108, 0, OBJECT_TYPES.PAD_YELLOW], [114, 0, OBJECT_TYPES.PORTAL_CUBE],
            [120, 0, OBJECT_TYPES.PAD_YELLOW], [125, 4, OBJECT_TYPES.ORB_RED],
            [132, 0, OBJECT_TYPES.BLOCK], [133, 1, OBJECT_TYPES.BLOCK], [134, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 7,
        tier: "HARD",
        name: "CHROME PEAK",
        subtitle: "Electromagnetic Climb",
        desc: "Precision Robot booster jumps and rapid mid-air gravity switches.",
        diff: "HARDER",
        stars: 4,
        length: 360,
        color: "#ff7700",
        bg: "#180c04",
        forms: ["CUBE", "ROBOT", "BALL"],
        audioTrack: { bpm: 154, rootFreq: 38.89, scale: "AEOLIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [11, 0, OBJECT_TYPES.PAD_RED],
            [18, 4, OBJECT_TYPES.ORB_BLUE_GRAV], [23, 2, OBJECT_TYPES.ORB_GREEN_GRAV],
            [27, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [32, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [38, 0, OBJECT_TYPES.SPIKE], [39, 0, OBJECT_TYPES.SPIKE],
            [44, 0, OBJECT_TYPES.BLOCK], [45, 1, OBJECT_TYPES.BLOCK], [46, 2, OBJECT_TYPES.BLOCK],
            [52, 0, OBJECT_TYPES.SPIKE], [53, 0, OBJECT_TYPES.SPIKE], [54, 0, OBJECT_TYPES.SPIKE],
            [60, 4, OBJECT_TYPES.CYBER_COIN, 1],
            [66, 0, OBJECT_TYPES.PORTAL_BALL],
            [71, 0, OBJECT_TYPES.SPIKE], [74, 3, OBJECT_TYPES.BLOCK],
            [78, 0, OBJECT_TYPES.SPIKE], [82, 4, OBJECT_TYPES.BLOCK],
            [88, 0, OBJECT_TYPES.PORTAL_CUBE],
            [94, 0, OBJECT_TYPES.PAD_BLUE_GRAV], [99, 4, OBJECT_TYPES.ORB_YELLOW],
            [104, 3, OBJECT_TYPES.CYBER_COIN, 2],
            [110, 0, OBJECT_TYPES.BLOCK], [111, 1, OBJECT_TYPES.BLOCK], [112, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 8,
        tier: "HARD",
        name: "SYNTHRUN",
        subtitle: "Turbo Laser Grid",
        desc: "3x Hyper speed rush through sawblade tunnels and mini wave mazes.",
        diff: "HARDER",
        stars: 4,
        length: 380,
        color: "#ff00b7",
        bg: "#180414",
        forms: ["CUBE", "WAVE", "SHIP"],
        audioTrack: { bpm: 158, rootFreq: 43.65, scale: "DORIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPEED_3X], [10, 0, OBJECT_TYPES.PAD_YELLOW],
            [15, 3, OBJECT_TYPES.ORB_PINK], [19, 0, OBJECT_TYPES.BLOCK], [20, 1, OBJECT_TYPES.BLOCK],
            [26, 0, OBJECT_TYPES.PORTAL_WAVE],
            [31, 2, OBJECT_TYPES.SAWBLADE], [36, 5, OBJECT_TYPES.SAWBLADE],
            [41, 1, OBJECT_TYPES.SAWBLADE], [46, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [51, 2, OBJECT_TYPES.SAWBLADE], [56, 5, OBJECT_TYPES.SAWBLADE],
            [62, 0, OBJECT_TYPES.PORTAL_SHIP],
            [68, 2, OBJECT_TYPES.SAWBLADE], [74, 5, OBJECT_TYPES.SAWBLADE],
            [80, 1, OBJECT_TYPES.CYBER_COIN, 1], [86, 4, OBJECT_TYPES.SAWBLADE],
            [94, 0, OBJECT_TYPES.SPEED_1X], [96, 0, OBJECT_TYPES.PORTAL_CUBE],
            [102, 0, OBJECT_TYPES.PAD_RED], [110, 5, OBJECT_TYPES.ORB_RED],
            [115, 3, OBJECT_TYPES.CYBER_COIN, 2],
            [122, 0, OBJECT_TYPES.BLOCK], [123, 1, OBJECT_TYPES.BLOCK], [124, 2, OBJECT_TYPES.BLOCK]
        ]
    },

    // =========================================================================
    // TIER 3: OMEGA SECTORS (Demon & Extreme Mastery / 5-7★)
    // =========================================================================
    {
        id: 9,
        tier: "OMEGA",
        name: "PLASMA SPIRE",
        subtitle: "Conquer The Core",
        desc: "Rapid vehicle switching, precision wave angles, and dual gravity arcs.",
        diff: "INSANE",
        stars: 5,
        length: 440,
        color: "#ffd700",
        bg: "#181404",
        forms: ["CUBE", "WAVE", "BALL", "ROBOT"],
        audioTrack: { bpm: 162, rootFreq: 32.70, scale: "HARMONIC_MIN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [10, 0, OBJECT_TYPES.PAD_RED],
            [18, 5, OBJECT_TYPES.ORB_BLUE_GRAV], [23, 2, OBJECT_TYPES.ORB_GREEN_GRAV],
            [28, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [32, 0, OBJECT_TYPES.BLOCK], [33, 1, OBJECT_TYPES.BLOCK],
            [39, 0, OBJECT_TYPES.PORTAL_WAVE],
            [44, 2, OBJECT_TYPES.BLOCK], [44, 5, OBJECT_TYPES.BLOCK],
            [50, 1, OBJECT_TYPES.BLOCK], [50, 4, OBJECT_TYPES.BLOCK],
            [56, 3, OBJECT_TYPES.SAWBLADE], [62, 2, OBJECT_TYPES.SAWBLADE],
            [67, 4, OBJECT_TYPES.CYBER_COIN, 1],
            [74, 0, OBJECT_TYPES.PORTAL_BALL],
            [79, 0, OBJECT_TYPES.SPIKE], [82, 3, OBJECT_TYPES.BLOCK],
            [86, 0, OBJECT_TYPES.SPIKE], [90, 4, OBJECT_TYPES.BLOCK],
            [97, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [103, 0, OBJECT_TYPES.SPIKE], [104, 0, OBJECT_TYPES.SPIKE],
            [110, 0, OBJECT_TYPES.BLOCK], [111, 1, OBJECT_TYPES.BLOCK],
            [117, 4, OBJECT_TYPES.CYBER_COIN, 2],
            [124, 0, OBJECT_TYPES.PORTAL_CUBE],
            [130, 0, OBJECT_TYPES.PAD_YELLOW], [136, 4, OBJECT_TYPES.ORB_YELLOW],
            [144, 0, OBJECT_TYPES.BLOCK], [145, 1, OBJECT_TYPES.BLOCK], [146, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 10,
        tier: "OMEGA",
        name: "CHAOS NODE",
        subtitle: "The Apex Nexus",
        desc: "All 6 vehicle forms converge in the ultimate 170 BPM kinetic trial.",
        diff: "DEMON",
        stars: 5,
        length: 500,
        color: "#ff003c",
        bg: "#050005",
        forms: ["CUBE", "SHIP", "UFO", "WAVE", "BALL", "ROBOT"],
        audioTrack: { bpm: 170, rootFreq: 36.71, scale: "PHRYGIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [9, 0, OBJECT_TYPES.SPIKE],
            [13, 0, OBJECT_TYPES.PAD_YELLOW], [17, 4, OBJECT_TYPES.ORB_PINK],
            [21, 2, OBJECT_TYPES.ORB_BLUE_GRAV], [25, 3, OBJECT_TYPES.ORB_GREEN_GRAV],
            [29, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [35, 0, OBJECT_TYPES.PORTAL_WAVE],
            [40, 2, OBJECT_TYPES.SAWBLADE], [45, 5, OBJECT_TYPES.SAWBLADE],
            [50, 1, OBJECT_TYPES.SAWBLADE], [55, 4, OBJECT_TYPES.SAWBLADE],
            [60, 3, OBJECT_TYPES.CYBER_COIN, 1],
            [67, 0, OBJECT_TYPES.PORTAL_BALL],
            [72, 0, OBJECT_TYPES.SPIKE], [75, 3, OBJECT_TYPES.BLOCK],
            [79, 0, OBJECT_TYPES.SPIKE], [83, 4, OBJECT_TYPES.BLOCK],
            [90, 0, OBJECT_TYPES.PORTAL_UFO],
            [96, 2, OBJECT_TYPES.SAWBLADE], [101, 5, OBJECT_TYPES.SAWBLADE],
            [108, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [114, 0, OBJECT_TYPES.SPIKE], [115, 0, OBJECT_TYPES.SPIKE],
            [120, 0, OBJECT_TYPES.BLOCK], [121, 1, OBJECT_TYPES.BLOCK],
            [127, 4, OBJECT_TYPES.CYBER_COIN, 2],
            [134, 0, OBJECT_TYPES.PORTAL_SHIP],
            [140, 2, OBJECT_TYPES.SAWBLADE], [146, 5, OBJECT_TYPES.SAWBLADE],
            [152, 1, OBJECT_TYPES.SAWBLADE],
            [160, 0, OBJECT_TYPES.PORTAL_CUBE],
            [165, 0, OBJECT_TYPES.PAD_RED], [173, 6, OBJECT_TYPES.ORB_RED],
            [180, 0, OBJECT_TYPES.BLOCK], [181, 1, OBJECT_TYPES.BLOCK], [182, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 11,
        tier: "OMEGA",
        name: "VOID REACTOR",
        subtitle: "Event Horizon Burn",
        desc: "Relentless 4x Ludicrous speed test with black smash orbs and mini wave.",
        diff: "DEMON",
        stars: 5,
        length: 520,
        color: "#ffd700",
        bg: "#000000",
        forms: ["CUBE", "WAVE", "BALL", "SHIP"],
        audioTrack: { bpm: 175, rootFreq: 32.70, scale: "HARMONIC_MIN" },
        data: [
            [8, 0, OBJECT_TYPES.SPEED_4X],
            [11, 0, OBJECT_TYPES.PAD_YELLOW], [15, 3, OBJECT_TYPES.ORB_BLACK_SLAM],
            [18, 0, OBJECT_TYPES.PAD_RED], [25, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [30, 0, OBJECT_TYPES.PORTAL_WAVE], [31, 0, OBJECT_TYPES.PORTAL_MINI],
            [36, 2, OBJECT_TYPES.SAWBLADE], [41, 5, OBJECT_TYPES.SAWBLADE],
            [46, 1, OBJECT_TYPES.SAWBLADE], [51, 4, OBJECT_TYPES.CYBER_COIN, 1],
            [56, 2, OBJECT_TYPES.SAWBLADE],
            [64, 0, OBJECT_TYPES.PORTAL_GROWTH], [65, 0, OBJECT_TYPES.PORTAL_BALL],
            [70, 0, OBJECT_TYPES.SPIKE], [73, 3, OBJECT_TYPES.BLOCK],
            [77, 0, OBJECT_TYPES.SPIKE], [81, 4, OBJECT_TYPES.BLOCK],
            [88, 0, OBJECT_TYPES.PORTAL_SHIP],
            [94, 2, OBJECT_TYPES.SAWBLADE], [100, 5, OBJECT_TYPES.SAWBLADE],
            [106, 1, OBJECT_TYPES.CYBER_COIN, 2],
            [114, 0, OBJECT_TYPES.SPEED_1X], [116, 0, OBJECT_TYPES.PORTAL_CUBE],
            [122, 0, OBJECT_TYPES.PAD_RED], [130, 5, OBJECT_TYPES.ORB_RED],
            [138, 0, OBJECT_TYPES.BLOCK], [139, 1, OBJECT_TYPES.BLOCK], [140, 2, OBJECT_TYPES.BLOCK]
        ]
    },
    {
        id: 12,
        tier: "OMEGA",
        name: "QUANTUM CORE",
        subtitle: "Core Meltdown // Apex",
        desc: "The absolute pinnacle of kinetic reflexes at 180 BPM across all dimensions.",
        diff: "DEMON",
        stars: 5,
        length: 560,
        color: "#b026ff",
        bg: "#050010",
        forms: ["CUBE", "SHIP", "UFO", "WAVE", "BALL", "ROBOT"],
        audioTrack: { bpm: 180, rootFreq: 36.71, scale: "PHRYGIAN" },
        data: [
            [8, 0, OBJECT_TYPES.SPIKE], [10, 0, OBJECT_TYPES.PAD_RED],
            [16, 5, OBJECT_TYPES.ORB_RED], [21, 3, OBJECT_TYPES.ORB_BLUE_GRAV],
            [26, 4, OBJECT_TYPES.CYBER_COIN, 0],
            [32, 0, OBJECT_TYPES.SPEED_3X], [34, 0, OBJECT_TYPES.PORTAL_WAVE],
            [39, 2, OBJECT_TYPES.SAWBLADE], [44, 5, OBJECT_TYPES.SAWBLADE],
            [49, 1, OBJECT_TYPES.SAWBLADE], [54, 4, OBJECT_TYPES.SAWBLADE],
            [60, 0, OBJECT_TYPES.PORTAL_BALL],
            [65, 0, OBJECT_TYPES.SPIKE], [68, 3, OBJECT_TYPES.BLOCK],
            [72, 0, OBJECT_TYPES.SPIKE], [76, 4, OBJECT_TYPES.CYBER_COIN, 1],
            [82, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [88, 0, OBJECT_TYPES.SPIKE], [89, 0, OBJECT_TYPES.SPIKE],
            [94, 0, OBJECT_TYPES.BLOCK], [95, 1, OBJECT_TYPES.BLOCK],
            [101, 0, OBJECT_TYPES.PORTAL_SHIP],
            [107, 2, OBJECT_TYPES.SAWBLADE], [113, 5, OBJECT_TYPES.SAWBLADE],
            [119, 1, OBJECT_TYPES.CYBER_COIN, 2],
            [127, 0, OBJECT_TYPES.SPEED_1X], [129, 0, OBJECT_TYPES.PORTAL_CUBE],
            [135, 0, OBJECT_TYPES.PAD_RED], [143, 6, OBJECT_TYPES.ORB_RED],
            [150, 0, OBJECT_TYPES.BLOCK], [151, 1, OBJECT_TYPES.BLOCK], [152, 2, OBJECT_TYPES.BLOCK], [153, 3, OBJECT_TYPES.BLOCK]
        ]
    },

    // =========================================================================
    // TIER 4: CRYO SECTORS (Ice & Freeze Mechanics / Special Challenge)
    // =========================================================================
    {
        id: 13,
        tier: "CRYO",
        name: "CRYO GENESIS",
        subtitle: "The First Frost",
        desc: "Learn the freeze orb and glide across slippery ice blocks in sub-zero corridors.",
        diff: "EASY",
        stars: 2,
        length: 250,
        color: "#a8eeff",
        bg: "#020812",
        forms: ["CUBE", "SHIP"],
        audioTrack: { bpm: 126, rootFreq: 32.70, scale: "AEOLIAN" },
        data: [
            [8, 0, OBJECT_TYPES.ICE_BLOCK], [9, 0, OBJECT_TYPES.ICE_BLOCK], [10, 0, OBJECT_TYPES.ICE_BLOCK],
            [14, 0, OBJECT_TYPES.ICE_SPIKE],
            [18, 0, OBJECT_TYPES.ICE_BLOCK], [19, 0, OBJECT_TYPES.ICE_BLOCK],
            [22, 3, OBJECT_TYPES.ORB_FREEZE],
            [26, 0, OBJECT_TYPES.ICE_BLOCK], [27, 1, OBJECT_TYPES.ICE_BLOCK],
            [32, 3, OBJECT_TYPES.ICE_CRYSTAL, 0],
            [36, 0, OBJECT_TYPES.PAD_ICE],
            [41, 3, OBJECT_TYPES.ORB_FREEZE],
            [46, 0, OBJECT_TYPES.ICE_BLOCK], [47, 0, OBJECT_TYPES.ICE_BLOCK],
            [52, 0, OBJECT_TYPES.PORTAL_SHIP],
            [58, 2, OBJECT_TYPES.ICE_BLOCK], [62, 5, OBJECT_TYPES.ICE_BLOCK],
            [67, 1, OBJECT_TYPES.ICE_BLOCK], [72, 4, OBJECT_TYPES.ICE_BLOCK],
            [76, 5, OBJECT_TYPES.ICE_CRYSTAL, 1],
            [80, 2, OBJECT_TYPES.ICE_BLOCK],
            [88, 0, OBJECT_TYPES.PORTAL_CUBE],
            [94, 0, OBJECT_TYPES.ICE_SPIKE],
            [98, 0, OBJECT_TYPES.PAD_ICE], [103, 3, OBJECT_TYPES.ORB_FREEZE],
            [108, 0, OBJECT_TYPES.ICE_BLOCK], [109, 1, OBJECT_TYPES.ICE_BLOCK],
            [114, 0, OBJECT_TYPES.ICE_SPIKE], [115, 0, OBJECT_TYPES.ICE_SPIKE],
            [120, 0, OBJECT_TYPES.PAD_YELLOW], [125, 4, OBJECT_TYPES.ORB_YELLOW],
            [129, 3, OBJECT_TYPES.ICE_CRYSTAL, 2],
            [134, 0, OBJECT_TYPES.ICE_BLOCK], [135, 0, OBJECT_TYPES.ICE_BLOCK],
            [140, 0, OBJECT_TYPES.ICE_SPIKE], [145, 0, OBJECT_TYPES.PAD_ICE],
            [152, 0, OBJECT_TYPES.ICE_BLOCK], [153, 1, OBJECT_TYPES.ICE_BLOCK], [154, 2, OBJECT_TYPES.ICE_BLOCK]
        ]
    },
    {
        id: 14,
        tier: "CRYO",
        name: "GLACIER PATH",
        subtitle: "Blizzard Protocol",
        desc: "Navigate freeze zones and ice spikes in UFO mode through crystalline corridors.",
        diff: "NORMAL",
        stars: 3,
        length: 300,
        color: "#60c8e8",
        bg: "#010a10",
        forms: ["CUBE", "UFO", "WAVE"],
        audioTrack: { bpm: 132, rootFreq: 34.65, scale: "DORIAN" },
        data: [
            [8, 0, OBJECT_TYPES.ICE_BLOCK], [9, 0, OBJECT_TYPES.ICE_BLOCK],
            [13, 0, OBJECT_TYPES.PAD_ICE], [18, 3, OBJECT_TYPES.ORB_FREEZE],
            [22, 0, OBJECT_TYPES.ICE_BLOCK], [23, 1, OBJECT_TYPES.ICE_BLOCK],
            [28, 0, OBJECT_TYPES.ICE_SPIKE],
            [32, 0, OBJECT_TYPES.FREEZE_ZONE],
            [36, 4, OBJECT_TYPES.ICE_CRYSTAL, 0],
            [40, 0, OBJECT_TYPES.PORTAL_UFO],
            [46, 2, OBJECT_TYPES.SAWBLADE], [52, 5, OBJECT_TYPES.SAWBLADE],
            [58, 2, OBJECT_TYPES.ICE_BLOCK], [64, 4, OBJECT_TYPES.ICE_CRYSTAL, 1],
            [70, 3, OBJECT_TYPES.SAWBLADE],
            [78, 0, OBJECT_TYPES.PORTAL_CUBE],
            [84, 0, OBJECT_TYPES.PAD_ICE], [89, 3, OBJECT_TYPES.ORB_FREEZE],
            [94, 0, OBJECT_TYPES.ICE_BLOCK], [95, 1, OBJECT_TYPES.ICE_BLOCK],
            [100, 0, OBJECT_TYPES.FREEZE_ZONE],
            [106, 0, OBJECT_TYPES.PORTAL_WAVE],
            [112, 2, OBJECT_TYPES.ICE_BLOCK], [112, 6, OBJECT_TYPES.ICE_BLOCK],
            [118, 1, OBJECT_TYPES.ICE_BLOCK], [118, 5, OBJECT_TYPES.ICE_BLOCK],
            [124, 3, OBJECT_TYPES.ICE_CRYSTAL, 2],
            [130, 0, OBJECT_TYPES.PORTAL_CUBE],
            [136, 0, OBJECT_TYPES.PAD_YELLOW], [142, 4, OBJECT_TYPES.ORB_YELLOW],
            [148, 0, OBJECT_TYPES.ICE_BLOCK], [149, 1, OBJECT_TYPES.ICE_BLOCK], [150, 2, OBJECT_TYPES.ICE_BLOCK]
        ]
    },
    {
        id: 15,
        tier: "CRYO",
        name: "ICE CACHE",
        subtitle: "Sub-Zero Reactor",
        desc: "High-speed ice wave run with frozen sawblades and cascading freeze orbs.",
        diff: "HARD",
        stars: 5,
        length: 380,
        color: "#00d4ff",
        bg: "#010810",
        forms: ["CUBE", "WAVE", "BALL"],
        audioTrack: { bpm: 148, rootFreq: 38.89, scale: "HARMONIC_MIN" },
        data: [
            [8, 0, OBJECT_TYPES.ICE_SPIKE], [12, 0, OBJECT_TYPES.PAD_ICE],
            [17, 3, OBJECT_TYPES.ORB_FREEZE], [22, 0, OBJECT_TYPES.ICE_BLOCK], [23, 1, OBJECT_TYPES.ICE_BLOCK],
            [28, 0, OBJECT_TYPES.PORTAL_WAVE],
            [34, 2, OBJECT_TYPES.ICE_BLOCK], [34, 6, OBJECT_TYPES.ICE_BLOCK],
            [40, 1, OBJECT_TYPES.ICE_BLOCK], [40, 5, OBJECT_TYPES.ICE_BLOCK],
            [46, 3, OBJECT_TYPES.ICE_CRYSTAL, 0],
            [52, 2, OBJECT_TYPES.SAWBLADE], [52, 6, OBJECT_TYPES.SAWBLADE],
            [58, 0, OBJECT_TYPES.PORTAL_BALL],
            [64, 0, OBJECT_TYPES.ICE_SPIKE], [67, 3, OBJECT_TYPES.ICE_BLOCK],
            [71, 0, OBJECT_TYPES.ICE_SPIKE], [75, 4, OBJECT_TYPES.ICE_BLOCK],
            [82, 0, OBJECT_TYPES.PORTAL_CUBE],
            [88, 0, OBJECT_TYPES.FREEZE_ZONE],
            [94, 0, OBJECT_TYPES.PAD_ICE], [99, 3, OBJECT_TYPES.ORB_FREEZE],
            [104, 3, OBJECT_TYPES.ICE_CRYSTAL, 1],
            [110, 0, OBJECT_TYPES.PORTAL_WAVE],
            [116, 2, OBJECT_TYPES.ICE_BLOCK], [116, 5, OBJECT_TYPES.SAWBLADE],
            [122, 1, OBJECT_TYPES.SAWBLADE], [128, 4, OBJECT_TYPES.ICE_CRYSTAL, 2],
            [134, 0, OBJECT_TYPES.PORTAL_CUBE],
            [140, 0, OBJECT_TYPES.PAD_RED], [146, 5, OBJECT_TYPES.ORB_RED],
            [152, 0, OBJECT_TYPES.ICE_BLOCK], [153, 1, OBJECT_TYPES.ICE_BLOCK], [154, 2, OBJECT_TYPES.ICE_BLOCK]
        ]
    },
    {
        id: 16,
        tier: "CRYO",
        name: "CRYO CHAMBER",
        subtitle: "The Eternal Frost // CRYO APEX",
        desc: "The ultimate cryo challenge: all forms, all freeze mechanics, 165 BPM chaos.",
        diff: "DEMON",
        stars: 5,
        length: 540,
        color: "#ffffff",
        bg: "#000508",
        forms: ["CUBE", "SHIP", "UFO", "WAVE", "BALL", "ROBOT"],
        audioTrack: { bpm: 165, rootFreq: 32.70, scale: "HARMONIC_MIN" },
        data: [
            [8, 0, OBJECT_TYPES.ICE_SPIKE], [10, 0, OBJECT_TYPES.PAD_ICE],
            [16, 5, OBJECT_TYPES.ORB_FREEZE], [21, 3, OBJECT_TYPES.ORB_BLUE_GRAV],
            [26, 4, OBJECT_TYPES.ICE_CRYSTAL, 0],
            [32, 0, OBJECT_TYPES.SPEED_2X], [34, 0, OBJECT_TYPES.PORTAL_WAVE],
            [39, 2, OBJECT_TYPES.ICE_BLOCK], [39, 5, OBJECT_TYPES.ICE_BLOCK],
            [45, 1, OBJECT_TYPES.SAWBLADE], [50, 4, OBJECT_TYPES.SAWBLADE],
            [56, 3, OBJECT_TYPES.FREEZE_ZONE],
            [62, 0, OBJECT_TYPES.PORTAL_BALL],
            [67, 0, OBJECT_TYPES.ICE_SPIKE], [70, 3, OBJECT_TYPES.ICE_BLOCK],
            [74, 0, OBJECT_TYPES.ICE_SPIKE], [78, 4, OBJECT_TYPES.ICE_BLOCK],
            [85, 0, OBJECT_TYPES.PORTAL_ROBOT],
            [91, 0, OBJECT_TYPES.ICE_SPIKE], [92, 0, OBJECT_TYPES.ICE_SPIKE],
            [97, 0, OBJECT_TYPES.ICE_BLOCK], [98, 1, OBJECT_TYPES.ICE_BLOCK],
            [104, 4, OBJECT_TYPES.ICE_CRYSTAL, 1],
            [111, 0, OBJECT_TYPES.PORTAL_SHIP],
            [117, 2, OBJECT_TYPES.SAWBLADE], [123, 5, OBJECT_TYPES.SAWBLADE],
            [129, 0, OBJECT_TYPES.FREEZE_ZONE],
            [135, 0, OBJECT_TYPES.SPEED_1X], [137, 0, OBJECT_TYPES.PORTAL_CUBE],
            [143, 0, OBJECT_TYPES.PAD_ICE], [150, 3, OBJECT_TYPES.ORB_FREEZE],
            [157, 3, OBJECT_TYPES.ICE_CRYSTAL, 2],
            [163, 0, OBJECT_TYPES.ICE_BLOCK], [164, 1, OBJECT_TYPES.ICE_BLOCK], [165, 2, OBJECT_TYPES.ICE_BLOCK], [166, 3, OBJECT_TYPES.ICE_BLOCK]
        ]
    }
];

/**
 * Draw Level Map Objects — Enhanced with full ice/freeze assets and improved graphics
 */
export function drawLevelMap(ctx, levelData, camX, groundY, levelColor = '#00f0ff') {
    const TS = BASE_TILE_SIZE;
    const screenWidth = ctx.canvas.width / (ctx.getTransform().a || 1); // world units
    const now = Date.now() * 0.005;

    for (let i = 0; i < levelData.length; i++) {
        const obj = levelData[i];
        const ox = obj[0] * TS - camX;

        if (ox > screenWidth + TS * 2) break;
        if (ox < -TS * 2) continue;

        const oy = groundY - (obj[1] + 1) * TS;
        const type = obj[2];

        ctx.save();

        // ── BLOCK ─────────────────────────────────────────────────────────────
        if (type === OBJECT_TYPES.BLOCK) {
            const grad = ctx.createLinearGradient(ox, oy, ox, oy + TS);
            grad.addColorStop(0, '#12121e');
            grad.addColorStop(1, '#0a0a14');
            ctx.fillStyle = grad;
            ctx.fillRect(ox, oy, TS, TS);

            ctx.strokeStyle = levelColor;
            ctx.lineWidth = 2;
            ctx.shadowBlur = 10;
            ctx.shadowColor = levelColor;
            ctx.strokeRect(ox + 1, oy + 1, TS - 2, TS - 2);

            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            ctx.strokeRect(ox + 6, oy + 6, TS - 12, TS - 12);

            ctx.fillStyle = levelColor;
            ctx.globalAlpha = 0.5;
            [[ox+4,oy+4],[ox+TS-4,oy+4],[ox+4,oy+TS-4],[ox+TS-4,oy+TS-4]].forEach(([rx,ry]) => {
                ctx.beginPath(); ctx.arc(rx, ry, 2, 0, Math.PI*2); ctx.fill();
            });
            ctx.globalAlpha = 1;

        // ── HALF BLOCK ────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.HALF_BLOCK) {
            const halfH = TS * 0.5;
            const hoy = oy + halfH;
            ctx.fillStyle = '#0a0a14';
            ctx.strokeStyle = levelColor;
            ctx.lineWidth = 2;
            ctx.shadowBlur = 6;
            ctx.shadowColor = levelColor;
            ctx.fillRect(ox, hoy, TS, halfH);
            ctx.strokeRect(ox + 1, hoy + 1, TS - 2, halfH - 2);

        // ── SPIKE ─────────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.SPIKE) {
            ctx.shadowBlur = 18;
            ctx.shadowColor = '#ff003c';
            const spikeGrad = ctx.createLinearGradient(ox + TS/2, oy, ox + TS/2, oy + TS);
            spikeGrad.addColorStop(0, '#ff003c');
            spikeGrad.addColorStop(1, '#880022');
            ctx.fillStyle = spikeGrad;
            ctx.beginPath();
            ctx.moveTo(ox, oy + TS);
            ctx.lineTo(ox + TS / 2, oy);
            ctx.lineTo(ox + TS, oy + TS);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#ff6680';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#ff003c';
            ctx.beginPath();
            ctx.arc(ox + TS/2, oy + 3, 2, 0, Math.PI*2);
            ctx.fill();

        // ── SAWBLADE ──────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.SAWBLADE) {
            const scx = ox + TS / 2;
            const scy = oy + TS / 2;
            const r = TS * 0.55;
            ctx.translate(scx, scy);
            ctx.rotate(now * 3);
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff003c';
            const sawGrad = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r);
            sawGrad.addColorStop(0, '#ff2244');
            sawGrad.addColorStop(1, '#cc0022');
            ctx.fillStyle = sawGrad;
            ctx.beginPath();
            const teeth = 10;
            for (let t = 0; t < teeth * 2; t++) {
                const angle = (t * Math.PI) / teeth;
                const radius = t % 2 === 0 ? r : r * 0.62;
                const tx = Math.cos(angle) * radius;
                const ty = Math.sin(angle) * radius;
                if (t === 0) ctx.moveTo(tx, ty);
                else ctx.lineTo(tx, ty);
            }
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#050508';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ff4466';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.1, 0, Math.PI * 2);
            ctx.fill();

        // ── JUMP PADS ─────────────────────────────────────────────────────────
        } else if (
            type === OBJECT_TYPES.PAD_YELLOW || type === OBJECT_TYPES.PAD_PINK ||
            type === OBJECT_TYPES.PAD_RED || type === OBJECT_TYPES.PAD_BLUE_GRAV
        ) {
            let padColor = '#ffd700';
            if (type === OBJECT_TYPES.PAD_PINK) padColor = '#ff00b7';
            else if (type === OBJECT_TYPES.PAD_RED) padColor = '#ff003c';
            else if (type === OBJECT_TYPES.PAD_BLUE_GRAV) padColor = '#00f0ff';
            const bounce = Math.abs(Math.sin(now * 4)) * 3;
            ctx.shadowBlur = 16;
            ctx.shadowColor = padColor;
            ctx.fillStyle = padColor;
            ctx.fillRect(ox + 3, oy + TS - 10, TS - 6, 10);
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            ctx.moveTo(ox + TS/2, oy + TS - 20 - bounce);
            ctx.lineTo(ox + TS/2 - 7, oy + TS - 12);
            ctx.lineTo(ox + TS/2 + 7, oy + TS - 12);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 0.6;
            ctx.fillRect(ox + 8, oy + TS - 9, TS - 16, 2);
            ctx.globalAlpha = 1;

        // ── JUMP ORBS ─────────────────────────────────────────────────────────
        } else if (
            type === OBJECT_TYPES.ORB_YELLOW || type === OBJECT_TYPES.ORB_PINK ||
            type === OBJECT_TYPES.ORB_RED || type === OBJECT_TYPES.ORB_BLUE_GRAV ||
            type === OBJECT_TYPES.ORB_GREEN_GRAV || type === OBJECT_TYPES.ORB_BLACK_SLAM
        ) {
            let orbColor = '#ffd700';
            if (type === OBJECT_TYPES.ORB_PINK) orbColor = '#ff00b7';
            else if (type === OBJECT_TYPES.ORB_RED) orbColor = '#ff003c';
            else if (type === OBJECT_TYPES.ORB_BLUE_GRAV) orbColor = '#00f0ff';
            else if (type === OBJECT_TYPES.ORB_GREEN_GRAV) orbColor = '#39ff14';
            else if (type === OBJECT_TYPES.ORB_BLACK_SLAM) orbColor = '#6644aa';
            const pulse = Math.sin(now * 2.5) * 3;
            const orbR = 13 + pulse;
            ctx.shadowBlur = 24;
            ctx.shadowColor = orbColor;
            ctx.strokeStyle = orbColor;
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.4 + Math.sin(now * 3) * 0.2;
            ctx.beginPath();
            ctx.arc(ox + TS/2, oy + TS/2, orbR + 8, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
            const orbGrad = ctx.createRadialGradient(ox + TS/2 - 4, oy + TS/2 - 4, 2, ox + TS/2, oy + TS/2, orbR);
            orbGrad.addColorStop(0, '#ffffff');
            orbGrad.addColorStop(0.3, orbColor);
            orbGrad.addColorStop(1, orbColor + '88');
            ctx.fillStyle = orbGrad;
            ctx.beginPath();
            ctx.arc(ox + TS/2, oy + TS/2, orbR, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.beginPath();
            ctx.arc(ox + TS/2 - 4, oy + TS/2 - 4, orbR * 0.35, 0, Math.PI * 2);
            ctx.fill();

        // ── PORTALS ───────────────────────────────────────────────────────────
        } else if (
            (type >= OBJECT_TYPES.PORTAL_SHIP && type <= OBJECT_TYPES.PORTAL_GRAV_INVERT) ||
            type === OBJECT_TYPES.PORTAL_MINI || type === OBJECT_TYPES.PORTAL_GROWTH
        ) {
            let portalColor = '#00f0ff';
            let label = 'CUBE';
            if (type === OBJECT_TYPES.PORTAL_SHIP) { portalColor = '#ff003c'; label = 'SHIP'; }
            else if (type === OBJECT_TYPES.PORTAL_UFO) { portalColor = '#ffd700'; label = 'UFO'; }
            else if (type === OBJECT_TYPES.PORTAL_WAVE) { portalColor = '#00f0ff'; label = 'WAVE'; }
            else if (type === OBJECT_TYPES.PORTAL_BALL) { portalColor = '#ff7700'; label = 'BALL'; }
            else if (type === OBJECT_TYPES.PORTAL_ROBOT) { portalColor = '#39ff14'; label = 'ROBOT'; }
            else if (type === OBJECT_TYPES.PORTAL_GRAV_INVERT) { portalColor = '#b026ff'; label = 'INV-G'; }
            else if (type === OBJECT_TYPES.PORTAL_GRAV_NORMAL) { portalColor = '#ffd700'; label = 'NORM-G'; }
            else if (type === OBJECT_TYPES.PORTAL_MINI) { portalColor = '#ff00b7'; label = 'MINI'; }
            else if (type === OBJECT_TYPES.PORTAL_GROWTH) { portalColor = '#39ff14'; label = 'MEGA'; }
            const pAlpha = 0.3 + Math.sin(now * 2) * 0.15;
            const pH = TS * 2.5;
            const pX = ox + TS * 0.15;
            const pY = oy - TS * 1.5;
            const pW = TS * 0.7;
            ctx.fillStyle = portalColor;
            ctx.globalAlpha = pAlpha;
            ctx.fillRect(pX, pY, pW, pH);
            ctx.globalAlpha = 1;
            ctx.strokeStyle = portalColor;
            ctx.lineWidth = 3;
            ctx.shadowBlur = 28;
            ctx.shadowColor = portalColor;
            ctx.strokeRect(pX, pY, pW, pH);
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            const scanY = pY + ((now * 40) % pH);
            ctx.beginPath();
            ctx.moveTo(pX, scanY);
            ctx.lineTo(pX + pW, scanY);
            ctx.stroke();
            ctx.font = 'bold 8px "Courier New", monospace';
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 6;
            ctx.shadowColor = portalColor;
            ctx.textAlign = 'center';
            ctx.fillText(label, ox + TS / 2, pY - 4);

        // ── SPEED GATES ───────────────────────────────────────────────────────
        } else if (type >= OBJECT_TYPES.SPEED_05X && type <= OBJECT_TYPES.SPEED_4X) {
            let speedColor = '#00f0ff';
            let speedLabel = '1X';
            if (type === OBJECT_TYPES.SPEED_05X) { speedColor = '#ff7700'; speedLabel = '0.5X'; }
            else if (type === OBJECT_TYPES.SPEED_2X) { speedColor = '#39ff14'; speedLabel = '2X'; }
            else if (type === OBJECT_TYPES.SPEED_3X) { speedColor = '#b026ff'; speedLabel = '3X'; }
            else if (type === OBJECT_TYPES.SPEED_4X) { speedColor = '#ff003c'; speedLabel = '4X'; }
            ctx.shadowBlur = 22;
            ctx.shadowColor = speedColor;
            ctx.strokeStyle = speedColor;
            ctx.lineWidth = 3;
            for (let ai = 0; ai < 3; ai++) {
                const xOff = ai * (TS * 0.22);
                ctx.globalAlpha = 1 - ai * 0.25;
                ctx.beginPath();
                ctx.moveTo(ox + 4 + xOff, oy - TS * 0.3);
                ctx.lineTo(ox + TS * 0.5 + xOff, oy + TS * 0.5);
                ctx.lineTo(ox + 4 + xOff, oy + TS * 1.3);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
            ctx.font = 'bold 10px "Courier New", monospace';
            ctx.fillStyle = speedColor;
            ctx.textAlign = 'center';
            ctx.fillText(speedLabel, ox + TS / 2, oy - TS * 0.6);

        // ── CYBER COIN ────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.CYBER_COIN) {
            ctx.translate(ox + TS / 2, oy + TS / 2);
            ctx.rotate(now * 2.2);
            ctx.shadowBlur = 24;
            ctx.shadowColor = '#ffd700';
            ctx.strokeStyle = '#ffee44';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.5 + Math.sin(now * 3) * 0.3;
            ctx.beginPath();
            ctx.arc(0, 0, 20, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
            const coinGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, 16);
            coinGrad.addColorStop(0, '#fff4a0');
            coinGrad.addColorStop(0.5, '#ffd700');
            coinGrad.addColorStop(1, '#cc9900');
            ctx.fillStyle = coinGrad;
            ctx.beginPath();
            ctx.moveTo(0, -16); ctx.lineTo(16, 0); ctx.lineTo(0, 16); ctx.lineTo(-16, 0);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#050508';
            ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffd700';
            ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();

        // ═══════════════════════════════════════════════════════════════
        // ICE & FREEZE ASSETS
        // ═══════════════════════════════════════════════════════════════

        // ═══════════════════════════════════════════════════════════════
        // ICE & FREEZE ASSETS (MATCHING SCREENSHOT 2)
        // ═══════════════════════════════════════════════════════════════

        // ── ICE BLOCK ─────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.ICE_BLOCK) {
            // Dark rocky / cyber base (Screenshot 2)
            const baseGrad = ctx.createLinearGradient(ox, oy, ox, oy + TS);
            baseGrad.addColorStop(0, '#132033');
            baseGrad.addColorStop(0.55, '#0a1522');
            baseGrad.addColorStop(1, '#050d16');
            ctx.fillStyle = baseGrad;
            ctx.fillRect(ox, oy, TS, TS);

            // Thick translucent ice cap on top
            const iceCap = ctx.createLinearGradient(ox, oy, ox, oy + TS * 0.55);
            iceCap.addColorStop(0, 'rgba(210, 245, 255, 0.55)');
            iceCap.addColorStop(0.35, 'rgba(120, 210, 240, 0.35)');
            iceCap.addColorStop(1, 'rgba(40, 120, 170, 0.12)');
            ctx.fillStyle = iceCap;
            ctx.fillRect(ox + 1, oy + 1, TS - 2, TS * 0.48);

            // Bright neon cyan top edge glow
            ctx.shadowBlur = 18;
            ctx.shadowColor = '#00f0ff';
            ctx.strokeStyle = '#c8f8ff';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(ox + 1, oy + 2);
            ctx.lineTo(ox + TS - 1, oy + 2);
            ctx.stroke();

            // Crystalline luminous frost border
            ctx.strokeStyle = '#a8eeff';
            ctx.lineWidth = 1.5;
            ctx.shadowBlur = 14;
            ctx.shadowColor = '#00d4ff';
            ctx.strokeRect(ox + 1, oy + 1, TS - 2, TS - 2);

            // Detailed Frost Crack Lattice
            ctx.strokeStyle = 'rgba(200, 245, 255, 0.55)';
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.moveTo(ox + TS * 0.12, oy + 3);
            ctx.lineTo(ox + TS * 0.32, oy + TS * 0.32);
            ctx.lineTo(ox + TS * 0.52, oy + TS * 0.18);
            ctx.lineTo(ox + TS * 0.88, oy + 3);
            ctx.moveTo(ox + TS * 0.32, oy + TS * 0.32);
            ctx.lineTo(ox + TS * 0.48, oy + TS * 0.62);
            ctx.lineTo(ox + TS * 0.22, oy + TS * 0.88);
            ctx.lineTo(ox + TS * 0.08, oy + TS - 2);
            ctx.moveTo(ox + TS * 0.48, oy + TS * 0.62);
            ctx.lineTo(ox + TS * 0.72, oy + TS * 0.68);
            ctx.lineTo(ox + TS * 0.92, oy + TS - 2);
            ctx.moveTo(ox + TS * 0.72, oy + TS * 0.68);
            ctx.lineTo(ox + TS - 2, oy + TS * 0.42);
            ctx.stroke();

            // Soft snow highlight band
            ctx.fillStyle = 'rgba(245, 252, 255, 0.55)';
            ctx.fillRect(ox + 3, oy + 3, TS - 6, 5);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.fillRect(ox + 4, oy + 8, TS - 8, 2);

            // Longer hanging icicles
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#60c8e8';
            const iceTips = [
                [ox + 5, 11], [ox + 14, 16], [ox + 24, 13], [ox + 33, 9]
            ];
            for (const [ix, ih] of iceTips) {
                const ig = ctx.createLinearGradient(ix, oy + TS, ix, oy + TS + ih);
                ig.addColorStop(0, 'rgba(200, 245, 255, 0.85)');
                ig.addColorStop(1, 'rgba(80, 180, 220, 0.15)');
                ctx.fillStyle = ig;
                ctx.beginPath();
                ctx.moveTo(ix, oy + TS);
                ctx.lineTo(ix + 4, oy + TS + ih);
                ctx.lineTo(ix + 8, oy + TS);
                ctx.closePath();
                ctx.fill();
            }
            ctx.shadowBlur = 0;

        // ── ICE SPIKE ─────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.ICE_SPIKE) {
            ctx.shadowBlur = 22;
            ctx.shadowColor = '#00d4ff';

            // Multi-faceted 3D crystal spike body (Image 2)
            const sx = ox + TS / 2;
            const sy = oy;

            // Main Gradient Fill
            const iceSpGrad = ctx.createLinearGradient(sx, sy, sx, sy + TS);
            iceSpGrad.addColorStop(0, '#ffffff');
            iceSpGrad.addColorStop(0.2, '#c8f8ff');
            iceSpGrad.addColorStop(0.6, '#40b8e8');
            iceSpGrad.addColorStop(1, '#0c3048');
            ctx.fillStyle = iceSpGrad;

            ctx.beginPath();
            ctx.moveTo(ox, oy + TS);
            ctx.lineTo(sx, sy);
            ctx.lineTo(ox + TS, oy + TS);
            ctx.closePath();
            ctx.fill();

            // Left Shaded Facet
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.beginPath();
            ctx.moveTo(ox, oy + TS);
            ctx.lineTo(sx, sy);
            ctx.lineTo(sx, oy + TS);
            ctx.closePath();
            ctx.fill();

            // Right Shadow Facet
            ctx.fillStyle = 'rgba(0, 40, 80, 0.3)';
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(ox + TS, oy + TS);
            ctx.lineTo(sx, oy + TS);
            ctx.closePath();
            ctx.fill();

            // Outer Neon Border
            ctx.strokeStyle = 'rgba(220, 250, 255, 0.9)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Center Facet Ridge Line
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx, oy + TS);
            ctx.stroke();

            // Tip Star Glint Sparkle (4-point cross)
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ffffff';
            ctx.beginPath();
            ctx.arc(sx, sy + 2, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(sx - 5, sy + 2); ctx.lineTo(sx + 5, sy + 2);
            ctx.moveTo(sx, sy - 3); ctx.lineTo(sx, sy + 7);
            ctx.stroke();

        // ── ORB FREEZE (MATCHING SCREENSHOT 2) ────────────────────────────────
        } else if (type === OBJECT_TYPES.ORB_FREEZE) {
            const fpulse = Math.sin(now * 2) * 2;
            const forbR = 15 + fpulse;
            const fcx = ox + TS / 2;
            const fcy = oy + TS / 2;
            ctx.translate(fcx, fcy);

            // Radiant Outer Glow Rings & Pulsing Aura
            ctx.shadowBlur = 32;
            ctx.shadowColor = '#00f0ff';
            ctx.strokeStyle = '#00f0ff';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.5 + Math.sin(now * 3) * 0.25;
            ctx.beginPath(); ctx.arc(0, 0, forbR + 8, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;

            // Core Radiant Sphere
            const freezeGrad = ctx.createRadialGradient(-3, -3, 2, 0, 0, forbR);
            freezeGrad.addColorStop(0, '#ffffff');
            freezeGrad.addColorStop(0.35, '#a8eeff');
            freezeGrad.addColorStop(0.8, '#00b4e6');
            freezeGrad.addColorStop(1, '#005588cc');
            ctx.fillStyle = freezeGrad;
            ctx.beginPath(); ctx.arc(0, 0, forbR, 0, Math.PI * 2); ctx.fill();

            // Rotating 6-Branched Vector Snowflake Inside Orb
            ctx.rotate(now * 0.6);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.8;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffffff';
            for (let arm = 0; arm < 6; arm++) {
                const a = (arm / 6) * Math.PI * 2;
                const c = Math.cos(a), s = Math.sin(a);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(c * (forbR - 3), s * (forbR - 3));
                ctx.stroke();

                // Branch Spurs
                const bx = c * (forbR * 0.55), by = s * (forbR * 0.55);
                const pa = a + Math.PI / 2;
                const sw = 3.5;
                ctx.beginPath();
                ctx.moveTo(bx - Math.cos(pa) * sw, by - Math.sin(pa) * sw);
                ctx.lineTo(bx + Math.cos(pa) * sw, by + Math.sin(pa) * sw);
                ctx.stroke();
            }
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();

            // 4 Orbiting Crystal Spark Particles with Trail Arcs (Image 2)
            ctx.rotate(-now * 1.8);
            for (let p = 0; p < 4; p++) {
                const pa = (p / 4) * Math.PI * 2;
                const px = Math.cos(pa) * (forbR + 13);
                const py = Math.sin(pa) * (forbR + 13);
                ctx.fillStyle = p % 2 === 0 ? '#00f0ff' : '#ff77ff';
                ctx.shadowColor = ctx.fillStyle;
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fill();
            }

        // ── PAD ICE ───────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.PAD_ICE) {
            const ibounce = Math.abs(Math.sin(now * 3)) * 2;
            ctx.shadowBlur = 18;
            ctx.shadowColor = '#00d4ff';
            const icePadGrad = ctx.createLinearGradient(ox, oy + TS - 10, ox, oy + TS);
            icePadGrad.addColorStop(0, '#60c8e8');
            icePadGrad.addColorStop(1, '#0088aa');
            ctx.fillStyle = icePadGrad;
            ctx.fillRect(ox + 3, oy + TS - 10, TS - 6, 10);
            ctx.fillStyle = 'rgba(200, 248, 255, 0.7)';
            ctx.fillRect(ox + 6, oy + TS - 9, TS - 12, 3);
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            ctx.moveTo(ox + TS/2, oy + TS - 20 - ibounce);
            ctx.lineTo(ox + TS/2 - 6, oy + TS - 12);
            ctx.lineTo(ox + TS/2 + 6, oy + TS - 12);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;

        // ── FREEZE ZONE ───────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.FREEZE_ZONE) {
            const fzAlpha = 0.16 + Math.sin(now * 1.5) * 0.08;
            const fzH = TS * 3;
            ctx.fillStyle = '#00d4ff';
            ctx.globalAlpha = fzAlpha;
            ctx.fillRect(ox, oy - TS * 2, TS, fzH);
            ctx.globalAlpha = 1;
            ctx.strokeStyle = '#a8eeff';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([6, 4]);
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00d4ff';
            ctx.strokeRect(ox, oy - TS * 2, TS, fzH);
            ctx.setLineDash([]);

            // Draw crisp vector snowflake icons inside freeze zone
            const drawZoneSnowflake = (cx, cy, scale, rot) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(rot);
                ctx.strokeStyle = '#a8eeff';
                ctx.lineWidth = 1.2;
                ctx.shadowBlur = 8;
                ctx.shadowColor = '#00d4ff';
                const rad = 7 * scale;
                for (let a = 0; a < 6; a++) {
                    const ang = (a / 6) * Math.PI * 2;
                    const c = Math.cos(ang), s = Math.sin(ang);
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(c * rad, s * rad);
                    ctx.stroke();
                    // Cross branches
                    const bx = c * (rad * 0.6), by = s * (rad * 0.6);
                    const pa = ang + Math.PI / 2;
                    ctx.beginPath();
                    ctx.moveTo(bx - Math.cos(pa) * 2.5 * scale, by - Math.sin(pa) * 2.5 * scale);
                    ctx.lineTo(bx + Math.cos(pa) * 2.5 * scale, by + Math.sin(pa) * 2.5 * scale);
                    ctx.stroke();
                }
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(0, 0, 1.5 * scale, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            };

            ctx.globalAlpha = 0.6 + Math.sin(now * 2 + 1) * 0.25;
            drawZoneSnowflake(ox + TS / 2, oy + TS * 0.8, 1.0, now * 0.6);
            ctx.globalAlpha = 0.45 + Math.sin(now * 1.5) * 0.2;
            drawZoneSnowflake(ox + TS / 2, oy - TS * 0.6, 0.75, -now * 0.8);
            ctx.globalAlpha = 1;

        // ── ICE CRYSTAL (MATCHING SCREENSHOT 2) ───────────────────────────────
        } else if (type === OBJECT_TYPES.ICE_CRYSTAL) {
            ctx.translate(ox + TS / 2, oy + TS / 2);
            ctx.rotate(now * 1.2);
            ctx.shadowBlur = 28;
            ctx.shadowColor = '#00d4ff';

            // Outer Orbit Glow Ring
            ctx.strokeStyle = '#60c8e8';
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = 0.45 + Math.sin(now * 2) * 0.25;
            ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;

            // 3D Faceted Isometric Hexagonal Body (Image 2)
            const r = 14;
            const crystalGrad = ctx.createRadialGradient(-3, -3, 2, 0, 0, r);
            crystalGrad.addColorStop(0, '#ffffff');
            crystalGrad.addColorStop(0.4, '#a8eeff');
            crystalGrad.addColorStop(0.85, '#0099dd');
            crystalGrad.addColorStop(1, '#004477');
            ctx.fillStyle = crystalGrad;

            ctx.beginPath();
            for (let a = 0; a < 6; a++) {
                const ang = (a / 6) * Math.PI * 2 - Math.PI / 6;
                const x = Math.cos(ang) * r;
                const y = Math.sin(ang) * r;
                if (a === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();

            // Inner Crystal Facet Ridge Lines
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = 1.2;
            for (let a = 0; a < 6; a++) {
                const ang = (a / 6) * Math.PI * 2 - Math.PI / 6;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
                ctx.stroke();
            }

            // Outer Glint Border
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Orbiting Mini Sparkles
            for (let s = 0; s < 2; s++) {
                const sa = -now * 3 + (s * Math.PI);
                const sx = Math.cos(sa) * (r + 7);
                const sy = Math.sin(sa) * (r + 7);
                ctx.fillStyle = s === 0 ? '#00f0ff' : '#ff77ff';
                ctx.shadowColor = ctx.fillStyle;
                ctx.shadowBlur = 6;
                ctx.beginPath();
                ctx.arc(sx, sy, 2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = crystalGrad;
            ctx.beginPath();
            for (let h = 0; h < 6; h++) {
                const ha = (h / 6) * Math.PI * 2 - Math.PI / 6;
                const hx = Math.cos(ha) * 15;
                const hy = Math.sin(ha) * 15;
                if (h === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.fill();
            // Hexagon facet lines
            ctx.strokeStyle = 'rgba(255,255,255,0.5)';
            ctx.lineWidth = 1;
            for (let h = 0; h < 6; h++) {
                const ha = (h / 6) * Math.PI * 2 - Math.PI / 6;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(ha) * 15, Math.sin(ha) * 15);
                ctx.stroke();
            }
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 16;
            ctx.shadowColor = '#a8eeff';
            ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();

        // ── BOOST PAD ────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.BOOST_PAD) {
            const bFlash = Math.abs(Math.sin(now * 5));
            ctx.shadowBlur = 18;
            ctx.shadowColor = '#ff7700';
            ctx.fillStyle = `rgba(255, ${Math.floor(100 + bFlash * 80)}, 0, 1)`;
            ctx.fillRect(ox + 3, oy + TS - 10, TS - 6, 10);
            ctx.fillStyle = '#fff';
            ctx.globalAlpha = 0.8;
            ctx.beginPath();
            ctx.moveTo(ox + TS*0.35, oy + TS - 22);
            ctx.lineTo(ox + TS*0.5, oy + TS - 12);
            ctx.lineTo(ox + TS*0.65, oy + TS - 22);
            ctx.fill();
            ctx.globalAlpha = 1;

        // ── DASH RING ────────────────────────────────────────────────────────
        } else if (type === OBJECT_TYPES.DASH_RING) {
            const drPulse = Math.sin(now * 3) * 3;
            ctx.translate(ox + TS/2, oy + TS/2);
            ctx.rotate(now * 2);
            ctx.shadowBlur = 22;
            ctx.shadowColor = '#00f0ff';
            ctx.strokeStyle = '#00f0ff';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 0, 14 + drPulse, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(0, 0, 8 + drPulse * 0.5, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#00f0ff';
            ctx.beginPath();
            ctx.moveTo(-8, -4); ctx.lineTo(4, 0); ctx.lineTo(-8, 4);
            ctx.closePath(); ctx.fill();
        }

        ctx.restore();
    }
}
