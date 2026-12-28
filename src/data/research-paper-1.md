# Measuring Before Claiming: Corpus Structure, Fairness, and a Responsible Evaluation Design for AI Explanations in a 317,948-Item Open Practice Bank

**Author:** Muhammad Matti Ul Hasnain
**Affiliation:** MIHORA (study.mihora.tech; mihora.tech). The author is an independent researcher and the founder-engineer of MIHORA. This is an independent research paper, not an official Virtual University publication.
**Date:** 28 December 2026
**Version:** 3.0 (detailed)
**Canonical version:** https://mihora.tech/research/measuring-before-claiming-open-practice-bank/
**Status:** Not peer reviewed. AI assistance disclosed at the end of this article.

## Abstract

Large open practice banks are increasingly paired with generative artificial intelligence (AI) explanations, yet the quality, fairness, and misuse profile of such explanations is usually asserted before it is measured. This article reports a complete-census empirical study of MIHORA, an open practice platform serving Virtual University students, and uses the measured structure of its corpus to specify a responsible, pre-registered evaluation programme for AI-generated multiple-choice question (MCQ) explanations. The published corpus comprises 317,948 items: 269,224 MCQs across 435 subjects and 11,067 declared topics, and 48,724 published subjective questions (49,962 source items before within-subject deduplication of 1,238 items), split between 3-mark (27,272 source items) and 5-mark (22,690) questions. Coverage is broad and deep at the median (515 MCQs and 75 subjective questions per subject) and moderately concentrated (Gini coefficients of 0.397 for MCQs and 0.378 for subjective questions; the top 100 subjects hold 47.9% of MCQs and 46.6% of subjective source items). Correct-answer position is close to uniform (23.75%–26.35% across the four positions; χ²(3) = 387.83, *p* < .001, Cohen's *w* = 0.038), a small positional tilt that option shuffling at delivery neutralises. Subjective model answers scale sharply with marks (3-mark *M* = 80.86 words; 5-mark *M* = 179.03 words; Cohen's *d* = 6.19), evidencing a marking-aligned answer discipline. MCQ and subjective coverage correlate strongly across subjects (Pearson *r* = .67, 95% CI [.61, .72]; Spearman ρ = .75), so the two instruments reinforce one another. Exact-normalised duplicate redundancy is 6.46% of MCQs and 4.06% of subjective source items, decomposed into within- and cross-subject components. Building on these measurements, the article specifies stratified sampling, a human rating rubric, per-subject fairness floors, graded-work misuse safeguards, and the statistical basis for sample sizes. The contribution is a reproducible measurement of a large open educational corpus and a transferable protocol for introducing AI explanations without overstating their effects.

**Keywords:** generative AI; education; AI-generated explanations; multiple-choice questions; corpus analysis; fairness; academic integrity; open learning resources; evaluation design

## 1. Introduction

A practice question with instant feedback tells a student whether an answer was right. A practice question with a sound explanation can teach why it was right, why each alternative fails, and which concept to revisit. That difference is the educational case for adding AI-generated explanations to a large MCQ bank — and it is also where the principal risks enter. A fluent but incorrect explanation converts a correctable error into a confidently held misconception. A correct explanation consumed inside graded work, rather than practice, converts learning support into academic misconduct. An explanation system that performs strongly in some subjects and weakly in others quietly advantages students according to the subject they happen to study.

This article addresses those three risks — inaccuracy, misuse, and unevenness — from an empirical starting point. Rather than beginning with a model and searching for a justification, it begins with the corpus: what exists, how it is distributed across 435 subjects and 41 subject-code families, where coverage is deep, where it is thinner, and what structural properties (answer-position balance, option-length cues, marks-aligned answer length, topic and unit organisation, duplication) an explanation system will inherit. The measured corpus then determines the evaluation design. Sampling strata, fairness floors, and release criteria are derived from the actual distribution of material, not from an assumed uniform bank.

The setting is MIHORA (study.mihora.tech), an open study platform oriented to Virtual University students, built and operated by the author, an independent researcher and the founder-engineer of MIHORA. The platform provides a Demo Exam with instant feedback over 269,224 MCQs and a subjective bank of 48,724 published solved questions. AI explanations for MCQs are in preparation. This article therefore makes two kinds of contribution, kept explicitly separate throughout. First, it contributes completed empirical work: a reproducible descriptive, distributional, and structural analysis of the full corpus (Sections 4–5, with complete data in Appendix A). Second, it contributes a pre-registered design for evaluating explanations once generated, with hypotheses, sampling, rubric, fairness criteria, and misuse safeguards fixed in advance (Sections 6–7). Keeping completed measurement and prospective design clearly separated is itself part of the method: no explanation-quality or learning-effect claim is made before explanation data exist.

## 2. Research Questions and Hypotheses

**RQ1 (Corpus structure).** How are MCQs and subjective questions distributed across 435 subjects, 41 code families, 11,067 topics, and 10,887 subjective units, and what does that distribution imply for equitable explanation coverage?

**RQ2 (Structural quality signals).** Do structural properties of the corpus — correct-answer position balance, option-length patterns, question length, duplication, and marks-aligned answer length — support reliable explanation generation and fair practice?

**RQ3 (Fairness).** How uneven is coverage across subjects, measured distributionally, and what per-subject criteria should govern explanation release so that quality does not depend arbitrarily on a student's subject?

**RQ4 (Misuse).** Through which pathways could practice explanations be misused in graded work, and which design safeguards address each pathway?

**RQ5 (Evaluation design).** What sampling, rating, and reporting protocol can estimate explanation correctness overall, per family, and per subject with known precision?

Corresponding hypotheses, stated before explanation data exist:

- **H1.** Coverage will be broad but right-skewed: a minority of subjects will hold a disproportionate share of items, requiring stratified rather than simple random sampling for evaluation.
- **H2.** Correct-answer positions will be approximately uniform, with at most a small positional tilt correctable at delivery.
- **H3.** Subjective answer length will increase with marks, consistent with a marking-aligned answer structure.
- **H4.** MCQ and subjective coverage will correlate positively across subjects, indicating complementary depth.
- **H5 (prospective).** Explanation correctness will vary by subject family (for example, formula- and code-heavy versus terminology-heavy subjects); a global average alone will therefore be an insufficient fairness criterion. This hypothesis is to be tested under the protocol in Section 6.

## 3. Literature Review

### 3.1 Feedback and Tutoring

Formative feedback — information communicated to the learner intended to modify thinking or behaviour to improve learning — is among the most studied levers in education, and its effects depend on specificity, timing, and task alignment rather than on volume alone (Shute, 2008). Hattie and Timperley (2007) model effective feedback as answering three questions for the learner: where am I going, how am I going, and where to next; an MCQ explanation that only restates the keyed answer addresses the second question weakly and the third not at all, which is why the rubric in Section 6 rates distractor reasoning and topic grounding, not correctness of the final answer alone. Intelligent tutoring systems, which operationalise feedback at scale, show a median effect of 0.66 standard deviations over conventional instruction across 50 controlled evaluations, although effects are substantially smaller on standardised tests than on locally developed tests, underlining that evaluation design shapes measured impact (Kulik & Fletcher, 2016). VanLehn (2011) similarly found step-based intelligent tutoring systems (*d* = 0.76) approaching human tutoring (*d* = 0.79) against no tutoring, with the granularity of feedback — answer-level versus step-level — driving the difference. Two lessons carry into the present work: explanations should be treated as formative feedback whose quality must be rated directly, and outcome measurement must use instruments independent of the practice material itself.

### 3.2 Large Language Models in Education

Kasneci et al. (2023) surveyed opportunities and challenges of large language models for education, identifying content creation, engagement, and personalisation as benefits, and bias, misuse, over-reliance, and the need for continuous human oversight and fact-checking competence as challenges requiring explicit strategy. UNESCO's guidance for generative AI in education and research similarly requires institutions to validate systems for ethical and pedagogical appropriateness, and frames deployment around human agency, inclusion, and equity (Miao & Holmes, 2023). The protocol in Section 6 operationalises that validation requirement at platform scale: human rating, per-subject floors, and misuse safeguards are specified before release, not retrofitted after complaints.

### 3.3 Hallucination and Fluent Error

Ji et al. (2023) surveyed hallucination in natural language generation, distinguishing intrinsic hallucination (output contradicting the source) from extrinsic hallucination (output unverifiable from the source), and reviewed human evaluation as a core measurement approach. For MCQ explanations the distinction is directly applicable: an explanation that contradicts the keyed answer or the topic material is intrinsically faulty, while one that introduces unverifiable claims is extrinsically risky even when its conclusion is correct. Bender et al. (2021) added the complementary warning that fluent synthetic text invites readers to impute understanding where none is guaranteed, and that large web-derived corpora encode hegemonic viewpoints — a fairness concern that motivates per-subject, rather than only global, quality reporting.

### 3.4 Academic Integrity

Cotton et al. (2024) examined academic integrity in the era of ChatGPT, arguing that generative AI widens access to contract-cheating-like assistance and that institutional responses should combine clear guidelines, assessment design, and student education rather than relying on detection alone. Section 7 adopts that position for a practice platform: the design goal is to keep explanations in the practice context, label permitted use clearly, and avoid facilitating graded submission.

### 3.5 Gap Addressed

Prior work establishes that feedback can help, that language models can mislead fluently, and that integrity risks are real. What is comparatively scarce is corpus-grounded evaluation design for explanation systems attached to very large open practice banks, where the unit of fairness is the subject and the sampling frame is hundreds of thousands of items. This article supplies that grounding for one such bank and a protocol intended to transfer to others.

## 4. Methodology

### 4.1 Research Design

The completed component is a **complete-census descriptive and distributional study** of two linked corpora, with inferential statistics used only for defined distributional comparisons (answer-position uniformity, cross-corpus association, marks-group separation) and for precision statements that support the prospective design. No sampling was performed for corpus statistics: every subject file and every item in both archives was enumerated, so corpus counts carry no sampling error. Confidence intervals reported for census quantities (e.g., bootstrap intervals for Gini coefficients, Wilson intervals for proportions) are **model-based precision statements** — they quantify how precisely the same quantity would be estimated under resampling of subjects or items, which is the relevant uncertainty for generalising to future corpus growth and for planning the explanation-evaluation sample — not corrections to the census values themselves. The prospective component is a **pre-registered evaluation design** (Section 6): hypotheses, strata, rubric, fairness floors, and analysis choices fixed before explanation data exist.

### 4.2 Corpus and Instruments

Two archives, analysed in full on 28 December 2026, constitute the instruments of measurement; their provenance (file sizes and SHA-256 hashes) is recorded in Appendix A, Table A5, so any future re-analysis can confirm it is operating on identical inputs.

1. **MCQ corpus.** 435 subject files (one JSON file per subject code) containing 269,224 MCQs. Each subject record carries `subject_code`, a `topics` dictionary mapping topic numbers to topic names, a declared `mcq_count`, and an `mcqs` list. Each item carries `id`, `question`, `options` (four), `correct_index`, `correct_option`, `topic_number`, and `topic_name`. Subjects collectively declare 11,067 topics.
2. **Subjective corpus.** 435 subject files containing 49,962 source questions. Each subject record carries `subject`, `title`, `total_questions`, and a `subjective` list; each item carries `marks` (3 or 5), `question`, `answer` (model answer), `unit`, and `unit_title`. After within-subject deduplication of 1,238 items, 48,724 questions are published in the live subjective bank; source and published counts reconcile exactly (49,962 − 1,238 = 48,724), and the analysis independently reproduces the 1,238 figure (Section 5.6), confirming that published deduplication is within-subject exact-normalised matching.

The unit of analysis varies by question and is stated with every result: the **item** (269,224 MCQs; 49,962 subjective source items) for structural signals; the **subject** (*n* = 435) for coverage, concentration, and cross-corpus association; the **topic** (*n* = 11,068 used topic cells) and **unit** (*n* = 10,887 subject–unit cells) for organisation; and the **family** (*n* = 41 alphabetic code prefixes, e.g., CS, ENG, MGT) for curriculum-level comparison. Family is defined mechanically as the leading alphabetic prefix of the subject code, which is reproducible and matches how codes are read by students, while recognising that related prefixes (e.g., MGT and MGMT; STA, STAT, and DSTA) remain distinct rows in the complete family table (Appendix A, Table A1) rather than being merged by judgement.

### 4.3 Procedure

The analysis proceeded in fixed steps, implemented in `analysis-v3.py` (Section 4.6):

1. **Inventory and integrity checks.** Every file in both archives was opened and parsed; declared counts (`mcq_count`, `total_questions`) were compared with actual list lengths; field presence and validity were checked item by item (empty questions, missing or out-of-range `correct_index`, `correct_option` matching `options[correct_index]`, duplicate item IDs within subject, empty options, duplicate options within an item, topic numbers absent from the declared topic dictionary, topic-name agreement, missing unit titles).
2. **Coverage measurement.** Per-subject item counts for both corpora; deciles, quartiles, mean, median, standard deviation, coefficient of variation, and skewness; concentration shares (top 5/10/20/50/100/150/200 subjects); Lorenz shares (item share held by the poorest 10%–100% of subjects); Gini coefficients with bootstrap intervals; threshold counts (subjects below 100/200/300/500/1,000 items).
3. **Organisation measurement.** Topics per subject, items per topic, declared versus used topics; subjective units per subject, items per unit, and marks composition per unit.
4. **Structural measurement.** Option-count distribution; correct-answer position distribution with chi-square test, standardised residuals, Wilson intervals, and effect sizes; question, option, correct-option, and distractor word lengths; paired correct-minus-distractor length difference and longest/shortest-option cue rates; subjective question and answer lengths overall and by marks, with group-separation effect sizes.
5. **Duplication measurement.** Exact duplicates under normalised text matching (lowercasing, punctuation removal via `\W+` → space, whitespace collapsing), decomposed into total extra copies, duplicate groups, multiplicity distribution, within-subject extra copies, and cross-subject groups.
6. **Cross-corpus measurement.** Subject-matched Pearson and Spearman correlations with Fisher confidence interval, ordinary least squares (OLS) regression of subjective on MCQ counts, and the per-subject ratio of subjective questions per 100 MCQs.
7. **Family measurement.** For each of the 41 prefixes: subjects, MCQ and subjective volumes and shares, median items per subject, topics, mean/median question lengths, mean answer length, 3-mark share, and first-position correct-answer share.
8. **Design calculations.** Worst-case and anticipated-proportion sample sizes for explanation evaluation at ±1 to ±5 percentage-point margins, and per-subject quota totals.

### 4.4 Analysis Methods and Formulas

Descriptive statistics use population standard deviations for census quantities (sample values are retained in the analysis output). Percentiles use linear interpolation. The principal formulas are:

**Gini coefficient** (per-subject counts *x*₁ ≤ … ≤ *x*ₙ, *n* = 435):

> *G* = [2 Σᵢ *i·x*ᵢ] / [*n* Σᵢ *x*ᵢ] − (*n* + 1)/*n*

*G* = 0 denotes equal counts across subjects; *G* approaches 1 under maximal concentration. Bootstrap 95% intervals resample subjects with replacement (*B* = 10,000, seed 20261228) and take the 2.5th–97.5th percentiles.

**Chi-square goodness of fit** (correct-answer position against uniformity, expected count *E* = 269,224/4 = 67,306 per position):

> χ² = Σ (*O* − *E*)²/*E*,  *df* = 3

with standardised residuals (*O* − *E*)/√*E*, Cohen's *w* = √(χ²/*N*), and Cramér's *V* = √(χ²/(*N*·(*k* − 1))) for *k* = 4 positions (Cohen, 1988).

**Wilson score interval** for a proportion *p̂* = *k*/*n* (Wilson, 1927), with *z* = 1.96:

> [ *p̂* + *z*²/(2*n*) ± *z*√(*p̂*(1−*p̂*)/*n* + *z*²/(4*n*²)) ] / [1 + *z*²/*n*]

**Pearson correlation** between per-subject MCQ (*x*) and subjective (*y*) counts, with Fisher *z* interval: *z* = atanh(*r*), *SE* = 1/√(*n* − 3), interval back-transformed by tanh. Spearman's ρ provides the rank-based robustness check. OLS slope and intercept quantify the average subjective increment per additional MCQ.

**Effect sizes.** Cohen's *d* uses the pooled standard deviation, *d* = (*M*₁ − *M*₂)/*s*ₚ (Cohen, 1988); the paired variant *d*z divides the mean paired difference by its standard deviation. The Mann–Whitney *U* test and the probability that a randomly drawn 5-mark answer exceeds a randomly drawn 3-mark answer quantify marks-group separation without normality assumptions.

**Sample size** for estimating a proportion with margin *e* at 95% confidence: *n* = 1.96²·*p*(1−*p*)/*e*², evaluated at the worst case *p* = .5 and at anticipated unacceptable rates *p* = .10 and *p* = .05.

### 4.5 Validity and Reliability

**Construct validity.** The constructs are operationalised narrowly and transparently: coverage is item counts per subject; fairness of coverage is distributional inequality (Gini, Lorenz, concentration); structural quality signals are position balance, length patterns, and duplication — explicitly *signals*, not measures of item correctness, difficulty, or teaching quality, which require response data and expert review and are scoped as future work (Section 9). **Internal validity** of the census is protected by the integrity checks in step 1 of the procedure: any mismatch between declared and actual structure is counted and reported (Table 2), not silently cleaned. **Reliability** is computational: the analysis is deterministic, the single stochastic element (bootstrap) is seeded, and archive hashes fix the inputs; re-running the script on the same archives reproduces every number. **External validity** is claimed for the protocol, not the point estimates: another institution should re-measure its own corpus with the same procedure rather than import these distributions. The author–operator position is disclosed; mitigation is by census (no selective sampling), pre-registered prospective criteria, reproducible scripts, and independent human rating in the evaluation phase.

### 4.6 Ethics and Reproducibility

No student-level or personal data were analysed. The corpus consists of practice questions and model answers published for student study. The evaluation design involves human rating of generated text, not experimentation on students; any future learning-effect study will require appropriate consent and institutional consideration before involving participants. Misuse safeguards are designed to protect academic integrity without restricting legitimate study.

All results derive from `analysis-v3.py`, retained with this article's working files, run as:

```
python3 ~/workspace/research-history-28dec/analysis-v3.py > ~/workspace/research-history-28dec/analysis-v3-output.txt
```

The complete output is saved as `analysis-v3-output.txt`; every number in Sections 5–6 and Appendix A appears in that output. Input archives are identified by SHA-256 hash in Table A5. Software: Python with NumPy 1.26.4 and SciPy (versions recorded in the output header).

## 5. Results

### 5.1 Scale, Coverage, and Concentration (RQ1, RQ3; H1)

Table 1 summarises the census. Coverage is comprehensive in breadth — all 435 subjects carry both MCQ and subjective material, with no subject present in one corpus and absent from the other — and deep at the median: half of all subjects offer at least 515 MCQs and 75 subjective questions. The smallest subject still provides 70 MCQs (CS511 Web Systems and Technologies) and 20 subjective questions (BT614 Industrial Biotechnology (Practical); CS511), a usable practice set rather than a token presence. Only 4 subjects (0.92%) hold fewer than 100 MCQs, while 366 (84.1%) hold fewer than 1,000, locating the typical subject in the hundreds rather than the thousands.

**Table 1**
*Census Summary: MCQ and Subjective Corpora (435 Subjects Each)*

| Measure | MCQs | Subjective (source) |
|---|---:|---:|
| Items | 269,224 | 49,962 |
| Published items | 269,224 | 48,724 |
| Share of published corpus | 84.68% | 15.32% |
| Mean per subject | 618.91 | 114.86 |
| Median per subject | 515 | 75 |
| *SD* (population) | 491.19 | 93.07 |
| Coefficient of variation | 0.794 | 0.810 |
| Skewness | 2.162 | 3.860 |
| Q1–Q3 per subject | 242.5–830.5 | 48–180 |
| Minimum per subject | 70 | 20 |
| Maximum per subject | 3,782 | 1,110 |
| Gini coefficient | 0.397 | 0.378 |
| Gini bootstrap 95% CI | [0.371, 0.422] | [0.353, 0.407] |

*Note.* Combined published total = 317,948; combined source total = 319,186. Bootstrap: *B* = 10,000 subject resamples, seed 20261228.

Both distributions are right-skewed (mean above median; skewness 2.16 and 3.86), supporting H1. Deciles make the shape exact (Table A2): the 10th-percentile subject holds 173 MCQs and 40 subjective questions; the 90th-percentile subject holds 1,166.6 MCQs and 225 subjective questions — a 6.7-fold and 5.6-fold spread between those deciles. Concentration is moderate rather than extreme (Table A3): the top 10 subjects hold 9.51% of MCQs and 8.21% of subjective items; the top 50 hold 29.98% and 26.22%; the top 100 hold 47.88% and 46.55%; the top 200 hold 75.36% and 75.73%. Symmetrically, the poorest half of subjects holds 21.08% of MCQs and 21.59% of subjective items (Lorenz shares, Table A3). A Gini near 0.38–0.40 with these Lorenz shares describes a bank in which a typical subject is well supplied while a long tail of smaller subjects exists — precisely the structure that makes simple item-level random sampling unrepresentative (large subjects would supply three quarters of any item sample from fewer than half of subjects) and stratified-by-subject sampling necessary.

The largest subjects are MGT522 Introduction to Public Policy (3,782 MCQs; 1,110 subjective; 223 topics), CS101 Introduction to Computing (3,499 MCQs), CS201 Introduction to Programming (3,132 MCQs; 300 subjective), CS601 Data Communication (2,626), and MTH622 Vectors and Classical Mechanics (2,318 MCQs; 744 subjective); the largest subjective subjects after MGT522 and MTH622 are ZOO519 Animal Physiology (512), CS201 (300), and ZOO603 Principles of Fish Biology (280) (full extremes in the analysis output). By family (Table A1), computer science dominates MCQ volume (CS: 52,927 items, 19.66%, across 74 subjects), followed by English (ENG: 28,311, 10.52%), education (EDU: 26,734, 9.93%), and management (MGT: 26,564, 9.87%, with a further 5,404 under MGMT). Family medians differ sharply from family totals — CS has the largest total but a median of only 362 MCQs per subject, against 888 for EDU and 852 for ENG — because CS breadth (74 subjects) spreads volume thinly per subject. Explanation evaluation must therefore stratify by subject within family, not by family totals.

### 5.2 Corpus Integrity (Evidence Base)

Table 2 reports the integrity checks. The corpus is structurally clean: every MCQ has exactly four options, a valid keyed answer, a non-empty question, and a `correct_option` identical to `options[correct_index]`; declared counts match actual counts in every file of both corpora; no item ID repeats within a subject. Three small anomaly classes were counted, not removed: 1,570 items (0.58%) contain a duplicated option text within the item; 28 items (0.010%) reference a topic number absent from the subject's declared topic dictionary; 5 subjective items (0.010%) lack a unit title. These rates are two to three orders of magnitude below the corpus size and are reported here as the evidence base for the structural claims that follow; each class is directly addressable by a validation rule in the generation pipeline (Section 6).

**Table 2**
*Integrity Checks (Census)*

| Check | MCQs (*N* = 269,224) | Subjective (*N* = 49,962) |
|---|---:|---:|
| Declared count ≠ actual count (files) | 0 | 0 |
| Empty question | 0 | 0 |
| Empty answer | — | 0 |
| Missing/invalid correct index | 0 | — |
| `correct_option` ≠ keyed option | 0 | — |
| Options per item ≠ 4 | 0 | — |
| Empty option in item | 0 | — |
| Duplicate option text within item | 1,570 (0.58%) | — |
| Duplicate item ID within subject | 0 | — |
| Topic number not declared | 28 (0.010%) | — |
| Missing unit title | — | 5 (0.010%) |
| Subjects unmatched across corpora | 0 | 0 |

### 5.3 Topic and Unit Organisation (RQ1)

The 435 subjects declare 11,067 topics (mean 25.44, median 16, range 5–223 per subject; Q1–Q3 = 12–45). Every declared topic contains at least one MCQ; counting the 28 items whose topic number is undeclared as one additional used cell gives 11,068 used topic cells. Items per topic average 24.32 (median 18; Q1–Q3 = 15–24; range 1–436), and the distribution is concentrated at curriculum-lecture scale: 62.04% of topics hold 11–20 MCQs and 20.93% hold 21–30, while only 0.97% hold 10 or fewer and 1.66% hold 101 or more (Figure-data Table A4). Topic metadata is thus present and populated for effectively every item, giving explanation generation a curriculum anchor for each question: an explanation can be grounded in the named topic rather than generated from the question text alone, and evaluation can be stratified by topic within subject.

The subjective corpus mirrors this organisation in units: 10,887 subject–unit cells (mean 25.03, median 15, range 5–222 units per subject), 4.59 items per unit on average (median 4; 94.54% of units hold 1–5 items), and 99.6% of units (10,843 of 10,887) contain both 3-mark and 5-mark questions (44 units contain only 3-mark; none contains only 5-mark). The near-universal mixing of marks within units means a student practising a unit encounters both short- and long-answer demands on the same material — the constructed-response analogue of the MCQ topic structure, and a ready-made stratification variable for any future subjective-explanation evaluation.

### 5.4 Answer Position and Option-Length Cues (RQ2; H2)

Correct-answer positions distribute close to uniform, with a small tilt toward earlier positions (Table 3). With 269,224 items the tilt is statistically decisive (χ²(3) = 387.83, *p* < .001) but practically small: Cohen's *w* = 0.038 and Cramér's *V* = 0.022 are below conventional small-effect thresholds, and the full spread is 2.60 percentage points. H2 is supported. Standardised residuals localise the tilt to the first position (+14.00) and fourth (−12.99). Family-level first-position shares (Table A1) range from 15.8% (URD, 1 subject) and 23.3% (MKT) to 31.8% (DSTA, 1 subject) and 28.6% (MGTE, 1 subject); among large families, CS shows the strongest first-position share (28.5%) and PSY the weakest (24.7%), so the global tilt is not uniform across the curriculum. The design implications are standard and sufficient: shuffle option order per attempt, which removes any exploitable positional cue, and reference options by content rather than fixed letter in generated explanations.

**Table 3**
*Correct-Answer Position Distribution (N = 269,224; Expected = 67,306 per Position)*

| Position | Items | Share | Wilson 95% CI | Std. residual |
|---|---:|---:|---:|---:|
| 1st | 70,938 | 26.35% | [26.18, 26.52] | +14.00 |
| 2nd | 68,047 | 25.28% | [25.11, 25.44] | +2.86 |
| 3rd | 66,303 | 24.63% | [24.47, 24.79] | −3.87 |
| 4th | 63,936 | 23.75% | [23.59, 23.91] | −12.99 |

*Note.* χ²(3) = 387.83, *p* < .001; Cohen's *w* = 0.038; Cramér's *V* = 0.022.

Option-length cues are negligible. Options average 4.94 words (median 2); correct options average 5.26 words (median 2) against a per-item mean distractor length of 4.83 words (median 2.33). The paired correct-minus-distractor difference averages +0.43 words with *d*z = 0.024 — a trivial effect inflated in the mean by a small number of very long options (401 of 1,076,896 options exceed 50 words; maximum 6,861 words, consistent with code- or passage-length options). The median paired difference is 0; the correct option is longer than the average distractor in 34.72% of items, equal in 32.75%, and shorter in 32.54%. The correct option is uniquely the longest in 18.96% of items — below the 25% expected under length–correctness independence — and uniquely the shortest in 8.38%, with ties for longest in 40.32%. A "pick the longest option" strategy therefore performs worse than chance on uniquely-longest items, and no length cue of practical value exists for test-wise exploitation; explanations likewise cannot be validated or gamed by length heuristics.

### 5.5 Question Length by Family (RQ2)

MCQ questions average 17.71 words (median 15; Q1–Q3 = 9–24; 99.0% at most 50 words; 227 items, 0.084%, exceed 100 words, consistent with passage- and code-based stems). Subjective questions average 13.95 words (median 13; Q1–Q3 = 10–18; maximum 49). The difference is small (*d* = 0.14). Family means vary by a factor of about five (Table A1): the longest MCQ stems occur in MCM (mean 26.6, median 24 words), PSC (24.3), MGT (23.4), and PSY (22.6); the shortest in URDU (5.2), URD (5.9), GSC (6.8), NTBT (7.0), and CHE (8.2) — terminology-recognition families versus scenario- and passage-based families. Subjective question length by family ranges from 4.9 words (STAT) and 5.2 (CHE) to 18.9 (PSYCH) and 18.4 (MEDU). This heterogeneity is direct evidence for H5's premise: explanation generation faces materially different input regimes by family (short factual stems versus long scenario stems), so correctness must be estimated per family rather than assumed constant.

### 5.6 Duplication (RQ2)

Exact-normalised duplication is quantified and decomposed in Table 4. For MCQs, 251,827 unique normalised questions underlie 269,224 items: 17,397 extra copies (6.46%, Wilson 95% CI [6.37, 6.56]) in 8,950 duplicate groups covering 26,347 items (9.79%). Of the extra copies, 10,935 are within-subject repeats and 6,462 arise across subjects (4,838 groups span more than one subject), reflecting shared foundational material across related subjects. Multiplicity is mostly low — 6,006 groups appear twice and 1,299 three times — with a long tail: the largest group appears 535 times across 7 subjects (concentrated in EDU654, ENG101, ENG201, EDU604, and ENG301), a generic-item pattern rather than subject content. For subjective items, 47,936 unique questions underlie 49,962 source items: 2,026 extra copies (4.06%, 95% CI [3.89, 4.23]), of which 1,238 are within-subject — exactly the published deduplication count, independently reproducing the source-to-published reconciliation — and 788 cross-subject. In a practice context, repeated exposure to equivalent items supports spaced rehearsal; for evaluation, duplication matters because sampling items independently could rate the same question twice, so the Section 6 design samples unique normalised questions. Full multiplicity distributions are in Table A4.

**Table 4**
*Exact-Normalised Duplication Decomposition*

| Measure | MCQs | Subjective (source) |
|---|---:|---:|
| Items | 269,224 | 49,962 |
| Unique normalised questions | 251,827 | 47,936 |
| Extra copies | 17,397 (6.46%) | 2,026 (4.06%) |
| Wilson 95% CI for extra-copy share | [6.37, 6.56] | [3.89, 4.23] |
| Duplicate groups | 8,950 | 1,510 |
| Items in duplicate groups | 26,347 (9.79%) | 3,536 (7.08%) |
| Within-subject extra copies | 10,935 | 1,238 |
| Cross-subject extra copies | 6,462 | 788 |
| Cross-subject groups | 4,838 | 743 |
| Maximum multiplicity | 535 | 25 |

### 5.7 Marks-Aligned Subjective Answers (RQ2; H3)

Model answers scale cleanly and sharply with marks (Table 5). A 5-mark answer averages 179.03 words against 80.86 for 3-mark — a difference of 98.17 words, a ratio of 2.21, and Cohen's *d* = 6.19, an exceptionally large separation: a randomly drawn 5-mark answer is longer than a randomly drawn 3-mark answer with probability .998 (Mann–Whitney *U* = 617,363,793, *p* < .001). Medians track means (81 and 178), coefficients of variation are small (0.161 and 0.105), and the distributions barely overlap: 96.39% of 3-mark answers fall in 51–100 words, while 86.31% of 5-mark answers fall in 151–200 words (Figure-data Table A4). Words per mark rise from 26.95 (3-mark) to 35.81 (5-mark), so longer answers are not merely proportionally longer — they carry more elaboration per mark, consistent with marking schemes that reward developed argument at higher marks. H3 is strongly supported. Overall answer length averages 125.44 words (median 97), the bimodal mixture of the two marks regimes. For explanation design, this provides a calibrated length reference: explanations can be targeted to the depth the marking scheme rewards, instead of a single uniform verbosity, and answer-length discipline of this tightness indicates a coherent source structure on which generation can build.

**Table 5**
*Subjective Answer Length by Marks (Words)*

| Marks | Questions | Share | *M* | *SD* | Median | Q1–Q3 | Range |
|---|---:|---:|---:|---:|---:|---:|---:|
| 3 | 27,272 | 54.6% | 80.86 | 13.00 | 81 | 72–90 | 3–129 |
| 5 | 22,690 | 45.4% | 179.03 | 18.75 | 178 | 168–191 | 52–307 |

*Note.* Mean difference = 98.17 words; ratio = 2.21; Cohen's *d* = 6.19; *P*(5-mark > 3-mark) = .998.

Family mean answer lengths range from 106.1 words (PHY) and 106.3 (PAK) to 145.2 (MEDU), 143.4 (BNK), and 141.3 (PSYCH) (Table A1), partly reflecting each family's 3-mark share (50.0% in many families; up to 60.0% in ACC, ETH, and DSTA). The marks discipline is thus corpus-wide, with family-level verbosity differences that explanation length targets should respect.

### 5.8 Cross-Corpus Complementarity (RQ1, RQ3; H4)

Per-subject MCQ and subjective counts correlate at *r* = .67, 95% CI [.61, .72], *p* < .001, *R*² = .447, with Spearman ρ = .75 confirming the association is monotonic and not driven solely by the largest subjects. The OLS fit, subjective = 36.46 + 0.1267 × MCQ (slope *SE* = 0.0068), implies about 12.7 additional subjective questions per additional 100 MCQs. The median subject provides 22.2 subjective questions per 100 MCQs (mean 21.03; Q1–Q3 = 17.1–25.9; range 2.1–47.6). H4 is supported: subjects with deep MCQ coverage generally also carry deep subjective coverage, so a student can move between recognition practice (MCQ) and constructed-response practice (subjective) within the same subject. For fairness, explanation quality in a subject can be cross-checked between the two instruments; for sampling, the correlation means subject size is a single dominant stratification variable for both corpora.

### 5.9 Hypothesis Summary

H1 (right-skewed coverage) is supported by skewness, deciles, concentration, and Lorenz shares in both corpora. H2 (near-uniform answer position) is supported: a statistically detectable but practically trivial tilt (*w* = 0.038). H3 (marks-aligned answer length) is strongly supported (*d* = 6.19; separation probability .998). H4 (positive cross-corpus association) is supported (*r* = .67; ρ = .75). H5 remains prospective and is addressed by the design in Section 6, with family heterogeneity in question length, position tilt, and answer length (Sections 5.4, 5.5, 5.7) establishing that family is a meaningful stratum.

## 6. Pre-Registered Evaluation Design for AI Explanations (RQ5; H5)

The corpus measurements determine the evaluation protocol. This section is fixed before explanation data exist.

**Sampling frame and strata.** The frame is the 251,827 unique normalised MCQs (Section 5.6), so no question is rated twice under duplication. Sampling is stratified random with subject as the primary stratum and topic within subject as the secondary stratum, because coverage concentration (top 200 subjects = 75.36% of items) would otherwise swamp small subjects, and because topic is the grounding unit for generation (Section 5.3). Allocation combines a per-subject minimum quota with proportional allocation above the minimum, and per-family quotas sufficient to test H5.

**Sample size.** Table 6 gives the statistical basis. For the headline unacceptable-rate estimate, 385 explanations yield a 95% margin of ±5 percentage points under the worst-case proportion; at an anticipated unacceptable rate of 10%, 385 ratings yield ±3.00 points, and 1,000 ratings yield ±1.86 points. The operational design targets per-subject estimation: 10 ratings per subject (4,350 total) yields a headline worst-case margin of ±1.49 points (±0.89 at *p* = .10) while giving every subject, including the smallest, a direct estimate; 20 per subject (8,700 total) tightens this to ±1.05 points. Per-subject rates from small quotas are reported with Wilson intervals (Wilson, 1927) and pooled with family estimates, never as bare percentages.

**Table 6**
*Sample Sizes for Estimating an Unacceptable Rate (95% Confidence)*

| Margin | *p* = .50 (worst case) | *p* = .10 | *p* = .05 |
|---|---:|---:|---:|
| ±5 points | 385 | 139 | 73 |
| ±3 points | 1,068 | 385 | 203 |
| ±2 points | 2,401 | 865 | 457 |
| ±1 point | 9,604 | 3,458 | 1,825 |

*Note.* *n* = 1.96²·*p*(1−*p*)/*e*². Quota totals: 5/subject = 2,175; 10/subject = 4,350; 20/subject = 8,700.

**Rating rubric.** Human reviewers, independent of generation, rate each explanation on: (a) correctness of the reason given for the keyed option; (b) correctness of reasons for rejecting each distractor; (c) absence of invented facts, formulas, or citations; (d) grounding in the item's named topic; and (e) clarity at the subject's level, with length referenced to the marks-aligned discipline of Section 5.7. Each explanation is classified acceptable, acceptable with minor issues, or unacceptable; any false reason for a correct answer is unacceptable by definition, fixed in advance. Following Ji et al. (2023), intrinsic faults (contradicting the key or topic material) and extrinsic faults (unverifiable additions) are recorded separately, because they require different remedies (grounding versus constraint). Items in the anomaly classes of Table 2 (duplicated options; undeclared topic) are flagged in sampling so explanation faults are not confounded with item faults. Inter-rater agreement is estimated on a double-rated subsample and reported with the results.

**Fairness floors and reporting.** Release is per subject, not global. A subject's explanations launch only when its sampled unacceptable rate, with its interval, sits below a pre-set floor; subjects above the floor are withheld and improved, then re-rated on a fresh sample. Reporting includes the headline rate with interval, the full per-subject distribution, family-level rates with intervals (the H5 test), the coverage Gini coefficients of Table 1 as the standing fairness baseline, and intrinsic/extrinsic fault decomposition. Unevenness therefore cannot hide inside an average (Bender et al., 2021; Miao & Holmes, 2023).

**Delivery safeguards implied by measurement.** Option order is shuffled per attempt (Section 5.4); explanations reference options by content, not letter; explanation length targets follow subject-family verbosity (Section 5.7); long-stem families (MCM, PSC, MGT, PSY) and code/formula families receive family-specific rating attention because their input regimes differ (Section 5.5).

**Learning-effect measurement.** No learning claim will be drawn from usage statistics. Any future outcome study will compare practice with explanations against practice with instant feedback only, assessed on unseen items, consistent with the evaluation-alignment caution in Kulik and Fletcher (2016) and the feedback-specificity findings of Shute (2008) and Hattie and Timperley (2007).

**Pre-registration.** Hypotheses H1–H5, strata, rubric, floors, and analysis choices in this section are fixed in this version. Deviations in later versions will be reported as deviations.

## 7. Misuse Risk Analysis: Graded Work (RQ4)

Table 7 maps misuse pathways to design safeguards. Consistent with Cotton et al. (2024) and Kasneci et al. (2023), the emphasis is on guidelines, context separation, and assessment-aware design rather than detection promises. A practice platform cannot guarantee student conduct; it can refuse to facilitate misuse and can make the legitimate use the easiest use.

**Table 7**
*Misuse Pathways and Safeguards by Design*

| Pathway | Mechanism | Safeguard by design |
|---|---|---|
| Direct copying into assignments | Explanation or model answer pasted into graded submission | Explanations labelled as practice aids; guidance on permitted use; no ready-to-submit framing |
| Quiz/exam assistance | Real-time lookup during graded quizzes | Practice context separated from graded contexts; no facilitation features for live assessment |
| Over-reliance | Student reads explanations without attempting items | Attempt-first flow in the Demo Exam: feedback and explanation follow a submitted answer |
| Misconception installation | Fluent incorrect explanation trusted | Human-rated correctness gate and per-subject floors before release (Section 6) |
| Unequal benefit | Strong explanations in some subjects, weak in others | Per-subject release floors and distributional reporting |
| Bulk extraction | Scraping the bank for redistribution | Copyright notice, honeypots, and rate protection that preserve normal crawling and genuine study use |

## 8. Dissemination and Search Integrity

Research outputs from this programme are published under a single canonical version at https://mihora.tech/research/, with adaptations on other platforms pointing their canonical URL to that version, so that syndication strengthens rather than fragments the record. Pages carry accurate structured data (Article/ScholarlyArticle schema), honest modification dates, descriptive internal links from relevant platform pages, and genuine unique content per page; no thin, scaled, duplicated, keyword-stuffed, or hidden-text pages are produced. Each publication passes an article-quality gate before release and after going live. These practices protect the authority of the host domains under search-engine crawling while keeping the research openly discoverable — openness and integrity are treated as complements, not trade-offs.

## 9. Scope and Future Work

This article's empirical scope is the corpus itself: structure, distribution, organisation, duplication, and structural quality signals across 435 subjects. It does not yet measure explanation correctness, student learning outcomes, item difficulty or discrimination, or misuse incidence, because the explanation feature is in preparation and response data are a separate instrument; those measurements are the subject of the pre-registered protocol in Section 6 and of planned extensions — topic-level difficulty modelling from response data, explanation evaluation by subject family (H5), near-duplicate (semantic) analysis beyond exact-normalised matching, and a controlled learning-effect study on unseen items — and will be reported in subsequent versions with the same distributional discipline. The context is one open platform serving Virtual University students; transfer to other institutions should re-measure the local corpus with the Section 4 procedure rather than assume identical distributions. The author–operator position is disclosed and mitigated through census measurement, pre-registered criteria, reproducible scripts, and independent rating in the evaluation phase.

## 10. Conclusion

MIHORA's corpus — 269,224 MCQs and 48,724 published subjective questions across 435 subjects, 41 families, 11,067 topics, and 10,887 subjective units — is broad, deep at the median, topic- and unit-anchored, structurally coherent, moderately concentrated (Gini ≈ 0.38–0.40), near-uniform in answer position with no practical length cue, and sharply marks-aligned in its model answers. Those measured properties are exactly what a responsible AI-explanation programme needs as its foundation: a deduplicated sampling frame of 251,827 unique questions, fairness strata at subject, family, and topic level, length calibration, and cross-instrument checks. The protocol specified here converts that foundation into pre-registered measurement of correctness, fairness, and misuse. The claim of this article is deliberately precise: the corpus is ready to be explained, and the evaluation is ready to judge the explanations. Subsequent versions will report what the judgement finds.

## Ethics Statement

No student-level or personal data were analysed. The corpus consists of practice questions and model answers published for student study. The evaluation design involves human rating of generated text, not experimentation on students; any future learning-effect study will require appropriate consent and institutional consideration before involving participants. Misuse safeguards are designed to protect academic integrity without restricting legitimate study.

## Data and Reproducibility Statement

Corpus counts and distributions were computed by `analysis-v3.py` over the complete MCQ and subjective archives on 28 December 2026, with output saved as `analysis-v3-output.txt` and archive SHA-256 hashes recorded in Table A5. Source and published subjective counts reconcile exactly (49,962 − 1,238 within-subject duplicates = 48,724), independently reproduced by the analysis. The live corpus is available at study.mihora.tech and study.mihora.tech/subjective-bank/.

## Disclosure

**AI assistance:** This article was drafted with AI assistance under the author's direction. All quantitative results were computed from the platform corpus by script and checked against the source data; all references are real publications, cited in APA 7th edition style with DOIs verified against publisher and index records on 28 December 2026. The author is responsible for the content.
**Affiliation and conflicts:** Muhammad Matti Ul Hasnain builds and operates MIHORA, the platform studied. He is an independent researcher and the founder-engineer of MIHORA; this article is independent and is not an official Virtual University publication. It has not been peer reviewed.

## References

Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). On the dangers of stochastic parrots: Can language models be too big? In *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency* (pp. 610–623). Association for Computing Machinery. https://doi.org/10.1145/3442188.3445922

Cohen, J. (1988). *Statistical power analysis for the behavioral sciences* (2nd ed.). Lawrence Erlbaum Associates.

Cotton, D. R. E., Cotton, P. A., & Shipway, J. R. (2024). Chatting and cheating: Ensuring academic integrity in the era of ChatGPT. *Innovations in Education and Teaching International*, *61*(2), 228–239. https://doi.org/10.1080/14703297.2023.2190148

Hattie, J., & Timperley, H. (2007). The power of feedback. *Review of Educational Research*, *77*(1), 81–112. https://doi.org/10.3102/003465430298487

Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys*, *55*(12), Article 248. https://doi.org/10.1145/3571730

Kasneci, E., Sessler, K., Küchemann, S., Bannert, M., Dementieva, D., Fischer, F., Gasser, U., Groh, G., Günnemann, S., Hüllermeier, E., Krusche, S., Kutyniok, G., Michaeli, T., Nerdel, C., Pfeffer, J., Poquet, O., Sailer, M., Schmidt, A., Seidel, T., . . . Kasneci, G. (2023). ChatGPT for good? On opportunities and challenges of large language models for education. *Learning and Individual Differences*, *103*, Article 102274. https://doi.org/10.1016/j.lindif.2023.102274

Kulik, J. A., & Fletcher, J. D. (2016). Effectiveness of intelligent tutoring systems: A meta-analytic review. *Review of Educational Research*, *86*(1), 42–78. https://doi.org/10.3102/0034654315581420

Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. https://doi.org/10.54675/EWZM9535

Shute, V. J. (2008). Focus on formative feedback. *Review of Educational Research*, *78*(1), 153–189. https://doi.org/10.3102/0034654307313795

VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. *Educational Psychologist*, *46*(4), 197–221. https://doi.org/10.1080/00461520.2011.611369

Wilson, E. B. (1927). Probable inference, the law of succession, and statistical inference. *Journal of the American Statistical Association*, *22*(158), 209–212. https://doi.org/10.1080/01621459.1927.10502953

## Appendix A: Evidence Tables

**Table A1**
*Complete Family Table (41 Code Prefixes, Ordered by MCQ Volume)*

| Family | Subjects | MCQs | MCQ share | MCQ median/subject | Topics | Subjective | Subjective share | Subjective median/subject | MCQ question words *M*/Mdn | Subjective question words *M* | Answer words *M* | 3-mark share | Correct in 1st position |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CS | 74 | 52,927 | 19.66% | 362 | 1,502 | 6,515 | 13.04% | 64 | 15.3/13 | 15.8 | 125.5 | 55.1% | 28.5% |
| ENG | 31 | 28,311 | 10.52% | 852 | 1,197 | 5,255 | 10.52% | 180 | 19.1/15 | 12.7 | 132.5 | 53.1% | 26.7% |
| EDU | 31 | 26,734 | 9.93% | 888 | 1,203 | 5,900 | 11.81% | 225 | 20.1/18 | 14.5 | 121.5 | 59.0% | 25.9% |
| MGT | 28 | 26,564 | 9.87% | 794 | 1,255 | 6,133 | 12.28% | 208 | 23.4/22 | 14.7 | 124.8 | 56.8% | 25.6% |
| ZOO | 35 | 18,561 | 6.89% | 390 | 608 | 2,900 | 5.80% | 56 | 12.9/10 | 10.7 | 117.0 | 51.5% | 26.3% |
| PSY | 23 | 16,332 | 6.07% | 777 | 882 | 3,868 | 7.74% | 180 | 22.6/22 | 13.5 | 125.4 | 54.0% | 24.7% |
| MTH | 33 | 12,502 | 4.64% | 218 | 779 | 3,227 | 6.46% | 48 | 13.2/12 | 15.1 | 134.4 | 52.5% | 25.7% |
| MCM | 18 | 12,318 | 4.58% | 745 | 670 | 2,957 | 5.92% | 180 | 26.6/24 | 15.0 | 121.3 | 54.5% | 24.8% |
| BT | 30 | 11,765 | 4.37% | 237 | 318 | 1,248 | 2.50% | 40 | 9.9/8 | 7.7 | 137.3 | 50.0% | 25.4% |
| BIO | 19 | 8,899 | 3.31% | 309 | 243 | 1,124 | 2.25% | 52 | 9.6/8 | 11.7 | 124.8 | 50.0% | 26.4% |
| ECO | 11 | 8,371 | 3.11% | 812 | 382 | 2,056 | 4.12% | 225 | 22.2/20 | 16.3 | 112.8 | 58.9% | 26.9% |
| MGMT | 9 | 5,404 | 2.01% | 614 | 295 | 1,326 | 2.65% | 168 | 20.3/19 | 14.1 | 125.9 | 56.6% | 25.2% |
| FIN | 8 | 5,183 | 1.93% | 450 | 215 | 983 | 1.97% | 72 | 20.0/17 | 10.0 | 128.3 | 56.9% | 26.0% |
| SOC | 10 | 4,703 | 1.75% | 338 | 203 | 1,008 | 2.02% | 87 | 13.8/13 | 14.7 | 131.6 | 50.0% | 25.6% |
| STA | 11 | 4,146 | 1.54% | 174 | 114 | 448 | 0.90% | 40 | 17.0/11 | 10.8 | 118.9 | 50.0% | 26.4% |
| BIF | 7 | 3,573 | 1.33% | 270 | 115 | 490 | 0.98% | 48 | 13.8/9 | 13.9 | 119.4 | 54.7% | 26.7% |
| BNK | 4 | 2,521 | 0.94% | 657 | 115 | 448 | 0.90% | 118 | 21.7/20 | 11.9 | 143.4 | 50.0% | 26.1% |
| ISL | 2 | 2,363 | 0.88% | 1182 | 31 | 124 | 0.25% | 62 | 11.7/11 | 17.4 | 123.8 | 50.0% | 23.7% |
| ACC | 2 | 2,232 | 0.83% | 1116 | 90 | 450 | 0.90% | 225 | 22.6/20 | 15.2 | 118.3 | 60.0% | 26.0% |
| PSYP | 3 | 1,696 | 0.63% | 628 | 123 | 480 | 0.96% | 180 | 17.6/16 | 17.4 | 141.1 | 50.0% | 25.3% |
| MCD | 3 | 1,395 | 0.52% | 421 | 82 | 328 | 0.66% | 60 | 19.2/19 | 14.9 | 119.5 | 50.0% | 25.4% |
| PHY | 2 | 1,262 | 0.47% | 631 | 30 | 120 | 0.24% | 60 | 12.1/10 | 7.0 | 106.1 | 50.0% | 25.0% |
| HRM | 4 | 1,220 | 0.45% | 297 | 72 | 272 | 0.54% | 66 | 13.3/8 | 14.2 | 123.3 | 50.0% | 26.0% |
| PAK | 3 | 1,163 | 0.43% | 293 | 41 | 156 | 0.31% | 48 | 14.7/9 | 8.5 | 106.3 | 50.0% | 26.8% |
| MKT | 5 | 1,066 | 0.40% | 222 | 55 | 306 | 0.61% | 60 | 15.0/15 | 16.3 | 124.1 | 50.0% | 23.3% |
| MB | 5 | 1,021 | 0.38% | 223 | 60 | 232 | 0.46% | 48 | 15.3/16 | 18.2 | 123.0 | 50.0% | 26.1% |
| IT | 4 | 998 | 0.37% | 256 | 60 | 232 | 0.46% | 60 | 14.0/11 | 16.3 | 121.5 | 50.0% | 25.8% |
| CHE | 2 | 972 | 0.36% | 486 | 24 | 96 | 0.19% | 48 | 8.2/6 | 5.2 | 117.5 | 50.0% | 26.1% |
| PSC | 2 | 916 | 0.34% | 458 | 59 | 228 | 0.46% | 114 | 24.3/24 | 14.7 | 115.6 | 50.0% | 25.8% |
| ETH | 2 | 737 | 0.27% | 368 | 44 | 220 | 0.44% | 110 | 23.2/22 | 12.9 | 135.4 | 60.0% | 25.9% |
| GSC | 2 | 611 | 0.23% | 306 | 33 | 124 | 0.25% | 62 | 6.8/5 | 6.5 | 114.2 | 50.0% | 24.7% |
| PSYCH | 1 | 598 | 0.22% | 598 | 46 | 180 | 0.36% | 180 | 18.2/17 | 18.9 | 141.3 | 50.0% | 24.2% |
| MIC | 1 | 465 | 0.17% | 465 | 8 | 48 | 0.10% | 48 | 16.6/13 | 13.2 | 123.5 | 50.0% | 27.3% |
| SE | 2 | 417 | 0.15% | 208 | 31 | 124 | 0.25% | 62 | 17.0/15 | 17.2 | 138.5 | 50.0% | 25.2% |
| STAT | 2 | 291 | 0.11% | 146 | 19 | 76 | 0.15% | 38 | 8.3/7 | 4.9 | 133.3 | 50.0% | 24.4% |
| MGTE | 1 | 287 | 0.11% | 287 | 13 | 72 | 0.14% | 72 | 14.6/14 | 16.9 | 125.1 | 50.0% | 28.6% |
| DSTA | 1 | 173 | 0.06% | 173 | 8 | 40 | 0.08% | 40 | 8.3/6 | 10.2 | 115.6 | 60.0% | 31.8% |
| MEDU | 1 | 149 | 0.06% | 149 | 12 | 48 | 0.10% | 48 | 16.2/15 | 18.4 | 145.2 | 50.0% | 27.5% |
| NTBT | 1 | 132 | 0.05% | 132 | 10 | 40 | 0.08% | 40 | 7.0/7 | 6.8 | 107.0 | 50.0% | 25.0% |
| URDU | 1 | 126 | 0.05% | 126 | 10 | 40 | 0.08% | 40 | 5.2/5 | 7.7 | 127.8 | 50.0% | 24.6% |
| URD | 1 | 120 | 0.04% | 120 | 10 | 40 | 0.08% | 40 | 5.9/5 | 8.1 | 134.8 | 50.0% | 15.8% |

*Note.* Family = leading alphabetic prefix of subject code. Related prefixes (MGT/MGMT/MGTE; STA/STAT/DSTA; PSY/PSYP/PSYCH; URD/URDU) are shown separately, as coded.

**Table A2**
*Deciles and Distribution Summaries*

| Distribution | *n* | *M* | *SD* | P0 | P10 | P20 | P30 | P40 | P50 | P60 | P70 | P80 | P90 | P95 | P99 | P100 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| MCQs per subject | 435 | 618.91 | 491.19 | 70 | 173 | 216 | 270 | 343.4 | 515 | 685.2 | 789.8 | 907.8 | 1,166.6 | 1,485.3 | 2,311.9 | 3,782 |
| Subjective per subject | 435 | 114.86 | 93.07 | 20 | 40 | 48 | 52 | 60 | 75 | 113.2 | 180 | 180 | 225 | 225 | 268.1 | 1,110 |
| Topics per subject | 435 | 25.44 | 20.36 | 5 | 10 | 11.8 | 13 | 14 | 16 | 20 | 44.8 | 45 | 46 | 46 | 53.3 | 223 |
| Units per subject | 435 | 25.03 | 20.27 | 5 | 9.4 | 11 | 12 | 14 | 15 | 20 | 44 | 45 | 45 | 45 | 53.3 | 222 |
| MCQs per topic | 11,068 | 24.32 | 21.99 | 1 | 13 | 15 | 15 | 17 | 18 | 20 | 22 | 27 | 39 | 57 | 122.3 | 436 |
| Subjective per unit | 10,887 | 4.59 | 1.06 | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 5 | 5 | 5 | 6 | 8 | 20 |
| MCQ question words | 269,224 | 17.71 | 28.64 | 1 | 5 | 7 | 10 | 12 | 15 | 17 | 21 | 26 | 33 | 39 | 51 | 5,861 |
| Subjective question words | 49,962 | 13.95 | 6.20 | 1 | 6 | 9 | 10 | 12 | 13 | 15 | 17 | 19 | 22 | 25 | 31 | 49 |
| Answer words, 3-mark | 27,272 | 80.86 | 13.00 | 3 | 65 | 70 | 74 | 78 | 81 | 85 | 88 | 92 | 97 | 100 | 106 | 129 |
| Answer words, 5-mark | 22,690 | 179.03 | 18.75 | 52 | 158 | 165 | 170 | 175 | 178 | 183 | 188 | 194 | 202 | 210 | 220 | 307 |
| Subjective per 100 MCQs | 435 | 21.03 | 7.50 | 2.1 | 10.0 | 14.9 | 18.3 | 20.6 | 22.2 | 23.1 | 25.1 | 27.3 | 29.7 | 32.0 | 33.3 | 47.6 |

*Note.* Percentiles by linear interpolation; *SD* is the population standard deviation (census).

**Table A3**
*Concentration and Lorenz Shares*

| Subjects (largest first) | MCQ share | Subjective share | Subjects (poorest first) | MCQ share | Subjective share |
|---|---:|---:|---|---:|---:|
| Top 5 | 5.70% | 5.90% | Poorest 10% (44) | 2.29% | 2.89% |
| Top 10 | 9.51% | 8.21% | Poorest 20% (87) | 5.39% | 6.59% |
| Top 20 | 15.66% | 12.71% | Poorest 30% (130) | 9.27% | 10.75% |
| Top 50 | 29.98% | 26.22% | Poorest 40% (174) | 14.29% | 15.78% |
| Top 100 | 47.88% | 46.55% | Poorest 50% (218) | 21.08% | 21.59% |
| Top 150 | 62.77% | 64.14% | Poorest 60% (261) | 30.82% | 29.36% |
| Top 200 | 75.36% | 75.73% | Poorest 70% (304) | 42.69% | 42.28% |
|  |  |  | Poorest 80% (348) | 56.40% | 58.14% |
|  |  |  | Poorest 90% (392) | 72.97% | 76.93% |

**Table A4**
*Figure-Data Tables: Histogram Bins and Duplicate Multiplicity*


*MCQs per topic:* 
1-5: 71 (0.64%); 
6-10: 37 (0.33%); 
11-20: 6867 (62.04%); 
21-30: 2316 (20.93%); 
31-50: 1090 (9.85%); 
51-100: 503 (4.54%); 
>=101: 184 (1.66%); 

*MCQs per subject:* 
0-99: 4 (0.92%); 
100-199: 70 (16.09%); 
200-299: 72 (16.55%); 
300-499: 66 (15.17%); 
500-749: 72 (16.55%); 
750-999: 82 (18.85%); 
1000-1499: 49 (11.26%); 
1500-1999: 13 (2.99%); 
>=2000: 7 (1.61%); 

*MCQ question words:* 
0-5: 29193 (10.84%); 
6-10: 56148 (20.86%); 
11-15: 58202 (21.62%); 
16-20: 39747 (14.76%); 
21-30: 49435 (18.36%); 
31-50: 33795 (12.55%); 
>=51: 2704 (1.00%); 

*subjective per subject:* 
0-49: 126 (28.97%); 
50-74: 89 (20.46%); 
75-99: 36 (8.28%); 
100-149: 26 (5.98%); 
150-199: 81 (18.62%); 
200-299: 73 (16.78%); 
300-499: 1 (0.23%); 
>=500: 3 (0.69%); 

*subjective question words:* 
0-5: 3294 (6.59%); 
6-10: 11801 (23.62%); 
11-15: 16778 (33.58%); 
16-20: 11190 (22.40%); 
21-30: 6353 (12.72%); 
>=31: 546 (1.09%); 

*subjective answer words:* 
0-50: 362 (0.72%); 
51-100: 26421 (52.88%); 
101-150: 1079 (2.16%); 
151-200: 19584 (39.20%); 
201-300: 2515 (5.03%); 
>=301: 1 (0.00%); 

*answer words 3-mark:* 
0-50: 362 (1.33%); 
51-100: 26287 (96.39%); 
101-150: 623 (2.28%); 
151-200: 0 (0.00%); 
201-300: 0 (0.00%); 
>=301: 0 (0.00%); 

*answer words 5-mark:* 
0-50: 0 (0.00%); 
51-100: 134 (0.59%); 
101-150: 456 (2.01%); 
151-200: 19584 (86.31%); 
201-300: 2515 (11.08%); 
>=301: 1 (0.00%); 

*subjective items per unit:* 
1-5: 10293 (94.54%); 
6-10: 538 (4.94%); 
11-20: 56 (0.51%); 
21-30: 0 (0.00%); 
31-50: 0 (0.00%); 
>=51: 0 (0.00%); 


*Duplicate multiplicity (copies per normalised question : number of groups).* MCQs — 1: 242,877; 2: 6,006; 3: 1,299; 4: 648; 5: 255; 6: 448; 7: 61; 8: 79; 9: 49; 10: 20; 11: 13; 12: 8; 13: 14; 14: 3; 15: 5; 16: 2; 17: 4; 18: 2; 19: 6; 20: 1; 21: 5; 22: 2; 23: 2; 24: 1; 25: 2; 26: 2; 27: 1; 29: 1; 30: 1; 32: 2; 35: 1; 38: 2; 48: 1; 53: 1; 62: 1; 95: 1; 535: 1. Subjective — 1: 46,426; 2: 1,236; 3: 174; 4: 56; 5: 27; 6: 4; 7: 3; 8: 1; 9: 1; 10: 1; 11: 1; 12: 1; 13: 1; 14: 1; 17: 1; 19: 1; 25: 1.

**Table A5**
*Provenance and Reproduction*

| Input | Bytes | SHA-256 |
|---|---:|---|
| `MIHORA-all-MCQs-with-topics.zip` | 21,124,905 | `dd90ff641aa023519f3e37f5aa1d2713e82550a6a4493efe0ed5af9a52c85a71` |
| `VU-ALL-MCQs-Subjective-MEGA-2026-12-12.zip` | 114,794,352 | `45bbe1f9ee0e47cf959683f2f7df10859c9a305a320e2a8b2d7620f5f69279ff` |

*Note.* Analysis script `analysis-v3.py`; output `analysis-v3-output.txt`; bootstrap seed 20261228; NumPy 1.26.4 with SciPy. Largest MCQ subjects: MGT522 (3,782), CS101 (3,499), CS201 (3,132), CS601 (2,626), MTH622 (2,318), CS302 (2,300), MGT301 (2,276), ZOO519 (1,967), CS301 (1,864), CS401 (1,851). Smallest MCQ subjects: CS511 (70), CS505P (72), EDU630 (72), ECO406 (90), MB504 (103). Largest subjective subjects: MGT522 (1,110), MTH622 (744), ZOO519 (512), CS201 (300), ZOO603 (280). Smallest subjective subjects: BT614 (20), CS511 (20), BT693 (24), CS505P (24), EDU630 (24).

