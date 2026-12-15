# Script: The abc conjecture

Narration written for the ear: short sentences, one idea per sentence, formulas said the way a lecturer says them at the board. Each beat is one line: `- **id** `status` text`. The status sets the status line and uses the four labels of the article:

- `classical`: **Classical**, established literature, cited in the article;
- `claim`: **Manuscript claim**, asserted in a cited OpenAI manuscript; independent refereeing is pending;
- `lean`: **Proved in the Lean source**, a declaration with a proof body in the pinned Lean source, checked by reading the source; not yet rebuilt by us;
- `interp`: **Interpretation**, our explanation, comparison or computed illustration.

The subtitles use exactly these words. Numbers are written in digits.

The voice reads one passage per `<!-- passage -->` line. Beats on consecutive lines form one paragraph; a blank line starts a new paragraph. Every pause in the film is the voice's own. Where a scene declares that a motion needs more time than the voice gives (`need("beat", "word", seconds, "reason")` in its `scene.js`), `tools/narrate.py` lengthens the natural pause at that point by exactly the missing time.

Notation, each symbol defined once: `a`, `b`, `c` positive integers with `a + b = c` and no common prime; the radical of `abc`, the product of its distinct primes; `q` the quality; `ε` (epsilon) the extra power; `K` a constant multiplier; `N = 1 + ⌈1/ε⌉`; `H = log c`, `R = log rad(abc)`; `η = ε/(1 + ε)`; `D` a degree bound; `B` the search bound; `u/v` a rational `ε`.

Article sections behind each chapter: c1 §1; c2 §1; c3 §1, §2.1; c4 §1; c5 §1, §2; c6 §3, §4.1; c7 §3, §4.2, Figure 1; c8 §5.3; c9 §6.

End card (not spoken; silent, about 7 s, music swelling): a left-aligned reference list for every work the film names, "Full list with locators: the accompanying article.", then: "Prepared by Yao Xu with AI assistance; the narration voice is synthesized with an OpenAI speech model."

## c1 · Three numbers

<!-- passage -->
- **c1b1** `classical` 3 plus 125 is 128. The three numbers are positive, and no two of them share a prime factor.
- **c1b2** `classical` Their product is built from the primes 2, 3 and 5, so its radical, the product of those distinct primes, is 30. Yet the sum, 128, is larger.
- **c1b3** `classical` The abc conjecture, formulated by Masser and Oesterlé in 1985, asks how much larger c can be than the radical of abc, when a plus b equals c and a and b share no prime.

## c2 · Radical and quality

<!-- passage -->
- **c2b1** `classical` Each prime counts once: 72 is 2 cubed times 3 squared, so its radical is 6.
- **c2b2** `classical` To compare triples of different sizes, take logarithms. The quality q is the logarithm of c, divided by the logarithm of the radical of abc.

- **c2b3** `interp` Here is every such triple with c up to 20,000, by the size of c and its quality. Above the line q equals 1, c exceeds the radical.
- **c2b4** `classical` The celebrated example 2 plus 109 times 3 to the power 10 equals 23 to the power 5. Its radical is 15,042, and its quality is about 1.630.
- **c2b5** `classical` The conjecture allows such high qualities for individual triples. It says that for each fixed ε above 0, only finitely many triples have quality above 1 plus ε.

## c3 · The conjecture

<!-- passage -->
- **c3b1** `classical` In multiplier form: for every real ε above 0, there is a constant K with c less than K times the radical of abc to the power 1 plus ε, for every such triple. The constant need not be effective.

- **c3b2** `interp` The exponent 1 itself fails, even with a fixed multiplier. Take a equal to 1, c equal to 3 to the power 2 to the j, and b equal to c minus 1.
- **c3b3** `interp` Repeated squaring shows that 2 to the j plus 2 divides b. So c over the radical is at least 2 to the j plus 1, over 3, which grows without bound. The extra power ε is essential.

## c4 · Why it matters

<!-- passage -->
- **c4b1** `classical` For polynomials, the Mason–Stothers theorem is the analogue: degree replaces the logarithm of c, and the number of distinct roots replaces the logarithm of the radical.
- **c4b2** `interp` A power bound is strong. Take a primitive Fermat equation over the positive integers: x to the n plus y to the n equals z to the n.
- **c4b3** `interp` The radical of the product divides x y z, which is at most z cubed. For a fixed ε, abc would keep z to the power n minus 3 times 1 plus ε below a constant. As z is at least 2, all large n are excluded.

- **c4b4** `interp` Mochizuki proposed a proof using inter-universal Teichmüller theory. Two mathematicians dispute a step in its argument. The December 2026 manuscript describes an independent approach.

## c5 · The claim and the statements

<!-- passage -->
- **c5b1** `interp` OpenAI's manuscript is dated December 11, 2026. It was released with the Lean source the next day. Independent refereeing remains pending.
- **c5b2** `claim` Its Theorem A bounds c by the larger of a cutoff, a tower of six 2s topped by 10 to the 15 times N, and the radical of abc to the power 1 plus ε, where N is 1 plus the ceiling of 1 over ε.
- **c5b3** `interp` Above the cutoff, the multiplier is 1. And since the radical and the cutoff are at least 1, the cutoff plus 1 works as MathDB's constant K.

<!-- passage -->
- **c5b4** `interp` Clause by clause, the Lean statement matches MathDB: real ε above 0, positive a, b and c, coprime, a plus b equals c, the radical to the power 1 plus ε below c, and a finite set.
- **c5b5** `interp` Coprimality is stated on the set of a, b and c. In a positive sum this means that a and b share no prime, and it allows 1 plus 1 equals 2.
- **c5b6** `interp` Two variants, the multiplier and the quality forms, are each equivalent to MathDB's statement, on our reading of the source.

## c6 · Heights and a deficit

<!-- passage -->
- **c6b1** `interp` The proof measures each triple by H, the logarithm of c, and R, the logarithm of the radical. If c is at least the radical to the power 1 plus ε, then R is at most 1 minus η, times H, with η equal to ε over 1 plus ε.
- **c6b2** `interp` That is a fixed proportional deficit in R.
- **c6b3** `claim` The manuscript's Proposition 4.1 forbids a long enough list of such triples at sufficiently separated heights. So the exceptional heights are bounded, and finitely many triples go into one multiplier.

<!-- passage -->
- **c6b4** `classical` Why should a deficit help? For a nonzero rational number, the product formula says that its logarithmic sizes, at infinity and at every prime, add up to 0.
- **c6b5** `interp` Imagine one integer of size at most half of H plus log a, divisible by half of the excess prime powers in a, b and c. For 2 plus 109 times 3 to the power 10, its total would be at most about minus 3. The product formula forbids that.
- **c6b6** `interp` In the actual construction, the bound comes from choosing the smallest of three matrices at each place. Comparing those choices needs another argument.

## c7 · The obstruction

<!-- passage -->
- **c7b1** `interp` A nonzero polynomial of degree at most D cannot have every term of degree at least half of D in each of three directions, x, y and x plus y. It would be divisible by all three linear forms, to more than degree D in total.
- **c7b2** `claim` In Witt coordinates, a direction has many slots in which to spend its degree. The manuscript counts monomials and finds a nonzero polynomial meeting the conditions in all three systems.

- **c7b3** `claim` In the manuscript's plan, each triple would give three integer matrices, called probes, and at every large prime a polynomial certificate that matches their Witt jets.
- **c7b4** `claim` Theorem 2.1 asserts that these conditions are incompatible, under its size and spacing hypotheses. Its proof compares tensors at all places, over a totally imaginary number field.

## c8 · The least multiplier

<!-- passage -->
- **c8b1** `claim` For the weak inequality, measure each triple by its ratio: c over the radical to the power 1 plus ε. The triple 1, 1, 2 has ratio 2 to the minus ε.
- **c8b2** `claim` Theorem A, applied at half of ε, keeps every triple with c beyond a bound B below that ratio. So the largest ratio occurs among the triples with c at most B.
- **c8b3** `claim` For ε equal to u over v, the ratios raised to the power v are fractions of integers, compared exactly by cross multiplication.
- **c8b4** `claim` The cutoff makes this an exhaustive search that terminates, with a bound far beyond a practical computation. The manuscript attributes this explicit cutoff to a companion manuscript on Vojta's conjecture.

## c9 · What the Lean source checks

<!-- passage -->
- **c9b1** `lean` In the pinned Lean source, the three statements have proof bodies. The multiplier form applies a rational reduction to a finite obstruction; the other two forms follow from it.
- **c9b2** `interp` Comparator is the acceptance check. It compares the solution with a challenge file of statement templates under the same theorem names, and permits only three axioms.

<!-- passage -->
- **c9b3** `interp` We read the statements and proof bodies; we have not yet rebuilt the development or run Comparator. Independent refereeing of the manuscripts remains pending.
- **c9b4** `lean` The effective statements have their own configuration. Their least-multiplier results take a logarithmic bound as a hypothesis, and the effective solution supplies it.
- **c9b5** `interp` So abc now has a claimed proof, and a Lean source whose statements match MathDB on our reading. A later version will report our build and check.
