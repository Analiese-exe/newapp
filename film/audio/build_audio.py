"""Synthesise score + SFX, place narration, mix, and loudness-normalise to -14 LUFS.
Reads ../cues.js (shared with the visuals). Writes mix.wav, beats.json.
Usage: python3 build_audio.py
"""
import json, re, subprocess, os
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '..', 'cues.js')).read()
src = '\n'.join(l for l in src.splitlines() if not l.strip().startswith('//'))
CUES = json.loads(re.search(r'=\s*(\{.*\})\s*;', src, re.S).group(1))
SR = 48000; DUR = CUES['duration']; N = int(SR * DUR)
BEAT = 60 / CUES['bpm']
rng = np.random.default_rng(7)  # seeded: deterministic output
t_all = np.arange(N) / SR

def env_adsr(n, a, d, s, r):
    a, d, r = int(a * SR), int(d * SR), int(r * SR)
    e = np.full(n, s, dtype=np.float32)
    e[:a] = np.linspace(0, 1, a, endpoint=False) if a else e[:a]
    e[a:a + d] = np.linspace(1, s, max(d, 1))[:len(e[a:a + d])]
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e

def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); acc = 0.0
    # vectorised via lfilter-equivalent using cumulative trick is unstable; loop in chunks with numpy
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x).astype(np.float32)

def bandnoise(n, lo, hi):
    from scipy.signal import butter, sosfilt
    sos = butter(2, [lo, hi], btype='band', fs=SR, output='sos')
    return sosfilt(sos, rng.standard_normal(n)).astype(np.float32)

def add(buf, x, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    x = x[:len(buf) - i]
    buf[i:i + len(x)] += gain * x

def sine(f, n, ph=0):
    return np.sin(2 * np.pi * f * np.arange(n) / SR + ph).astype(np.float32)

def note(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- score ----------------
music = np.zeros((2, N), np.float32)
# chord plan (midi), 2 bars each = 8 beats = 5.0 s
CH = [[50, 57, 62, 66, 69, 76], [47, 54, 62, 66, 69, 74], [43, 55, 62, 66, 71, 74], [45, 57, 61, 64, 69, 76]]
def intensity(t):
    pts = [(0, .35), (7.2, .45), (8.6, .7), (21, .8), (30.5, .9), (34, .95), (47, .85), (52.8, .55), (55.0, .3), (56.5, 1.0), (60, .9)]
    xs, ys = zip(*pts); return np.interp(t, xs, ys)
inten = intensity(t_all).astype(np.float32)
pad = np.zeros((2, N), np.float32)
seg = 5.0
for k in range(int(DUR / seg) + 1):
    start = k * seg; n = int((seg + 2.0) * SR)
    if start >= DUR: break
    chord = CH[k % 4] if start < 55 else CH[0]
    e = env_adsr(n, 1.2, 0.5, 0.8, 1.8)
    for ch in (0, 1):
        s = np.zeros(n, np.float32)
        for j, m in enumerate(chord):
            f = note(m) * (1 + (0.0018 if ch else -0.0018) * (1 + j % 2))
            s += (0.55 / (1 + j * .35)) * (np.sin(2 * np.pi * f * np.arange(n) / SR) + .25 * np.sin(4 * np.pi * f * np.arange(n) / SR + 1.3))
        s = onepole_lp(s, 1400) * e
        add(pad[ch], s, start, 0.06)
music += pad
# sub pulse on beats (from the events onward), soft
for b in np.arange(0, DUR, BEAT):
    if 7.5 <= b < 53.0 or b >= 56.5 and b < 57.0:
        n = int(0.45 * SR); f = 46 * np.exp(-np.arange(n) / SR * 6)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.exp(-np.arange(n) / SR * 9)
        for ch in (0, 1): add(music[ch], x, b, 0.16 if (round(b / BEAT) % 2 == 0) else 0.09)
# arpeggio plucks (8ths) from the goal onwards
arp = [74, 78, 81, 76, 74, 81, 78, 76]
for i, b in enumerate(np.arange(15.0, 52.5, BEAT / 2)):
    m = arp[i % 8] - (0 if int(b / 5) % 4 in (0, 3) else 2)
    n = int(0.5 * SR); x = (sine(note(m), n) + .3 * sine(note(m) * 2, n)) * np.exp(-np.arange(n) / SR * 9)
    pan = 0.5 + 0.35 * np.sin(i * 0.9)
    add(music[0], x, b, 0.018 * (1 - pan) * 2); add(music[1], x, b, 0.018 * pan * 2)
# light shaker on offbeats in the product section
for b in np.arange(21.0 + BEAT / 2, 47.0, BEAT):
    n = int(0.07 * SR); x = bandnoise(n, 6000, 12000) * np.exp(-np.arange(n) / SR * 60)
    for ch in (0, 1): add(music[ch], x, b, 0.035)
music *= inten

# ---------------- sfx ----------------
sfx = np.zeros((2, N), np.float32)
def S_click():
    n = int(.03 * SR); return (bandnoise(n, 2500, 7000) * .5 + sine(1900, n) * .4) * np.exp(-np.arange(n) / SR * 160)
def S_key():
    n = int(.025 * SR); return bandnoise(n, 3000, 9000) * np.exp(-np.arange(n) / SR * 220) * (0.6 + 0.4 * rng.random())
def S_whoosh(d, lo, hi, rise=True):
    n = int(d * SR); x = bandnoise(n, lo, hi); e = np.sin(np.linspace(0, np.pi, n)) ** (1.5 if rise else 2)
    return x * e
def S_bell(fs, d=1.6, dec=2.5):
    n = int(d * SR); x = sum(sine(f, n) * (0.6 ** i) for i, f in enumerate(fs)); return x * np.exp(-np.arange(n) / SR * dec)
def S_swell(d=2.4):
    n = int(d * SR); x = bandnoise(n, 300, 3000) * np.linspace(0, 1, n) ** 2 * .6
    tone = sine(note(62), n) * .3 + sine(note(69), n) * .2
    return (x + tone * np.linspace(0, 1, n) ** 1.5) * np.minimum(1, (n - np.arange(n)) / (0.25 * SR))
def S_thump():
    n = int(.25 * SR); f = 120 * np.exp(-np.arange(n) / SR * 18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.exp(-np.arange(n) / SR * 22) + S_click()[:n].tolist() and np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.exp(-np.arange(n) / SR * 22)
node_notes = [74, 76, 78, 81, 86]; ni = [0]
def ov(x, y, at):
    i = int(at * SR); m = min(len(y), len(x) - i)
    if m > 0: x[i:i + m] += y[:m]
def place(kind, at):
    G = {'click': .32, 'swish': .22, 'swell': .2, 'node': .16, 'pan': .2, 'morph': .2, 'open': .14, 'dock': .3, 'live': .2,
         'assemble': .22, 'dive': .24, 'success': .2, 'notify': .16, 'focus': .14, 'step': .16, 'trace': .1, 'gather': .2, 'final': .42, 'logo': .2}
    g = G.get(kind, .2)
    if kind == 'click': x = S_click()
    elif kind == 'swish': x = S_whoosh(.45, 800, 5000)
    elif kind == 'pan': x = S_whoosh(1.5, 200, 2500)
    elif kind == 'morph': x = S_whoosh(.9, 300, 4000)
    elif kind == 'dive': x = S_whoosh(.8, 400, 8000)
    elif kind == 'swell': x = S_swell()
    elif kind == 'gather': x = S_swell(1.5)[::-1].copy()
    elif kind == 'logo': x = S_bell([note(74), note(81), note(86)], 2.5, 1.6)
    elif kind == 'node':
        m = node_notes[ni[0] % 5]; ni[0] += 1; x = S_bell([note(m), note(m) * 2.01], .9, 5)
    elif kind == 'open': x = S_whoosh(.18, 1500, 6000)
    elif kind == 'dock':
        n = int(.3 * SR); f = 140 * np.exp(-np.arange(n) / SR * 16)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.exp(-np.arange(n) / SR * 20); x[:len(S_click())] += S_click() * .5
    elif kind in ('live', 'success'): x = S_bell([note(81), note(85), note(88)], 1.4, 3.2); ov(x, S_bell([note(86)], 1.2, 3.5) * .8, .11)
    elif kind == 'notify': x = S_bell([note(83)], .5, 9); ov(x, S_bell([note(88)], .4, 9), .09)
    elif kind == 'assemble':
        n = int(1.1 * SR); x = np.zeros(n, np.float32)
        for k in range(26):
            ov(x, S_bell([2000 + 90 * k], .05, 80) * .5, (k / 26) ** 1.1 * .95)
    elif kind == 'focus': x = S_whoosh(.7, 150, 900) * .8
    elif kind == 'step': x = S_bell([note(86)], .3, 12)
    elif kind == 'trace':
        n = int(.85 * SR); f = np.linspace(note(81), note(88), n); x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.sin(np.linspace(0, np.pi, n)) * .5
    elif kind == 'final':
        n = int(3.4 * SR); f = 60 * np.exp(-np.arange(n) / SR * 3)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * np.exp(-np.arange(n) / SR * 2.5) * .9
        x += S_bell([note(62), note(69), note(74), note(78), note(81)], 3.4, 1.1) * .45
    else: return
    for ch, pn in ((0, .5), (1, .5)): add(sfx[ch], x.astype(np.float32), at, g)
for at, kind in CUES['sfx']:
    # snap rhythmic hits to the beat grid when within 60 ms
    if kind in ('node', 'live', 'success', 'final', 'logo'):
        q = round(at / (BEAT / 2)) * (BEAT / 2)
        if abs(q - at) <= 0.06: at = q
    place(kind, at)
for a, b, n in CUES['type']:
    for k in range(n): add(sfx[0], S_key(), a + (b - a) * (k + .5) / n, .18); add(sfx[1], S_key(), a + (b - a) * (k + .5) / n, .18)

# simple room reverb on music+sfx
def reverb(x, d=1.4, wet=.18):
    n = int(d * SR); ir = rng.standard_normal(n).astype(np.float32) * np.exp(-np.arange(n) / SR * 4.2); ir /= np.abs(ir).sum() / 6
    from scipy.signal import fftconvolve
    return x + wet * fftconvolve(x, ir)[:len(x)].astype(np.float32)
music = np.stack([reverb(music[0]), reverb(music[1])]); sfx = np.stack([reverb(sfx[0], 1.0, .12), reverb(sfx[1], 1.0, .12)])

# ---------------- narration ----------------
vo = np.zeros(N, np.float32); voenv = np.zeros(N, np.float32)
for key, at in CUES['vo'].items():
    x, sr = sf.read(os.path.join(HERE, 'vo', key + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    x = np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x).astype(np.float32)
    x /= max(1e-6, np.sqrt(np.mean(x ** 2))) / 0.09
    add(vo, x, at, 1.0); i = int(at * SR); voenv[i:i + len(x)] = 1
# duck music under narration (smooth)
duck = onepole_lp(voenv, 3.0); duck = 1 - 0.55 * np.clip(duck * 1.4, 0, 1)
mix = music * duck + sfx + np.stack([vo, vo]) * 1.0
# fade out tail
fo = int(0.8 * SR); mix[:, -fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.8
raw = os.path.join(HERE, 'mix_raw.wav'); sf.write(raw, mix.T, SR)
json.dump([round(b, 4) for b in np.arange(0, DUR, BEAT)], open(os.path.join(HERE, 'beats.json'), 'w'))
# loudness: two-pass EBU R128 to -14 LUFS
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m[m.rfind('{'):m.rfind('}') + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', '48000', os.path.join(HERE, 'mix.wav')], check=True)
v = subprocess.run(['ffmpeg', '-hide_banner', '-i', os.path.join(HERE, 'mix.wav'), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('integrated:', re.findall(r'I:\s+(-?[\d.]+) LUFS', v)[-1], 'LUFS; true peak:', re.findall(r'Peak:\s+(-?[\d.]+) dBFS', v)[-1])
