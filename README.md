# GameThaidub — iPhone web test

A one-page test that checks whether an iPhone can run a web version of GameThaidub,
an app that dubs English game dialogue into Thai.

Open the page in Safari on the iPhone and go through steps 1–5:

1. **Mic** — the phone mic hears the TV (level meter, which mic is used).
2. **Thai voice** — the iPhone's built-in Thai voice speaks, with the mic off and on, and with Bluetooth headphones.
3. **English speech to text** — Safari's speech recognition (needs internet).
4. **Full dub loop** — English → online translation (MyMemory) → Thai voice. Without headphones it stops listening while it speaks.
5. **Report** — share or copy a JSON report (device, results, answers, heard text) back to the developer.

Nothing is stored on a server. Only the recognised English lines are sent to
api.mymemory.translated.net to be translated, and the browser's speech recognition
may send audio to Apple.

## ภาษาไทย

เปิดลิงก์ใน Safari บน iPhone ทำตามข้อ 1–5 แล้วกด “ส่งรายงาน” ส่งกลับมาทาง LINE
