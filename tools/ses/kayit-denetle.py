# Ses kayıtlarını tek tek ölçer (audio/*.mp3): baştaki boşluk, sondaki boşluk, uzun iç sessizlik (ikinci okuma/öksürük olabilir),
# tepe seviyesi (patlama), ortalama yüksüklük, gürültü tabanı, kelime başına süre. Olağan dışı olanları listeler.
# Kullanım: python tools/ses/kayit-denetle.py [liste.json]   (liste: [{h, r}] okunuşlar; yoksa yalnızca özet)
import json, math, os, struct, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
A = os.path.join(ROOT, "audio")
names = {}
if len(sys.argv) > 1:
    for x in json.load(open(sys.argv[1], encoding="utf-8")): names[x["h"]] = x["r"]

def pcm(f):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return struct.unpack("<%dh" % (len(raw) // 2), raw)

def db(seg):
    r = math.sqrt(sum(a * a for a in seg) / len(seg)) if seg else 0
    return 20 * math.log10(r / 32768) if r > 0 else -120

rows = []
for f in sorted(os.listdir(A)):
    if not f.endswith(".mp3"): continue
    h = f[:8]; x = pcm(os.path.join(A, f)); W = 160  # 10 ms
    env = [db(x[i:i + W]) for i in range(0, len(x) - W + 1, W)]
    if not env: continue
    peak = max(abs(a) for a in x) / 32768
    loud = [e for e in env if e > -35]
    thr = -40
    first = next((i for i, e in enumerate(env) if e > thr), 0); last = max((i for i, e in enumerate(env) if e > thr), default=0)
    # iç sessizlik: konuşma içinde -50 dB altında kalan en uzun aralık
    gap = cur = 0
    for e in env[first:last + 1]:
        cur = cur + 1 if e < -50 else 0; gap = max(gap, cur)
    floor = sorted(env)[max(0, len(env) // 20)]
    rows.append(dict(h=h, r=names.get(h, "?"), dur=len(x) / 16000, lead=first / 100, tail=(len(env) - 1 - last) / 100, gap=gap / 100,
                     peak=20 * math.log10(peak) if peak else -120, mean=sum(loud) / len(loud) if loud else -99, floor=floor))

def flag(r):
    w = max(1, len(r["r"].split())) if r["r"] != "?" else 1
    out = []
    if r["lead"] > 0.15: out.append(f"başta {r['lead']:.2f} sn boşluk")
    if r["tail"] > 0.40: out.append(f"sonda {r['tail']:.2f} sn boşluk")
    if r["gap"] > (0.55 if w > 1 else 0.35): out.append(f"içte {r['gap']:.2f} sn sessizlik")
    if r["peak"] > -0.5: out.append(f"tepe {r['peak']:.1f} dB (patlama riski)")
    if r["mean"] < -26 or r["mean"] > -12: out.append(f"ortalama {r['mean']:.0f} dB")
    if r["floor"] > -55: out.append(f"gürültü tabanı {r['floor']:.0f} dB")
    if r["r"] != "?" and r["dur"] / w > 1.6: out.append(f"kelime başına {r['dur'] / w:.2f} sn (uzun)")
    return out

bad = [(r, flag(r)) for r in rows if flag(r)]
means = sorted(r["mean"] for r in rows); floors = sorted(r["floor"] for r in rows); peaks = sorted(r["peak"] for r in rows)
print(f"{len(rows)} kayıt · ortalama seviye {means[0]:.0f}…{means[-1]:.0f} dB (ortanca {means[len(means)//2]:.0f}) · tepe en yüksek {peaks[-1]:.1f} dB · gürültü tabanı ortanca {floors[len(floors)//2]:.0f} dB, en kötü {floors[-1]:.0f} dB")
print(f"olağan dışı: {len(bad)}")
for r, fl in bad: print(f"  {r['h']} {r['r'][:40]:40} {r['dur']:.2f} sn → " + "; ".join(fl))
