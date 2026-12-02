// Shared timeline: read by index.html (visuals) and audio/build_audio.py (sound).
// Times in seconds. Keep JSON-compatible between the braces.
window.CUES = {
  "fps": 30,
  "duration": 60.0,
  "bpm": 96,
  "vo": {
    "v1": 1.25, "v2": 8.2, "v3": 14.85, "v4": 19.9, "v5": 22.35, "v6": 25.95,
    "v7": 30.25, "v8": 31.75, "v9": 34.45, "v10": 38.05, "v11": 41.3, "v12": 44.4,
    "v13": 48.55, "v14": 55.7
  },
  "sfx": [
    [0.0, "logo"], [1.4, "swish"], [2.6, "swell"],
    [5.0, "node"], [5.16, "node"], [5.32, "node"], [5.48, "node"], [5.64, "node"],
    [7.4, "pan"], [14.2, "morph"],
    [18.0, "click"], [18.3, "swish"],
    [21.0, "click"], [21.05, "open"], [22.3, "click"], [23.5, "click"], [23.65, "dock"],
    [25.0, "click"], [25.05, "open"], [26.0, "click"], [27.0, "click"], [27.15, "dock"],
    [28.0, "click"], [28.05, "open"], [28.6, "click"], [29.3, "click"], [29.45, "dock"],
    [30.25, "live"], [31.2, "click"], [31.25, "open"], [31.55, "assemble"], [33.7, "dive"],
    [36.6, "click"], [38.0, "click"], [39.0, "click"], [39.25, "success"],
    [40.35, "swish"], [41.1, "notify"], [43.9, "focus"], [46.45, "morph"],
    [48.85, "step"], [49.0, "trace"], [52.7, "swish"], [53.25, "swell"],
    [53.9, "node"], [54.1, "node"], [54.3, "node"], [54.5, "node"], [54.7, "node"],
    [55.0, "gather"], [56.5, "final"]
  ],
  "type": [[15.6, 16.6, 14], [22.5, 23.3, 15], [26.15, 26.8, 14], [28.7, 29.15, 24]]
};
