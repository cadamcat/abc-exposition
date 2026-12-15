#!/usr/bin/env python3
"""Narration with the Chatterbox voice (Resemble AI, MIT licence; built-in voice, exaggeration 0.35, cfg_weight 0.4).

Usage (from the film directory, studio Python):
  chatterbox_voice.py --request [--name voice-request]   write audio/<name>.json, every passage the film needs
  chatterbox_voice.py [--chapters c1,c2]                 build audio/cN.wav and audio/cN.beats.json

Chatterbox is not run here. Each passage is sent as a request: its sentences exactly as they are to be read (numbers
written out), the lead, the gaps between sentences and paragraphs, and the tail. The returned recordings are
audio/chatterbox/<key>.wav (mono, with those gaps) and <key>.words.json (word times from a word-level forced
transcription). This module imports narrate.py unchanged and replaces only its two service calls, speech() and
transcribe(), by reading those files; everything else (passages, beat cuts in the voice's own pauses, need() silences,
the beats.json format) is narrate.py's own code."""
import argparse, hashlib, importlib.util, json, re, sys
from pathlib import Path

import numpy as np
import soundfile as sf

FILM = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('narrate', FILM / 'tools' / 'narrate.py')
narrate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(narrate)
SR = narrate.SR
VOICE_ID = 'chatterbox-calm'
RETURNED = FILM / 'audio' / 'chatterbox'
# later rounds of recordings, searched after RETURNED
ROUNDS = [RETURNED, FILM / 'audio' / 'chatterbox-2', FILM / 'audio' / 'chatterbox-3']
LEAD, SENT_GAP, PARA_GAP, TAIL = 0.25, 0.42, 0.95, 0.5

# How the script is read aloud. Applied in order to each sentence; the script itself keeps its digits and symbols.
SPOKEN = [
    (r'ε', 'epsilon'), (r'η', 'eta'), (r'\babc\b', 'A B C'), (r'\b2s\b', 'twos'), (r'MathDB', 'Math D B'),
    (r'OpenAI', 'Open A I'), (r'–', ' '), (r'Oesterlé', 'Oesterlay'), (r'Teichmüller', 'Teichmuller'),
    (r'Coprimality', 'Co-primality'),
    # dates and decimals before plain integers
    (r'\b1985\b', 'nineteen eighty-five'), (r'December 11, 2026', 'December eleventh, twenty twenty-six'),
    (r'\b2026\b', 'twenty twenty-six'), (r'\b1\.630\b', 'one point six three'), (r'\b4\.1\b', 'four point one'),
    (r'\b2\.1\b', 'two point one'),
    (r'\b20,000\b', 'twenty thousand'), (r'\b15,042\b', 'fifteen thousand and forty-two'),
    (r'\b125\b', 'one hundred twenty-five'), (r'\b128\b', 'one hundred twenty-eight'), (r'\b109\b', 'one hundred nine'),
    (r'\b72\b', 'seventy-two'), (r'\b30\b', 'thirty'), (r'\b23\b', 'twenty-three'), (r'\b15\b', 'fifteen'),
    (r'\b10\b', 'ten'), (r'\b6\b', 'six'), (r'\b5\b', 'five'), (r'\b3\b', 'three'), (r'\b2\b', 'two'),
    (r'\b1\b', 'one'), (r'\b0\b', 'zero'),
]


def spoken(s):
    for a, b in SPOKEN:
        s = re.sub(a, b, s)
    if re.search(r'\d', s):
        raise SystemExit(f'digits left in a spoken sentence: {s!r}')
    return s


def paragraphs(text):
    """The passage as it is read: paragraphs (blank-line separated) of sentences."""
    out = []
    for para in text.split('\n\n'):
        if para.strip():
            sents = [spoken(s) for s in re.split(r'(?<=[.?!:;])\s+(?=\S)', para.strip())]
            sents[0] = sents[0][0].upper() + sents[0][1:]   # a paragraph opening with a digit ("3 plus 125")
            out.append(sents)
    return out


# Passages re-recorded at a later take: {passage id: (take, [[paragraph, sentence], ...] redone)}. The take enters the key.
# c4.1 sentence 4 was re-worded ("over the positive integers") and recorded at take 3; c5.2 sentence 3 at take 2.
TAKES = {'c4.1': (3, [[0, 3]]), 'c5.2': (2, [[0, 2]])}


def passage_key(text, pid=None):
    take = TAKES.get(pid, (1, []))[0]
    return hashlib.sha256(json.dumps([VOICE_ID, LEAD, SENT_GAP, PARA_GAP, TAIL, paragraphs(text)]
                                     + ([take] if take > 1 else []), ensure_ascii=False).encode()).hexdigest()


def pid_of(text):
    for ch, ps in narrate.parse_script().items():
        for p in ps:
            if narrate.passage_text(p) == text:
                return p['id']


def speech(text, instructions, take, offline):
    h = passage_key(text, pid_of(text))
    wav = next((d / f'{h}.wav' for d in ROUNDS if (d / f'{h}.wav').exists()), RETURNED / f'{h}.wav')
    if not wav.exists():
        raise SystemExit(f'no recording for passage {h[:12]} (audio/chatterbox/{h}.wav); send a request first')
    x, sr = sf.read(wav, dtype='float32', always_2d=True)
    x = x.mean(axis=1)
    if sr != SR:   # resample to narrate.py's rate (linear interpolation; Chatterbox's native rate is 24 kHz)
        n = int(round(len(x) * SR / sr))
        x = np.interp(np.arange(n) * sr / SR, np.arange(len(x)), x).astype(np.float32)
    return h, x


def transcribe(h, offline):
    js = next(d / f'{h}.words.json' for d in ROUNDS if (d / f'{h}.words.json').exists())
    return json.loads(js.read_text())


# keys of the previous recordings, for passages redone at a later take
PREVIOUS = {'c4.1': 'd9cd603f3e85efcb8a5d885310dd318e680c494953169f1c0d08c9440c1db913',
            'c5.2': '8b3388207b0bbd8b12aee512b8c2547c72179c4f09d52196335229da4b19f62c'}


def request(name, redo=False):
    chapters = narrate.parse_script()
    passages = []
    for ch, ps in chapters.items():
        for p in ps:
            text = narrate.passage_text(p)
            e = dict(key=passage_key(text, p['id']), passage=p['id'], paragraphs=paragraphs(text))
            if redo:
                if p['id'] not in TAKES:
                    continue
                e['redo'] = TAKES[p['id']][1]
                e['previous_key'] = PREVIOUS.get(p['id'])
            passages.append(e)
    out = dict(voice=VOICE_ID, lead=LEAD, sent_gap=SENT_GAP, para_gap=PARA_GAP, tail=TAIL, passages=passages)
    (FILM / 'audio' / f'{name}.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
    n = sum(len(s) for p in passages for s in p['paragraphs'])
    print(f'{name}.json: {len(passages)} passages, {n} sentences')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--chapters', default='')
    ap.add_argument('--request', action='store_true')
    ap.add_argument('--name', default='voice-request')
    ap.add_argument('--redo', action='store_true', help='only the passages in TAKES, with the sentences to redo')
    a = ap.parse_args()
    if a.request:
        return request(a.name, a.redo)
    narrate.speech, narrate.transcribe = speech, transcribe
    narrate.VOICE, narrate.TTS_MODEL = 'built-in voice, exaggeration 0.35, cfg_weight 0.4', 'chatterbox (Resemble AI)'
    instructions = (FILM / 'audio' / 'instructions.txt').read_text().strip()
    chapters = narrate.parse_script()
    needs = narrate.scene_needs()
    report = []
    for ch in (a.chapters.split(',') if a.chapters else list(chapters)):
        narrate.build_chapter(ch, chapters[ch], instructions, {}, needs, True, report)
    (FILM / 'audio' / 'chatterbox-report.json').write_text(json.dumps(report, indent=1, ensure_ascii=False))
    for r in report:
        print(f"  {r['passage']}: {r['words']} words, {r['seconds']} s, {r['wpm']} wpm, matched {r['matched']}"
              + ''.join(f'\n      {k}: {v}' for k, v in r['flags']))


if __name__ == '__main__':
    main()
