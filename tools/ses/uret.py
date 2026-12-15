# Seslendirme: tools/ses/liste.mjs listesindeki her okunuşu Piper (tr_TR-dfki-medium, erkek ses, CC BY-NC-SA 4.0)
# ile üretir, ffmpeg ile mono MP3'e çevirir: audio/<özet>.mp3. Var olan dosyalar atlanır (kaldığı yerden devam eder).
# Kurulum (bir kez, D:/Claude/tmp/piper): python -m venv venv; venv/Scripts/python -m pip install piper-tts;
#   model: https://huggingface.co/rhasspy/piper-voices/tree/main/tr/tr_TR/dfki/medium
# Kullanım: D:/Claude/tmp/piper/venv/Scripts/python tools/ses/uret.py [liste.json] [model.onnx]
import json, os, subprocess, sys, tempfile, time, wave
from piper_tts import PiperVoice, SynthesisConfig

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LISTE = sys.argv[1] if len(sys.argv) > 1 else "D:/Claude/tmp/osm-ses/liste.json"
MODEL = sys.argv[2] if len(sys.argv) > 2 else "D:/Claude/tmp/piper/model/tr_TR-dfki-medium.onnx"
OUT = os.path.join(ROOT, "audio")
os.makedirs(OUT, exist_ok=True)

items = json.load(open(LISTE, encoding="utf-8"))
voice = PiperVoice.load(MODEL)
cfg = SynthesisConfig(length_scale=1.12)  # öğrenen için biraz yavaş
tmp = tempfile.mkdtemp(prefix="osm-ses-")
done = skipped = 0
t0 = time.time()
for i, it in enumerate(items):
    mp3 = os.path.join(OUT, it["h"] + ".mp3")
    if os.path.exists(mp3):
        skipped += 1
        continue
    wav = os.path.join(tmp, it["h"] + ".wav")
    with wave.open(wav, "wb") as wf:
        voice.synthesize_wav(it["t"], wf, syn_config=cfg)
    # mono, 22.05 kHz, 40 kbps MP3; baştaki ve sondaki sessizlik kırpılır
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12",
                    "-ac", "1", "-ar", "22050", "-c:a", "libmp3lame", "-b:a", "40k", mp3], check=True)
    os.remove(wav)
    done += 1
    if done % 100 == 0:
        print(f"{done} üretildi, {skipped} vardı ({i + 1}/{len(items)}), {time.time() - t0:.0f} sn", flush=True)
print(f"bitti: {done} üretildi, {skipped} zaten vardı, toplam {len(items)}; {time.time() - t0:.0f} sn")
