# Models

From PaddleOCR (https://github.com/PaddlePaddle/PaddleOCR), Apache License 2.0, converted to ONNX:

- `det_en_v3.onnx` — PP-OCRv3 English text detection, from https://huggingface.co/SWHL/RapidOCR (`PP-OCRv4/en_PP-OCRv3_det_infer.onnx`)
- `rec_en_v5.onnx`, `dict_en_v5.txt` — PP-OCRv5 English text recognition and its character list,
  from https://huggingface.co/monkt/paddleocr-onnx (`languages/english/`)

# Thai voice (tts/)

- `tts/model/`: MrJMThaiTTS_CT-7M (FireH2O), CC BY-SA 4.0, see `tts/MODEL-LICENSE` and `tts/MODEL-NOTICE` (it is
  fine-tuned from Kyutai's Pocket TTS, CC BY 4.0). Voices: `som` (from the synthetic Som TTS dataset, CC BY 4.0) and
  `male` (Bankky, from the MrJM project's recordings). Do not use the voices to imitate anyone.
- `tts/vendor/phonon-tts/`: the Phonon engine, xn-ptts `ptts-wasm` (Gradium / Kyutai), MIT or Apache-2.0
  (`LICENSE-MIT`, `LICENSE-APACHE`, `ABOUT.txt`), rebuilt with a local fix, see the README.
- `tts/vendor/pyodide/`: Pyodide, MPL-2.0.
- `tts/reader/reader.zip`, `tts/reader-worker.js`: the model's Thai reader (FireH2O, all rights reserved, see
  `tts/CODE_LICENSE`), with parts of PyThaiNLP (Apache-2.0), FastThaiG2P (Apache-2.0) and the CMU Pronouncing
  Dictionary data (BSD-style); their licences are inside the zip.

## Subtitle reader start-up file (ort/)

`ort/ort-wasm-simd-threaded.mjs` is onnxruntime-web 1.31.1's `dist/ort-wasm-simd-threaded.mjs` (MIT License,
Copyright (c) Microsoft Corporation; `ort/LICENSE`), changed so its memory may grow to 512 MiB instead of 4 GiB
(iPhones refuse the 4 GiB block next to the Thai voice). The rest of onnxruntime-web is loaded from jsDelivr.
