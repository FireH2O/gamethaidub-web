// The Thai reading step of the page (text -> phoneme pieces) in its own worker: Pyodide (vendor/pyodide/) running
// the model's own Python front-end (reader/reader.zip, made by tools/build_web_reader.py in the MrJMThaiTTS_CT
// project). Nothing leaves the browser. Copyright (c) 2026 FireH2O. All rights reserved.
//
// messages in:  {id, type: 'init'} | {id, type: 'read', text}
// messages out: {id, ok: true, sentences?, ms} | {id, ok: false, error}
import { loadPyodide } from './vendor/pyodide/pyodide.mjs';

let ready = null;
let readJson = null;

function init() {
  ready ??= (async () => {
    const base = new URL('./', self.location.href).href;
    const py = await loadPyodide({ indexURL: base + 'vendor/pyodide/' });
    const zip = await (await fetch(base + 'reader/reader.zip')).arrayBuffer();
    py.unpackArchive(zip, 'zip', { extractDir: '/reader' });
    py.runPython('import sys\nsys.path.insert(0, "/reader")\nimport web_reader');
    readJson = py.pyimport('web_reader').read_json;
  })();
  return ready;
}

self.onmessage = async ({ data }) => {
  const t0 = performance.now();
  try {
    await init();
    if (data.type === 'read') {
      const sentences = JSON.parse(readJson(data.text));
      self.postMessage({ id: data.id, ok: true, sentences, ms: performance.now() - t0 });
    } else {
      self.postMessage({ id: data.id, ok: true, ms: performance.now() - t0 });
    }
  } catch (e) {
    ready = null;                       // let a later request try again
    self.postMessage({ id: data.id, ok: false, error: String(e?.message ?? e) });
  }
};
