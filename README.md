# The abc conjecture in OpenAI's manuscript and Lean source

An exposition of OpenAI's December 2026 proof of the abc conjecture: the problem and its history, the three statements (MathDB, manuscript, Lean) compared, the direct proof from radical deficits to the tensor obstruction, the effective bound and finite search, and the Lean declarations that carry each step.

[Read the article (PDF)](https://github.com/cadamcat/abc-exposition/releases/latest/download/abc-exposition-article.pdf) · [MathDB problem #316096](https://mathdb.com/p/316096)

- Author: Yao Xu.
- Version: v1.0.0.
- Date: 13 December 2026.

## Status of each part

- **Manuscript claim:** OpenAI's *The abc conjecture* (Theorem A) proves abc with an explicit, tower-type multiplier, and asserts that the optimal weak multiplier is computable for each positive rational exponent increment; the effective part uses the companion manuscript on Vojta's conjecture and strong Bombieri–Lang.
- **Lean:** the Comparator challenge statements `abc`, `abc.variants.lt_constant_mul` and `abc.variants.quality` are proved in the pinned source (solution module `OAI.NumberTheory.ABC.Main`). We read the statements against MathDB's formulation and traced the proof bodies; we have **not yet rebuilt** the development or run Comparator. A later version will report our build.
- **Not established here:** independent refereeing of the manuscripts.

Every paragraph of the article carries one of four labels: **Classical** (established literature, cited), **Manuscript claim** (asserted in a cited OpenAI manuscript, with section and page), **Proved in the Lean source** (a declaration with a proof body in the pinned Lean source, checked by reading the source; we have not yet rebuilt it), and **Interpretation** (our explanation or comparison).

This exposition is our own work and has not been peer reviewed. Our contribution is the explanation, the comparison of the MathDB, manuscript and Lean statements, and the map from the manuscript's argument to the Lean declarations. The mathematics is due to the authors cited. Developed with AI assistance.

## Sources

- OpenAI, the December 2026 manuscripts cited in the article's bibliography, published with the Lean source in [openai/math](https://github.com/openai/math) (commit `0a7d702ba75db81ba09de7600adeefcd637588c1`).
- The Lean citations refer to that commit (Lean v4.34.1, Mathlib `d13f23b723b8a846827a245b89c10fc7d3f11612`).

## Build

```bash
cd article
latexmk -xelatex main.tex
```

## Licences

- Article text and figures: [CC BY 4.0](LICENSE-CC-BY-4.0.txt).
- Third-party material keeps its rights: The article quotes verbatim the Lean statements in `article/generated/` and short declaration headers from the solution module. See [THIRD_PARTY.md](THIRD_PARTY.md).
