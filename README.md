# The abc conjecture in OpenAI's manuscript and Lean source

An exposition of OpenAI's December 2026 proof of the abc conjecture: the problem and its history, the three statements (MathDB, manuscript, Lean) compared, the direct proof from radical deficits to the tensor obstruction, the effective bound and finite search, and the Lean declarations that carry each step. A narrated film of 7 minutes 51 seconds (4K, subtitles in the picture, a quiet music bed) follows the article.

[Read the article (PDF)](https://github.com/cadamcat/abc-exposition/releases/latest/download/abc-exposition-article.pdf) · [Watch the film (4K, release v1.1.0)](https://github.com/cadamcat/abc-exposition/releases/download/v1.1.0/abc-exposition-film-4k.mp4) · [MathDB problem #316096](https://mathdb.com/p/316096)

- Author: Yao Xu.
- Version: v1.2.0.
- Date: 25 December 2026.

Prepared by Yao Xu with AI assistance; the narration voice is synthesized with an open-source speech model.

## Changes in v1.2.0

- **Article.** Version 1.2 is rewritten in plain narrative style. It says once, in the first section, what is claimed, what the evidence is and what we checked, and drops the label that opened each paragraph. Section 3 now begins with the idea of the proof in plain words, taken from the manuscript's own introduction and overview. The opening now also records Alpöge's earlier announcement of proofs over number fields, as the manuscript does. The mathematical claims and the figures are the same, and every earlier citation is kept.
- The film is unchanged from v1.1.0. It still announces a later report on our own build of the Lean source. We have made no such build, and none is planned.

## Changes in v1.1.0

- **Film.** A narrated film of 7 minutes 51 seconds in nine chapters: three numbers (3 + 125 = 128 and its radical); radical and quality, with every coprime triple a + b = c with c ≤ 20 000 (60 795 198 triples, 204 with c > rad(abc)) plotted by size and quality, and the example 2 + 3¹⁰·109 = 23⁵; the conjecture in multiplier form, and the family 1 + (3^(2^j) − 1) = 3^(2^j) showing that the exponent 1 fails; why it matters (Mason–Stothers, the Fermat consequence, Mochizuki's proposal and the disputed step); the manuscript's Theorem A with its tower cutoff, and MathDB's statement against the Lean theorem `abc` clause by clause; heights and the radical deficit, Proposition 4.1 and the product formula, with the article's imagined integer for 2 + 3¹⁰·109 = 23⁵ as exact bars; the ordinary degree barrier against the Witt count, and the article's dependency map (Figure 1); the least multiplier and its exact finite search; what the Lean source proves, what Comparator checks, and what we have and have not done.
- Every on-screen claim carries one of four labels (Classical, Manuscript claim, Proved in the Lean source, Interpretation) in a status line at the bottom of the picture, with a mark that does not rely on colour. These were the labels of the article before version 1.2.
- The plotted data are exact and are recomputed by `film/data/abc_data.py`.
- The article was unchanged from v1.0.0.

## Status

OpenAI's manuscript *The abc conjecture* claims a proof with an explicit, tower-type multiplier (Theorem A), and asserts that the optimal weak multiplier is computable for each positive rational exponent increment; this effective part uses the companion manuscript on Vojta's conjecture and strong Bombieri–Lang. The pinned Lean source gives proofs of the Comparator challenge statements `abc`, `abc.variants.lt_constant_mul` and `abc.variants.quality` (solution module `OAI.NumberTheory.ABC.Main`). We compared these statements with MathDB's formulation and followed the proofs by reading the source; we did not rebuild the development or run Comparator. The sources cited record no independent referee report on the manuscripts, and this exposition has not been peer reviewed.

The mathematics is due to the authors cited. Our contribution is the explanation, the comparison of the MathDB, manuscript and Lean statements, and the map from the manuscript's argument to the Lean declarations. Developed with AI assistance.

## Sources

- OpenAI, the December 2026 manuscripts cited in the article's bibliography, published with the Lean source in [openai/math](https://github.com/openai/math) (commit `0a7d702ba75db81ba09de7600adeefcd637588c1`).
- The Lean citations refer to that commit (Lean v4.34.1, Mathlib `d13f23b723b8a846827a245b89c10fc7d3f11612`).

## Contents

| Path | What it is |
|---|---|
| `article/` | the article (LaTeX), its figures and bibliography; `article/generated/` the quoted Lean statements |
| `film/script.md` | the narration, beat by beat, with the label of each beat |
| `film/narration.txt`, `film/subtitles.srt` | the narration text and the subtitles of the whole film |
| `film/audio/*.beats.json` | word timings of the narration, which set the timing of every scene |
| `film/audio/narration.json`, `film/audio/voice-request.json` | length and checksum of each chapter's narration; every sentence as given to the voice, numbers written out (`film/audio/instructions.txt` is the delivery text for `narrate.py`) |
| `film/scenes/` | the scenes: HTML/SVG pages whose picture is a function of time; `film/scenes/abc/` the film's kit (status line with its four labels, title cards, the dependency map, the plotted data `data.js`) |
| `film/data/abc_data.py` | the exact computation behind every plot (triples, radicals, qualities, the family 3^(2^j), the imagined integer) |
| `film/tools/` | narration, assembly, music and check scripts (`check_cues.py`, `check_needs.py`, `check_flicker.py` with its test, `check_titles.js`, `qc_strip.py`) |
| `studio/` | the scene components, render and check tools, pinned |

Attached to the release, not stored in Git:

| File | What it is |
|---|---|
| `abc-exposition-film-4k.mp4` | the film, 3840×2160 (the 1920×1080 layout rendered at twice the pixel density), 60 fps, with the subtitles in the picture; their text is `film/subtitles.srt` |
| `abc-exposition-narration.flac` | the narration (voice only), lossless, all nine chapters in order; the film is rebuilt from it, and the build adds the music bed |
| `abc-exposition-article.pdf` | the article, version 1.2 |

The narration was synthesized, sentence by sentence, with the open-source speech model Chatterbox (Resemble AI; MIT License; built-in voice, exaggeration 0.35, cfg_weight 0.4), with numbers written out as they are read (`film/tools/chatterbox_voice.py`); word timings come from a word-level forced transcription of each recording. Chatterbox embeds an imperceptible audio watermark in its output. `film/tools/chatterbox_voice.py` builds the chapter narration from those recordings with the passage, pause and timing code of `film/tools/narrate.py` unchanged; the scenes take their timing from the word timings, so they follow a new recording without change. The music bed is composed in code (`film/tools/music_bed.py`, fixed seed) and mixed under the narration when the film is joined. The build reuses the saved narration and does not call any speech service.

## Rebuild

Requirements: Node.js 20 or later, Python 3.12 with the packages in `studio/requirements.txt` (`PYTHON=...` selects the interpreter), ffmpeg, and XeLaTeX with latexmk for the article.

```sh
cd studio && npm ci && npx playwright install chromium     # pinned versions from package-lock.json
cd ..
./build.sh article                                          # article/main.pdf
./build.sh narration abc-exposition-narration.flac          # film/audio/c1..c9.wav, checked against narration.json
./build.sh film                                             # every chapter at 4K with its checks, then film/out/film-4k.mp4 and film-1080p.mp4
```

Every scene is deterministic: a frame depends only on its time. `./build.sh film` runs every scene check and the flicker scan; `python3 film/tools/qc_strip.py` (from `film/`) checks the status line of the finished film against the script.

## Licences

- Article, film, script, narration text, subtitles and figures: [CC BY 4.0](LICENSE-CC-BY-4.0.txt).
- Code (studio components, scenes, build scripts): [Apache-2.0](LICENSE-APACHE-2.0.txt).
- Third-party material keeps its rights: the article and the film quote verbatim Lean statements from the solution and challenge modules. See [THIRD_PARTY.md](THIRD_PARTY.md).
- Installed, not copied: KaTeX (MIT), Playwright (Apache-2.0), Source Sans 3 and JetBrains Mono (SIL Open Font License 1.1).
