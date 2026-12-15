# Third-party material

## Lean source

The article quotes verbatim the Lean statements in `article/generated/` and short declaration headers from the solution module. The film (`film/scenes/c5/scene.js`, `film/scenes/c9/scene.js`) quotes the clauses of the theorem `abc` and the names of declarations and axioms from the same source. They come from [openai/math](https://github.com/openai/math) at commit `0a7d702ba75db81ba09de7600adeefcd637588c1` (OpenAI; Apache License 2.0); the challenge statements are modified from the work of The Formal Conjectures Authors (copyright 2025, Apache License 2.0). A copy of the licence is in [LICENSE-APACHE-2.0.txt](LICENSE-APACHE-2.0.txt).

## Manuscripts

Short quotations and statements from OpenAI's December 2026 manuscripts are attributed in the article and in the film. They are excluded from this repository's CC BY 4.0 grant; no manuscript licence is asserted.

## Narration voice

The narration audio (`abc-exposition-narration.flac`, attached to the release, and the narration in the film) was synthesized with Chatterbox (Resemble AI; MIT License), built-in voice. Chatterbox embeds an imperceptible audio watermark in the audio it produces; the narration carries it. The model is not distributed here.

## Installed, not copied

KaTeX (MIT), Playwright (Apache-2.0), Source Sans 3 and JetBrains Mono (SIL Open Font License 1.1) are pinned in `studio/package.json` and `studio/package-lock.json` and installed by the commands in `README.md`. three.js is listed there for the studio's components; this film does not use it.
