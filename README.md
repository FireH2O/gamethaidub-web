# GameThaidub — web app for iPhone

Dubs English game dialogue into Thai, in Safari on an iPhone (or any modern browser):
https://fireh2o.github.io/gamethaidub-web/

Two ways to hear the game:

- **📷 Camera: read subtitles** (default). Stand the phone with its back camera facing the TV and turn on
  English subtitles in the game. Drag the orange box over the subtitle line. The page reads the text in
  the box on the phone with two small PaddleOCR models on ONNX Runtime Web (about 10 MB, downloaded once
  and kept; see `models/NOTICE.md`), translates it and speaks it with the iPhone's Thai voice. The mic is not used, so the Thai voice plays at full volume.
- **🎤 Mic: hear the TV.** Safari's English speech recognition (needs internet; Siri or Dictation turned on).
  Without headphones it stops listening while it speaks Thai, so it doesn't hear itself.

Translation is online (MyMemory, free daily quota), with one retry. Each line is said once; while a line is
being spoken, only the newest waiting line is kept. Keep the page open in front: iOS stops the camera, mic and
voice when Safari is in the background. The screen is kept on while dubbing.

**Male and female voices (v0.4).** In camera mode the subtitle's name picks the voice: `JASON: …` male,
`LUCIA: …` female (same name rules as the Android app's `Cast.kt`); tap a name under Voice settings to switch
it. Lines with no name use the main voice. Polite particles follow the voice (ครับ / ค่ะ). iPhones usually have
only a female Thai voice, so unless another Thai voice is picked as the male one, the male voice is that voice
pitched down (0.7). The Android app's real male voice (Bankky) cannot run in Safari.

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
