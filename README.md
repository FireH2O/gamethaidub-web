# GameThaidub — web app for iPhone

Dubs English game dialogue into Thai, in Safari on an iPhone (or any modern browser):
https://fireh2o.github.io/gamethaidub-web/

Two ways to hear the game:

- **📷 Camera: read subtitles** (default). Stand the phone with its back camera facing the TV and turn on
  English subtitles in the game. Drag the orange box over the subtitle line. The page reads the text in
  the box on the phone with two small PaddleOCR models on ONNX Runtime Web (about 10 MB, downloaded once
  and kept; see `models/NOTICE.md`), translates it and speaks it in Thai (Som or Bankky, below). The mic is not used, so the Thai voice plays at full volume.
- **🎤 Mic: hear the TV.** Safari's English speech recognition (needs internet; Siri or Dictation turned on).
  Without headphones it stops listening while it speaks Thai, so it doesn't hear itself.

Translation is online (MyMemory, free daily quota), with one retry. Each line is said once; while a line is
being spoken, only the newest waiting line is kept. Keep the page open in front: iOS stops the camera, mic and
voice when Safari is in the background. The screen is kept on while dubbing.

**Thai voices: Som and Bankky (v0.5).** The Thai lines are spoken by MrJMThaiTTS_CT-7M, the same model and
voices as the Android app, on the phone (`tts/`): Som (female) and Bankky (male). The Thai is turned into phonemes
by the model's own Python reader, run by Pyodide in a worker (`tts/reader-worker.js`, `tts/reader/reader.zip`);
each piece is made by the Phonon engine (WebAssembly, one thread, `tts/vendor/phonon-tts/`) and played with Web
Audio, the speed slider time-stretching it with the pitch kept. About 40 MB is downloaded the first time and kept
by the browser. Until it is ready, or if it fails (three failed lines in a row), the iPhone's own Thai voice is
used; "เสียง iPhone" under Voice settings picks that voice for good (its male voice is the female one pitched
down unless another Thai voice is chosen).

Measured: iPhone (iOS 18.7, the speed test of the MrJMThaiTTS_CT-7M-web Space, one thread) 18x real time, a 2-3 s
line made in 0.11-0.19 s; PC test browser 6-8x real time, the reader 1-4 ms a line after a 5 s start. The engine
here is the xn-ptts `ptts-wasm` build of `third_party/xn-ptts` with the `phoneme-text` feature (each phoneme piece
is one chunk, as on Android) and one local fix: a voice given as an embedding (`emb`, the Android voice files)
needs room for the speaker token too (`voice_prompt_len`), or it fails with "slice_set: shape mismatch".
Built without wasm-opt (`wasm-pack build --no-opt`, with and without Relaxed SIMD); it measured as fast as the
optimized build.

**Faster when lines come quickly (v0.6).** Each line is translated and its voice made as soon as it is read, even
while another line plays, so a waiting line plays as soon as the one before ends. While a line waits, the one
playing goes 1.25x faster (pitch kept; up to 1.5x), like the Android app's Rush; the rest of a line already playing
is re-made faster at once. On the test video (PC): subtitle → Thai voice median 2.58 s → 1.78 s, slowest 5.43 s →
2.39 s, lines skipped 3 → 1. The Som/Bankky vs iPhone voice switch is on the main screen.

**Start always answers (v0.7).** Tapping เริ่มพากย์ shows at once what it is doing ("กำลังเปิดกล้อง…", then the
reader's loading %), ignores a second tap while starting, and gives every step a time limit: camera 20 s,
subtitle reader 2 min, translation 8 s, Thai reading 6 s, a voice piece 12 s. A step that fails or hangs shows
why on the screen ("เริ่มไม่ได้: …" / "เกิดข้อผิดพลาด: …") and in the problem report, instead of nothing happening.

**Male and female characters.** In camera mode the subtitle's name picks the voice: `JASON: …` Bankky,
`LUCIA: …` Som (same name rules as the Android app's `Cast.kt`); tap a name under Voice settings to switch it.
Lines with no name use the main voice. Polite particles follow the voice (ครับ / ค่ะ).

"ส่งรายงานปัญหา" shares a JSON report (device, settings, timings, read/heard text) to send back to the developer.

## Privacy

Camera pictures never leave the phone. The English text that was read or heard is sent to
api.mymemory.translated.net to be translated. In mic mode Safari's speech recognition may send audio to Apple.

## Camera mode: test results

Tested on a PC (Chromium, one thread, no GPU) with a simulated phone-camera view of a TV: the 103 s, 26-line test
video made smaller, skewed, blurred, noisy and less contrasty. The page's own reader ran on a frame every 0.4 s.

| | PaddleOCR (v0.3) | Tesseract.js (v0.2) | Android app (ML Kit) |
|---|---|---|---|
| Lines read (of 26) | 26 | 15 | 26 |
| White outlined subtitles over a bright picture | 17 / 17 | 6 / 17 | all |
| Same line said twice | 0 | 2 | 0 |
| Stray half-lines | 0 | 5 | 0 |
| Read time per frame | about 0.26 s | about 0.11 s | about 0.11 s |

Speaker names sometimes come out in the wrong case (`LuclA:` for `LUCIA:`); they are recognised and not spoken.
Not yet tried on an iPhone or on a real TV; the read time on an iPhone is unknown.

Test mode for development: `?video=<url>` reads a video file instead of the camera (same-origin only).

## ภาษาไทย

เปิดลิงก์ใน Safari บน iPhone เลือก “กล้อง: อ่านซับ” เปิดซับอังกฤษในเกม ตั้งมือถือให้กล้องหลังหันเข้าทีวี
ลากกรอบส้มให้ครอบซับ แล้วกด “เริ่มพากย์” ต้องเปิดหน้านี้ค้างไว้ระหว่างเล่น
