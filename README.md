# GameThaidub — web app for iPhone

Dubs English game dialogue into Thai, in Safari on an iPhone (or any modern browser):
https://fireh2o.github.io/gamethaidub-web/

Two ways to hear the game:

- **📷 Camera: read subtitles** (default). Stand the phone with its back camera facing the TV and turn on
  English subtitles in the game. Drag the orange box over the subtitle line. The page reads the text in
  the box on the phone with [Tesseract.js](https://github.com/naptha/tesseract.js) 7 (about 5 MB, downloaded once),
  translates it and speaks it with the iPhone's Thai voice. The mic is not used, so the Thai voice plays at full volume.
- **🎤 Mic: hear the TV.** Safari's English speech recognition (needs internet; Siri or Dictation turned on).
  Without headphones it stops listening while it speaks Thai, so it doesn't hear itself.

Translation is online (MyMemory, free daily quota), with one retry. Each line is said once; while a line is
being spoken, only the newest waiting line is kept. Keep the page open in front: iOS stops the camera, mic and
voice when Safari is in the background. The screen is kept on while dubbing.

"ส่งรายงานปัญหา" shares a JSON report (device, settings, timings, read/heard text) to send back to the developer.

## Privacy

Camera pictures never leave the phone. The English text that was read or heard is sent to
api.mymemory.translated.net to be translated. In mic mode Safari's speech recognition may send audio to Apple.

## Camera mode: test results

Tested on a PC (Chromium) with a simulated phone-camera view of a TV: the 103 s, 26-line test video made smaller,
skewed, blurred, noisy and less contrasty. The page's own reader ran on a frame every 0.4 s.

| | Result |
|---|---|
| Lines read (of 26) | 15 |
| Subtitles on a dark box | 9 of 9 |
| White outlined subtitles over a bright, moving picture | 6 of 17 |
| Same line said twice | 2 |
| Stray half-lines | 5 |
| Read time per frame (PC) | about 110 ms |
| Subtitle appears → line accepted | about 0.4 s (two reads must agree) |

Outlined subtitles over a bright picture are the weak spot: Tesseract is much weaker here than the Android app's
ML Kit reader, which read all 26 lines of the same test. Not yet tried on an iPhone or on a real TV.

Test mode for development: `?video=<url>` reads a video file instead of the camera (same-origin only).

## ภาษาไทย

เปิดลิงก์ใน Safari บน iPhone เลือก “กล้อง: อ่านซับ” เปิดซับอังกฤษในเกม ตั้งมือถือให้กล้องหลังหันเข้าทีวี
ลากกรอบส้มให้ครอบซับ แล้วกด “เริ่มพากย์” ต้องเปิดหน้านี้ค้างไว้ระหว่างเล่น
