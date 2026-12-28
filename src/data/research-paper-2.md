# Third-Party Software and Assessment Controls in Online Higher Education: A Static-Analysis Case Study of a Learning-Management-System Companion Tool

**Author:** Muhammad Matti Ul Hasnain
**Affiliation:** MIHORA (study.mihora.tech; mihora.tech). The author is an independent researcher and the founder-engineer of MIHORA. This is an independent research paper, not an official Virtual University publication, and it has not been peer reviewed.
**Date:** 28 December 2026
**Version:** 2.0 (detailed revision of Version 1.0, same date)
**Canonical version:** https://mihora.tech/research/third-party-software-assessment-controls-case-study/
**Public summary:** https://study.mihora.tech/blog/is-vu-toolkit-safe-legal-ethical/

## Abstract

Online universities depend on controls that execute on the student's own device: compulsory lecture engagement, quiz firewalls, copy restrictions, timed progression, and evaluation surveys. When third-party software runs inside the same browser or WebView as the learning management system (LMS), it can observe, modify, and fabricate the events those controls record. This paper presents a static-analysis case study of VU Toolkit, a third-party browser extension (approximately 30,000 Chrome Web Store users at version 6.80, December 2026) and companion mobile application, VU Toolkit – VULMS 2.0 (version 1.0.4 by 22 December 2026; 1,000+ installs), neither made nor approved by Virtual University of Pakistan. The mobile application's native code was read in full (2,066 of 2,066 classes; 9,601 of 9,601 methods; 238,493 instructions; 9,237 strings), all 27 encrypted script payloads were decrypted with the key present in the application and read, and all 64 asset files and 197 package entries (185 base, 12 split) were inventoried. Extension findings derive from its public manifest, store listing, update page, and public scans of older code, each labelled by version. Demonstrated functionality falls into five classes: (1) assessment assistance, including upload of quiz questions to a developer server coded to occur on page load and AI-generated answers on request; (2) engagement falsification, including fabricated lecture-watch reports coded for submission to the university server; (3) control removal, including replacement of mandatory academic-integrity warnings and enabling copy-paste where the LMS forbids it; (4) evaluation fabrication through automated teacher-survey completion; and (5) credential-handling and transport-security weakness in a multi-account manager and WebView configuration. Equally central is what the evidence does not establish: no direct transmission of passwords or cookie values to the developer was identified in the reviewed execution paths, no analytics libraries were found, and because nothing was executed against live university systems, server-side acceptance of falsified reports, retention of uploaded questions, and any effect on grade records remain unconfirmed. The paper therefore distinguishes demonstrated client-side functionality from confirmed institutional compromise throughout, situates the case in the academic-integrity, generative-AI, and mobile-security literatures, and derives defensive implications: server-side validation of engagement and assessment events, least-privilege treatment of companion software, disclosure enforcement in software stores, and integrity education and assessment redesign over detection alone. A dated evidence package with SHA-256 hashes accompanies the study (Appendix A).

**Keywords:** academic integrity; online assessment; learning management system; browser extension; static analysis; generative AI; assessment security; higher education

## 1. Introduction

Assessment in online higher education is a socio-technical system. The institution designs the controls; the student's device executes them. That division creates a structural vulnerability that predates generative artificial intelligence (AI): any sufficiently privileged software sharing the student's browser or WebView can separate the *record* of learning from the *act* of learning. Lecture-viewed flags can be written without viewing, warnings can be removed before they are read, restricted text fields can be made copyable, and surveys can be completed without judgement. Generative AI adds a further layer — answers on demand, inside the assessment itself — but the underlying problem is one of trust boundaries: client-side events are treated as evidence of behaviour the client may not have performed.

The literature has largely approached this problem from the student side (why students cheat, how contract cheating is organised, how generative AI changes authorship) or from the institutional side (proctoring, assessment redesign, honour codes). Artefact-level studies of the software that operationalises cheating inside a specific LMS are rarer, yet they answer a question surveys cannot: what, exactly, is the tool coded to do, what data does it move, where are its own security weaknesses, and which of its effects are demonstrable from code alone versus dependent on server behaviour? This paper provides such a study.

The case is VU Toolkit, marketed to Virtual University students as a browser extension and, from December 2026, a mobile application wrapping the university LMS (VULMS) in a WebView with injected scripts. Developer-advertised features include quiz-firewall bypass, lecture-viewed bypass, AI quiz solving, copy-paste enablement for graded discussions (GDBs) and assignments, quiz copying, screenshot and PDF export, survey bypass, and multi-account management, with analogous features advertised for other course platforms (DigiSkills and Cisco NetAcad). Bundled features such as a deadline calendar, reminders, dark mode, mathematics rendering, and printing are benign in themselves; the research concern is the bypass, solving, and data-handling functionality packaged with them, under the same permissions and developer servers.

Three research questions structure the analysis:

- **RQ1.** What assessment-relevant functionality does the software demonstrably implement, as established by static analysis of its code and by its public materials?
- **RQ2.** Which findings constitute demonstrated client-side functionality, which are potential attack surface, and which would require server-side evidence to confirm institutional compromise?
- **RQ3.** What design, policy, and research implications follow for online universities whose controls execute on student devices?

The framing is deliberately neutral and evidentiary. The subject is a class of software and a class of institutional controls, examined through one documented case. The paper makes no claim of password theft, server intrusion, or grade-database alteration, because the evidence does not support such claims; Section 7 maintains that distinction in tabular form. It also contains no instructions for using the tool to cheat: functionality is described at the level necessary for institutional defence and student warning, without operational detail, keys, or endpoint specifications.

## 2. Related Work

### 2.1 Academic integrity in online assessment

Holden, Norris, and Kuhlmeier (2021) reviewed academic integrity in online assessment and found the comparative evidence on whether cheating is more prevalent online than in person to be mixed, while identifying consistent risk factors at the levels of the individual, the institution, the delivery medium, and the assessment design. Their recommended responses span honour codes, assessment design (randomisation, sequencing, time constraints), identity checks, and proctoring, tempered by privacy and fairness concerns. Dawson (2021) framed the problem as *assessment security* — measures that harden assessment against attempts to cheat, including detection and evidencing — and argued that e-cheating differs from traditional cheating in being packageable, shareable, purchasable, anonymous, and actively marketed to students. That description fits companion-tool ecosystems precisely: a bypass, once written, is distributed through software stores to tens of thousands of students at near-zero marginal cost. Contract-cheating research similarly shows that third-party provision scales and that assessment type shapes vulnerability (Bretag et al., 2019). The present case differs from contract cheating in one respect: the third party supplies not completed work but an always-present instrument inside the assessment environment, combining answer generation, record falsification, and control removal in a single installation.

Proctoring studies illustrate both the value and the limits of client-side enforcement. Whitlow and Metts (2024) found significantly lower scores after introducing remote proctoring with a lockdown browser in online accounting courses, implying substantial undetected cheating beforehand. A lockdown browser, however, is itself client software contending with other client software; where assessment instead runs in an ordinary browser or WebView, a companion extension or wrapper operates with comparable privilege to the controls it defeats. The defensive lesson drawn in Section 8 is that validation must move to the server, where the record is written, rather than escalating a client-side arms race.

### 2.2 Generative AI and assessed work

Cotton, Cotton, and Shipway (2024) argue that generative AI widens access to contract-cheating-like assistance and that universities should respond with clear guidelines, assessment redesign, and student education rather than detection alone. Kasneci et al. (2023) pair the educational opportunities of large language models with risks of bias, misuse, and the need for human oversight and fact-checking competence. UNESCO's guidance requires institutions to validate generative-AI systems for ethical and pedagogical appropriateness and to protect human agency, inclusion, and equity (Miao & Holmes, 2023). Two further properties of large language models matter here. First, fluent synthetic text invites misplaced trust, and large-scale systems encode biases of their data (Bender et al., 2021) — relevant both to AI answers presented inside a quiz as "the correct option" and to question banks silently accumulated from harvested assessments. Second, such models hallucinate, producing intrinsically or extrinsically unsupported content (Ji et al., 2023); an answer delivered without provenance, model identity, or uncertainty indication inside a timed quiz gives the student no basis for verification. The present study complements this literature with artefact-level evidence: not what students might do with a general-purpose chatbot, but what a purpose-built companion tool is coded to do inside a specific LMS, including where the questions go before any answer returns.

### 2.3 Static analysis and mobile/browser security

Static analysis of Android applications — examining code, manifests, permissions, and data flows without executing the application — is an established method for characterising privacy and security behaviour at scale. TaintDroid demonstrated information-flow tracking for privacy monitoring on smartphones (Enck et al., 2014); FlowDroid provided precise, lifecycle-aware static taint analysis for Android apps (Arzt et al., 2014); and IccTA extended leak detection to inter-component communication (Li et al., 2015). Permission analysis showed early that Android's permission system was widely misunderstood by developers and users alike (Felt et al., 2011), a finding whose analogue here is the browser-extension permission model: permissions such as scripting, cookies, and identity, granted once at install, confer durable capability to read and rewrite pages the user visits. The method used in this study is manual, exhaustive static reading rather than automated taint analysis, chosen because the artefact is a single application whose complete code could be read, because much of its behaviour resides in injected JavaScript rather than native code, and because the research questions concern implemented functionality and data movement that a human reader can classify against an assessment-integrity framework. The trade-offs of that choice are addressed in Sections 3.6 and 3.7.

WebView-based wrappers deserve specific note. An application that embeds an LMS in a WebView, injects scripts into its pages, and exposes native bridges to page JavaScript concentrates risk: the wrapper controls presentation, session handling, certificate validation, and the boundary between web content and native capability. Findings in Section 5.5 — certificate-error handling, mixed content, sign-out interception, remotely fetched banner content rendered inside the authenticated home page, and bridges without origin checks — are assessed against that architectural expectation: a wrapper for a credentialed institutional system should be held to at least the security standard of a browser, and in this case falls below it in documented ways.

### 2.4 Institutional and regulatory context

Virtual University of Pakistan is a federally chartered, Higher Education Commission (HEC)-recognised public university whose teaching and assessment run through VULMS. Semester components affected by the tool — quizzes, graded discussions, and assignments — constitute a material, grade-relevant share of assessment under the university's published academic rules (a 10–20% band of semester assessment), so interference with them is not cosmetic. The university's Student (Discipline and Conduct) Regulations 2020 and examination regulations treat unfair means in assessed work as misconduct, with penalties decided through institutional process. HEC's Framework on the Use of Generative AI Tools in Higher Education Institutions, notified 4 September 2026, distinguishes responsible AI use for learning from misuse in assessed work and leaves penalty-setting to institutions; it does not itself address quiz-firewall, lecture, copy-paste, or survey controls, which remain university-rule matters. Wider legal questions that the documented facts could raise — under cybercrime, copyright, trademark, and store-policy regimes — are summarised in the public article; definitive legal conclusions belong to competent authorities and courts, and none is asserted in this paper. No rule was found in this investigation that punishes mere installation of such a tool by itself; the violation lies in using bypass or AI-solving features in graded work.

## 3. Methodology

### 3.1 Research design

The study is a single-case, artefact-level investigation combining (a) exhaustive static analysis of a mobile application package, (b) public-source analysis of a browser extension (manifest, listing, update page, and labelled public scans of older code), (c) documentary analysis of developer public materials preserved in a dated evidence package, and (d) an ecosystem check of comparable live listings. It is descriptive and classificatory, not experimental: no component was executed against live university systems, no bypass was used, no graded activity was attempted with the tool, and no network traffic was captured. Every behavioural claim is therefore a claim about implemented functionality or advertised features, labelled by evidence basis, and server-side effects are explicitly marked unconfirmed. This design was chosen on ethical and legal grounds (Section 3.7) and because the research questions concern capability and data movement, which code establishes directly.

### 3.2 Artefacts and instruments

**Table 1. Artefacts examined.**

| # | Artefact | Version / date | Scale snapshot (Dec 2026) | How obtained | Evidence class |
|---|---|---|---|---|---|
| A1 | Mobile app `com.vutoolkit.vulms` (VU Toolkit – VULMS 2.0) | Released 13 Dec 2026; v1.0.4 by 22 Dec 2026 | 1,000+ installs | Public mirror; SHA-256 matched published hash | Full static analysis |
| A2 | Browser extension (VU Toolkit) | v6.80 listing; v6.40 popup/update captures; v6.25 public scan | ~30,000 Chrome Web Store users | Public manifest, listing, update page, public scans; package not legitimately downloadable, blocks not circumvented | Public-source, version-labelled |
| A3 | Developer promotional image | Captured 2 Dec 2026, 21:09 PKT | — | Developer listing/promotion | Documentary (Appendix A) |
| A4 | Extension popup capture | v6.40, captured 2 Dec 2026, 21:09 PKT | — | Interface capture | Documentary |
| A5 | Developer update page (PDF record) | v6.40 content, captured 2 Dec 2026, 21:09 PKT | — | Developer update page | Documentary |
| A6 | WhatsApp channel announcement video | 22 Dec 2026, 09:47 PKT; ~28,000 followers shown | ~28k channel followers | Developer channel | Documentary |
| A7 | Three comparable bypass extensions | Live listings, Dec 2026 | ~20,000 / ~10,000 / ~7,000 users | Public store listings | Ecosystem check |
| A8 | Institutional sources | VU regulations; HEC GenAI framework (4 Sep 2026) | — | Official publications | Context |

Instruments were standard static-analysis means: package inventory and hash verification, manifest and resource decoding, native-code reading, string extraction and scanning, script decryption with the in-application key, and manual code reading against a classification framework (Section 3.5). No instrumentation of a running application, no live-account testing, and no traffic interception were performed.

### 3.3 Procedure: how the code was read

The mobile application was analysed exhaustively rather than sampled. Coverage is stated exactly so that absence claims ("not found") can be weighed:

**Table 2. Static-analysis coverage of the mobile application (A1).**

| Component | Coverage | Detail |
|---|---|---|
| Native code | 2,066 of 2,066 classes; 9,601 of 9,601 methods; 238,493 instructions | Read in full |
| Strings | 9,237 of 9,237 scanned | Searched for endpoints, credentials handling, analytics, identifiers |
| Encrypted script payloads | 27 of 27 decrypted and read | AES-128-GCM payloads decrypted with the key present in the application; encryption here obfuscates against casual inspection only |
| Quiz-solver script | 59,055 bytes | Largest single assessment-relevant script |
| Accounts / lecture / firewall / survey scripts | 39,168 bytes combined | Read in full |
| Remaining 22 scripts | 756,543 bytes combined | Read in full, including benign features |
| Asset files | 64 of 64 inventoried (4,551,754 bytes) | Scripts, fonts, mathematics rendering, images, libraries, baseline profiles |
| Package entries | 185 of 185 base entries; 12 of 12 split entries | Manifest and 9 resource files decoded |

Procedure, step by step: (1) the package was obtained from a public mirror and its SHA-256 verified against the published hash before analysis, establishing artefact identity; (2) base and split package entries were inventoried so no component escaped examination; (3) the manifest and resources were decoded to establish permissions, components, backup and cleartext settings, and update/licensing behaviour; (4) native code was read class by class, with attention to WebView configuration, script-injection timing and matching, native JavaScript bridges, certificate handling, storage, alarms/reminders, and sign-out handling; (5) all strings were scanned for network destinations, credential and cookie handling, analytics or tracking libraries, device identifiers, and personal-data access; (6) the 27 encrypted payloads were decrypted with the in-application key and each script read in full, tracing triggers (page load, visibility, user action), data assembled, destinations in generic terms, retries and fallbacks, local storage, and user-interface text; (7) findings were cross-checked between native and script layers (e.g., injection points against script triggers, bridge registrations against script call sites); (8) absence claims were recorded only where the relevant search covered the full code (e.g., analytics libraries, password/cookie transmission paths, background services, sensor access); and (9) every claim was entered into the demonstrated-versus-confirmed framework (Section 7) with its evidence basis and limits before drafting.

Extension analysis followed a different, constrained procedure because the current package could not be obtained legitimately (store and mirror access returned blocks, which were not circumvented). Findings rest on: the public v6.80 manifest (permissions, host access, content-script configuration, externally connectable declarations); the store listing and promotional screenshots; the developer update page; three independent public trackers recording version history (37 versions since March 2026; near-daily updates in December 2026, from 6.30 to 6.80 between 1 and 16 December); and a public scan of older v6.25 code, labelled "older" wherever used. Where manifest, advertising, and older code converge, the paper says so; where current-version internals are unknown, it says that instead. One public scanner site's claim that the extension was "100/100 safe, no permissions" contradicts the manifest and is not relied upon.

### 3.4 Documentary and ecosystem procedure

Developer materials (A3–A6) were captured with dates, sizes, dimensions, and SHA-256 hashes (Appendix A), cropped to remove personal traces, and read as advertising claims — evidence of what was marketed, on what date, at what version — not as proof of code behaviour. Version discipline is essential: the popup and update page show v6.40, captured 2 December 2026, while the listing later showed v6.80; the WhatsApp announcement (22 December 2026) concerns the mobile app. The ecosystem check (A7) recorded three further live bypass extensions for the same university in December 2026 with rounded user counts, establishing a product category rather than an isolated artefact; listings are identified in the public summary for institutional reporting and are not linked here.

### 3.5 Analysis framework

Findings were classified into five functional classes — assessment assistance, engagement falsification, control removal, evaluation fabrication, and credential/transport weakness — plus a scale/context assessment. Each finding was additionally tagged by (a) evidence basis (full static analysis; manifest/listing; older-code scan; developer advertising), (b) trigger (automatic on page load, on visibility, on user request), (c) data movement (to developer server, to university server, local only, none found), and (d) epistemic status (demonstrated functionality, potential attack surface, advertised only, not found, unconfirmed server-side). Benign functionality was inventoried with the same care as bypass functionality, both for fairness and because shared permissions and servers mean benign and bypass features cannot be evaluated independently.

### 3.6 Validity threats

**Construct validity.** "Demonstrated functionality" means code paths exist that implement the behaviour under the stated trigger; it does not mean any particular student used them, nor that servers accepted their output. The paper never converts capability into prevalence or impact. **Internal validity.** Manual reading can miss obfuscated or remotely delivered behaviour: the extension accepts messages from developer websites and its backends rotated during December 2026, so post-install behaviour change is possible and current extension internals are only partially characterised; the app renders remotely fetched banner content, a further remote-behaviour channel. Conversely, dead or unreachable code could overstate capability; cross-checking injection points, triggers, and call sites mitigates but cannot eliminate this. **External validity.** This is a single-institution, December 2026 snapshot; versions, listings, user counts, and privacy disclosures changed even during the investigation (the extension's linked privacy policy was replaced mid-investigation, superseding an earlier gap that is now historical). Findings should not be generalised to other tools or dates without re-examination. **Absence claims.** "Not found" is bounded by coverage: it is strong for the fully read app code, weaker for the extension's unread current code, and does not cover server-side logging, retention, or metadata (such as IP address and request time) that any receiving server would ordinarily see. **Researcher position.** The author is an independent researcher and founder-engineer of MIHORA, a study platform in the same ecosystem; this conflict is disclosed, and the evidence package, version labels, and right-of-reply commitment are the mitigations offered.

### 3.7 Ethics

Static analysis only. No live university system was accessed with the tool, no bypass was used, no graded activity was attempted, no student credentials or personal data were collected, and no assessment content from a live attempt was harvested. Evidence captures were cropped to remove personal traces; the developer's personal contact details, although present in the developer's own public materials, are not reproduced here. Access controls on the extension package were not circumvented. A right-of-reply and corrections commitment accompanies the public summary: factual errors, if shown, will be corrected, and December 2026 snapshots will be updated as listings change.

## 4. Artefact Overview

**Table 3. The two products compared.**

| Attribute | Browser extension | Mobile application |
|---|---|---|
| Identity | VU Toolkit (Chrome Web Store) | VU Toolkit – VULMS 2.0 (`com.vutoolkit.vulms`) |
| Version examined | 6.80 listing/manifest; 6.40 captures; 6.25 public scan | 1.0.4 (by 22 Dec 2026); released 13 Dec 2026 |
| Scale (Dec 2026) | ~30,000 users | 1,000+ installs; ~28,000 WhatsApp channel followers shown |
| Architecture | Content scripts at document start, all frames, page MAIN world | WebView shell around VULMS with injected scripts; distinctive user-agent (`VuToolkit/1.1`) presented at login |
| Permissions / access | `scripting`, `cookies` (including HttpOnly), `identity`, `storage`, `activeTab`; university, DigiSkills, NetAcad, and developer domains | Internet, notifications, exact alarms, boot, legacy storage |
| Developer backends | Developer API and rotating hosted backends; behaviour changeable via messages from developer websites | Developer API and hosted backends (quiz upload, AI answers, banner, handouts index) |
| Disclosure | Store disclosure and linked privacy policy changed during investigation (see §5.1) | Main store description presents a study tool; v1.0.4 release notes disclose some quiz features only |
| Evidence strength | Public-source, version-labelled; current code not read | Full static analysis (Table 2) |

Advertised feature sets overlap substantially. Extension promotional material lists, for the university LMS: AI auto-solve, lecture-viewed bypass, quiz-firewall bypass, assignment/GDB/quiz PDF, copy quiz/GDB/assignment, viewed-all-lectures/videos, and reset lectures; for DigiSkills: video download, quiz bypass and PDF, playback speed, skip videos; for Cisco: quiz solver, allow copy, next-button unlock, remove quiz timer, viewed-all-videos, reset progress — under a banner claiming "30,000+ Students Using VU Toolkit." The app's announcement similarly advertises one-click auto lecture viewing, quiz copy and AI solving, quiz screenshot/PDF, dark theme, and GDB copy-paste, presenting the app as carrying almost all the extension's powerful features — advertising that does not appear in the app's main store description. The update page (title still showing an earlier version while content showed 6.80) confirms AI copy-and-solve for DigiSkills and Cisco. These advertisements are evidence of marketing, and they align with, but do not substitute for, the code findings below.

## 5. Findings: Demonstrated Functionality

### 5.1 Class 1 — Assessment assistance and silent harvesting

**Silent question harvesting (app, demonstrated).** On quiz-page load, before any user action and with no in-app prompt found in the script, the quiz-solver script is coded to upload each question, its options, course, date, and quiz number to a developer server, retrying up to three times; image URLs inside questions are included. No student-identity field was found in that upload payload as analysed; server-side metadata such as IP address and request time was outside the analysis, and server receipt and retention were not observed. The design would permit the operator to accumulate a question bank from students' live quizzes; whether such a bank is in fact maintained is unconfirmed, and the extension's current privacy policy states that a general-purpose question database is not intentionally maintained — a statement students and institutions can compare against the coded behaviour.

**AI solving on request (app, demonstrated; extension, advertised + manifest/older-code indicated).** When the student requests an answer, the question, options, up to eight images, course, date, and quiz number are sent to a developer server (75-second timeout), and a generated answer is displayed in a panel of the form "The correct option is X." The script does not select the answer; the student clicks it, keeping the student's action in the chain without making the act honest. Which model answers, and what the developer logs, is not disclosed in the artefacts; no direct model-provider endpoint was found in the app, answers being proxied through the developer's server. Errors are disguised as service-busy messages suggesting alternative AI services, and an interface disclaimer is shown; neither changes what the feature does. If the direct request fails, a native fallback resends it using session cookies, and images are fetched natively with cookies (capped at 3 MB each, except embedded images, which bypass the cap); exactly which cookies are attached, and their scope, were not established (see §5.5).

**Quiz capture and export (app, demonstrated).** Chosen answers are recorded in local storage during the quiz; at completion the app automatically generates a watermarked PDF of the whole quiz with chosen options highlighted, saves it through a native bridge, and wipes the local record. Copy-quiz, watermarked screenshots, and saved-quiz files are built in. No cookie reading, password reading, student-ID collection, analytics, or fingerprinting was found in the quiz-solver script.

**Extension posture (public-source).** The v6.80 manifest requests scripting, cookie (including HttpOnly), identity, storage, and active-tab permissions; runs content scripts at document start in all frames and in the page's MAIN world across university and course-platform domains; communicates with developer backends; and accepts messages from developer websites, permitting post-install behaviour change. Public manifest, older v6.25 scan, and developer advertising together indicate quiz questions are sent to developer servers and AI answers returned; the current extension code was not read, and that limit is carried through every extension claim. Version history shows 37 versions since March 2026 and near-daily December updates (6.30 to 6.80, 1–16 December) with core sensitive permissions stable while backend domains rotated — one hosted subdomain added 6 December and removed 7 December, another disappearing between 6.60 and 6.70 — a pattern that complicates domain-based blocking. The older v6.25 scan shows MAIN-world injection at document start, remotely supplied and built code, input and cookie access, and 85 network-request references including the same backend family the app uses; it is older code and is labelled as such.

**Disclosure gap (documented, time-bound).** During the investigation the store privacy disclosure stated user data would not be collected or used, while the then-linked privacy policy addressed a different website and did not mention the extension. By 27 December 2026 the linked policy had been replaced with one covering the extension — quiz/assessment content, cookies, calendar, AI transmission to named providers when activated, and developer servers — stating that developer-server transmission would be identified in the policy before use. The earlier gap is therefore historical, not current; the replacement wording remains a benchmark against which the coded silent-upload behaviour can be assessed by students, the institution, and the store. For the app, disclosure is partial: the main store description presents calendar, dark mode, downloads, and accounts management without mentioning bypass features, while v1.0.4 release notes (22 December 2026) disclose copy-quiz, AI solving, screenshot, and print-PDF, without describing firewall, lecture, GDB, or survey bypass.

### 5.2 Class 2 — Engagement falsification

The lecture module is coded to submit watch reports to the university server with fabricated durations — randomised 400–800 seconds for video, 5–12 seconds for readings — in some paths for many lectures in parallel, retrying stuck lectures three times, running a whole course unattended from local storage, and auto-advancing to the next lesson. The code thus implements production of false engagement records under the student's authenticated account. Whether the server validates plausibility — duration against media length, parallelism, sequencing, minimum-watch proportion, pre/post-assessment completion — cannot be determined from client code and was not tested live. That boundary is analysed in Section 7; it does not diminish the client-side finding, because a control whose evidence is a client-asserted duration is only as strong as its server-side validation.

### 5.3 Class 3 — Control removal

The firewall script replaces the mandatory academic-integrity warning with a bypass-confirmation message, removes the unfair-means notice from the page, and mocks the official quiz-start message; the control-defeating code itself sits in the page-rewriting scripts, while this script announces the result and deletes the institution's warning from the student's view. A hidden LMS field governing copy-paste permission in graded discussion and inline assignment pages is flipped to enable copying where the institution forbids it, with an on-page announcement; a further button copies the GDB question to the clipboard. Quiz content can be copied, screenshotted with a product watermark, and exported (Section 5.1). These functions do not merely assist the student; they remove the institution's own communications and constraints. Extension advertising claims the analogous set (firewall bypass, GDB/assignment copy-paste, copy quiz) and, for other platforms, timer removal and next-button unlocking.

### 5.4 Class 4 — Evaluation fabrication

The survey module auto-selects a fixed option (the fourth) for every teacher-evaluation item, inserts a stock comment ("Good"), and submits. Aggregated across users, such fabrication degrades the validity of teaching-evaluation data — an institutional-research harm distinct from individual grade advantage, because decisions about teaching quality, course revision, and staff appraisal may rest on responses no student actually gave. Uniform option-plus-comment patterns are, however, among the more detectable traces server-side (Section 8).

### 5.5 Class 5 — Credential handling, transport security, and attack surface

**Accounts manager (demonstrated weakness; no transmission found).** The module invites entry of multiple students' LMS credentials into the application's own form — it is not a capture of the university login page — and stores them under a named local-storage key using AES-256-GCM with the key held alongside the ciphertext, no master password, and one-tap fill-and-login; on encryption failure, credentials fall back to plaintext without warning. The module makes no network requests of its own, and no evidence was found that passwords are transmitted to the developer. The risk is local: anyone obtaining the phone or an unprotected backup could potentially recover saved credentials, a risk compounded by Android backup being allowed with empty backup rules (WebView storage, including saved accounts, is backup-eligible with no exclusion), saved files going to the public Download folder, and no code clearing cookies or cache.

**Transport and session handling (demonstrated).** The WebView enables JavaScript and DOM storage, accepts third-party cookies, always allows mixed content, permits file and content access, allows JavaScript to open windows, allows cleartext traffic, trusts user-installed certificates, and ignores TLS certificate errors for addresses merely containing certain substrings — three separate layers weakening TLS, creating potential man-in-the-middle risk on untrusted networks; no such attack was observed. Sign-out is intercepted through multiple mechanisms and replaced with the login page, so sessions may persist longer than students expect. A regular expression extracts the student ID from the page and returns it to native code; in the remote-banner script the ID is read only to remember banner dismissal and was not found being sent — the risk there is the injection channel itself: a message, styling, and button link fetched from a developer server are rendered inside the authenticated LMS home page. Course pages additionally gain links to developer paper/MCQ sites that send the course code when clicked, and a handouts index is fetched from a developer server with downloads from cloud storage.

**Native bridges (demonstrated capability; potential surface carefully bounded).** Seven bridge registrations (six objects) expose native capability to page JavaScript with no origin check in the bridge methods, and script injection is matched by substring. One bridge fetches a URL supplied by page script using WebView session cookies and returns the content; another sends generic POST requests. Demonstrated in shipped code: the AI-request fallback and native image fetching use session cookies, with cookie selection and scope unestablished. Potential, not demonstrated: generic bridges permit page scripts to make requests using the WebView session, but no shipped script was found using a generic bridge to exfiltrate cookie values to the developer, and the audit did not establish a navigation allowlist, which external origins remain inside the WebView, whether subframes can call the bridges, which URL schemes are accepted, or whether cookie values are ever returned to JavaScript. Potential is not observed exploitation, and no network traffic was captured.

**Confirmed absences (app).** No analytics, crash-reporting, device-ID, location, contacts, SMS, camera, or microphone code in the native layer; no background service; no native credential store; no direct credential-exfiltration path in reviewed execution paths. In the remaining 22 scripts: no cookie-value reading, no password-value reads, no dynamic code evaluation; login themes style the password field without reading its value; the to-do calendar (about 102 KB) makes 10 credentialed requests to the university only and syncs reminders, and a GPA feature builds a transcript-style PDF through a native bridge with no external sending found; Quran features call public APIs; fonts and libraries load from content-delivery networks. Reminders set exact alarms 12, 6, and 3 hours before quizzes, assignments, GDBs, and fees in Pakistan time, rescheduled after reboot — a genuinely useful study feature. Injection timing spans page start, visibility, and load completion across essentially every LMS page (accounts, survey, and copy-paste scripts early; quiz solver on quiz pages; GDB and lecture scripts on visibility). A store licence check runs at startup and update checks run on resume; neither bears on assessment integrity.

### 5.6 Class-by-class summary

**Table 4. Findings by class, with evidence basis per claim.**

| Class | Finding | Trigger | Data movement | Evidence basis | Status |
|---|---|---|---|---|---|
| 1. Assessment assistance | Quiz questions/options/course/date/quiz no. uploaded to developer server; image URLs included; ≤3 retries | Page load, no click/prompt found | Client → developer server | App full static analysis | Demonstrated functionality; receipt/retention unobserved |
| 1 | AI answer displayed on request; ≤8 images; 75 s timeout; model/logging undisclosed | User request | Client ↔ developer server | App static analysis | Demonstrated |
| 1 | Native fallback resends AI request with session cookies; images fetched with cookies (3 MB cap, embedded excepted) | Request failure / image fetch | Client → developer server | App static analysis | Demonstrated; cookie scope unestablished |
| 1 | Answers recorded locally; watermarked PDF auto-generated at completion; copy/screenshot/export | During/after quiz | Local only | App static analysis | Demonstrated |
| 1 | Extension sends quiz content to developer backends, returns AI answers | Assessment pages | Client ↔ developer servers | Manifest + advertising + v6.25 scan | Indicated; current code not read |
| 2. Engagement falsification | Fabricated watch reports (400–800 s video; 5–12 s readings), parallel paths, retries, auto-advance, unattended course run | User initiation, then automatic | Client → university server | App static analysis | Demonstrated functionality; server acceptance untested |
| 3. Control removal | Integrity warning replaced; unfair-means notice deleted; official message mocked | Quiz pages | Local page modification | App static analysis | Demonstrated |
| 3 | Copy-paste enabled in GDB/inline assignment pages; GDB question copy button | Page load / click | Local | App static analysis | Demonstrated |
| 4. Evaluation fabrication | Fixed option for every item, stock comment, auto-submit | Survey pages | Client → university server | App static analysis | Demonstrated functionality; acceptance untested |
| 5. Credential/transport | Multi-account storage: key beside ciphertext, plaintext fallback, no master password, backup-eligible | User entry | Local only; no network requests by module | App static analysis | Demonstrated weakness |
| 5 | TLS errors ignored by substring; mixed content; user certificates trusted; cleartext allowed | All WebView traffic | — | App static analysis | Demonstrated configuration; no attack observed |
| 5 | Sign-out intercepted (multiple mechanisms); session persistence | Sign-out attempt | Local/session | App static analysis | Demonstrated |
| 5 | Remote banner (message/styling/link) injected into authenticated home page | Home page | Developer server → client | App static analysis | Demonstrated channel |
| 5 | Native bridges without origin check; generic fetch/POST with session cookies | Page script call | Client → supplied URL | App static analysis | Capability demonstrated; exfiltration not found |
| 5 | Passwords/cookies transmitted to developer | — | — | Full-code search | **Not found; no such claim made** |
| — | Analytics/tracking libraries; sensor/device-ID access; background service | — | — | Full-code search | Not found (app) |
| — | Distinctive user-agent `VuToolkit/1.1` at login | Login | Client → university server | App static analysis | Demonstrated; identifies software, not student |

## 6. Scale, Ecosystem, and Timeline

**Table 5. Ecosystem snapshot, December 2026 (rounded store figures; overlap possible).**

| Product | Form | Users/installs | Relation to case |
|---|---|---|---|
| VU Toolkit | Extension v6.80 | ~30,000 | Case study |
| Firewall Bypass vu | Extension | ~20,000 | Comparable bypass product, same university |
| VUBuddy | Extension | ~10,000 | Comparable bypass product, same university |
| VU TALK | Extension | ~7,000 | Comparable bypass product, same university |
| **Combined (rounded, overlap possible)** | | **~67,000** | Product category, not isolated artefact |
| VU Toolkit – VULMS 2.0 | Mobile app v1.0.4 | 1,000+ installs | Case study |
| Developer WhatsApp channel | Announcement channel | ~28,000 followers shown | Distribution/marketing reach |

User counts are store snapshots, not active-user or graded-use counts; they establish exposure scale, not prevalence of cheating. Even so, combined rounded figures in the tens of thousands, against grade-relevant semester components, make this a cohort-scale phenomenon requiring institutional rather than purely individual response.

**Table 6. Timeline.**

| Date (2026) | Event | Evidence |
|---|---|---|
| March | Extension version history begins (37 versions by December) | Public trackers |
| 4 September | HEC GenAI framework notified, immediate effect | HEC publication |
| 1–16 December | Extension updates 6.30 → 6.80, near-daily; backends rotate (6–7 Dec, 6.60–6.70) | Trackers, manifest history |
| 2 December, 21:09 PKT | Promotional image, v6.40 popup, v6.40 update page captured | Evidence package (App. A) |
| 13 December | Mobile app released | Store listing |
| 22 December | App v1.0.4 release notes disclose some quiz features; WhatsApp announcement video 09:47 PKT (~28k followers) | Store notes; documentary |
| 27 December | Evidence package assembled (ZIP, SHA-256 in App. A); extension privacy policy replacement checked; public summary published | Package record; live check |
| 28 December | This paper, v1.0 then detailed v2.0 | — |

No official university notice announcing a specific anti-toolkit measure was found in December 2026 checks, and listings checked remained live; that establishes neither private action nor inaction, and no conclusion is drawn from hosting or update-gap observations.

## 7. Demonstrated Functionality Versus Confirmed Compromise

**Table 7. Epistemic status of every material claim.**

| Claim | Evidence basis | Status |
|---|---|---|
| Quiz questions coded to upload to developer server on page load | Full static analysis of app scripts | Demonstrated functionality; server receipt/retention unobserved |
| AI answers generated on request via developer server | Static analysis; request/UI code | Demonstrated functionality; model and logging undisclosed |
| Fabricated lecture-watch reports coded for submission | Static analysis of reporting code | Demonstrated functionality; server acceptance untested |
| Integrity warnings removed; copy-paste enabled | Static analysis | Demonstrated functionality |
| Teacher surveys auto-completed with fixed responses | Static analysis | Demonstrated functionality; server acceptance untested |
| Weak credential storage; plaintext fallback; backup eligibility | Static analysis | Demonstrated weakness (local risk) |
| TLS/session weaknesses; remote banner injection channel | Static analysis | Demonstrated configuration/channel; no attack observed |
| Generic bridges usable with session cookies | Static analysis | Capability demonstrated; exploitation not found |
| Extension current-version (6.80) internal behaviour | Manifest, listing, trackers, v6.25 scan | Partial; version-labelled; current code not read |
| Developer advertising of bypass/AI features | Dated documentary captures | Demonstrated marketing (App. A) |
| Passwords/cookies transmitted to developer | Searched in full app analysis | **Not found; no such claim made** |
| Analytics/tracking in app | Full-code search | Not found |
| Question bank actually maintained server-side | Upload design; policy statement | Unconfirmed either way |
| University server accepted falsified reports | No server-side evidence; not tested live | **Not established; no such claim made** |
| Grade records altered server-side | No server-side evidence | **Not established; no such claim made** |
| Students identified via user-agent alone | Code string only | Not established; would require authenticated log correlation, if retained/reviewed |
| Legal liability of any person | Facts + public rules only | For competent authorities/courts; none asserted |

This separation is the paper's central methodological commitment. Client code proves implemented capability and design intent; only institutional and developer server records could prove acceptance, retention, and impact. Conflating the two would overstate the case and undermine the demonstrated findings, which are serious on their own terms: a tool used at cohort scale is coded to harvest live quiz questions silently, answer them with undisclosed AI, fabricate engagement and evaluation records, strip institutional warnings, and store multiple students' credentials weakly — while presenting itself in store descriptions largely as a study aid.

## 8. Defensive Implications

### 8.1 For institutions: validate where the record is written

1. **Server-side plausibility validation.** Lecture completion should be validated on the server against media length, elapsed wall-clock time, sequencing, parallelism across lectures, and pre/post-assessment completion — not accepted as client-asserted durations. The fabricated ranges found here (hundreds of seconds for video, seconds for readings, parallel submission) are exactly the patterns such validation catches.
2. **Assessment-flow integrity.** Quiz start should require server-verifiable completion of firewall/integrity steps bound to the attempt, so removing a warning client-side cannot substitute for the flow. Copy restrictions should be treated as advisory only; graded discussion and assignment design should assume copy-paste is available (e.g., personalised prompts, process evidence, oral defence sampling) rather than relying on a hidden field.
3. **Evaluation-data hygiene.** Uniform-response detection (identical option vectors, stock comments, implausible completion times) should flag survey batches for exclusion or review before they inform teaching decisions.
4. **Audit signals with due process.** Distinctive client fingerprints (such as the app's user-agent, if logs retain it), impossible completion patterns, quizzes opened without firewall flow, and uniform surveys are audit signals, not proof of individual misconduct; device sharing and log-retention limits must be considered, corroboration sought, and penalties decided through disciplinary process. Detection supports, but cannot replace, assessment design (Cotton et al., 2024; Dawson, 2021; Holden et al., 2021).
5. **Rules and education.** Publish unambiguous rules for third-party tools and AI assistance in graded work — distinguishing preparation (explanations, past papers, practice banks, calendars, dark mode, printing one's own material) from graded substitution (automated solving, falsified engagement, copied graded work) — with student education before enforcement waves.
6. **Store and disclosure engagement.** Where listings omit bypass functionality or privacy disclosures diverge from coded behaviour, institutions can report through store mechanisms with dated evidence; enforcement remains the store's decision, and no enforcement finding is claimed here.
7. **Question-bank hygiene.** Silent harvesting implies live items may accumulate outside institutional control; item rotation, per-student randomisation, and exposure monitoring reduce the value of harvested banks.

### 8.2 For students

Practice support and graded substitution are different acts. Explanations, past papers, and practice questions used in preparation are legitimate study; automated solving, falsified engagement, and copied graded work expose the student to disciplinary consequences (including, under examination warnings, an F grade in the course) and devalue the credential for every honest peer. Entering university credentials into third-party software adds account risk independent of integrity rules: weak local storage, blocked sign-out, and ignored certificate warnings were demonstrated here even though password transmission was not found. Students who have installed such tools should stop using bypass/AI-solving features, uninstall, and change their LMS password from the official site, especially if credentials were saved in a multi-account manager; uninstalling stops new exposure but does not erase records already submitted under the account.

### 8.3 For platform stores and developers of legitimate study tools

Listings should disclose assessment-affecting functionality in the main description, not only release notes or off-store channels; privacy disclosures should match coded data movement, including silent uploads and AI proxying, before use. Legitimate study features — calendars, reminders, themes, printing, mathematics rendering — are separable from bypass code; a tool offering only those, with honest disclosure and safe credential handling (ideally, never handling institutional passwords at all), would serve students without integrity or account risk. Wrapper applications for credentialed systems should meet browser-grade transport security: strict certificate validation, no mixed content, no user-certificate trust by default, working sign-out, origin-checked bridges, and no remotely fetched content injected into authenticated pages.

### 8.4 For researchers and AI governance

Companion-tool ecosystems around specific LMSs are measurable: store metrics, static analysis, and public developer materials support reproducible case studies without live interference. Minimum reporting standards recommended from this study: exact coverage counts, version labels on every artefact, dated hashed evidence, demonstrated/confirmed separation, absence claims bounded by coverage, and right of reply. For AI governance, the case shows generative AI arriving inside assessment not as a general chatbot but as an embedded, undisclosed-model feature of a bypass product, with questions harvested before answers are requested; institutional AI policy addressing only student-facing chatbots will miss this channel. Procurement, store-policy, server-validation, and assessment-design levers matter as much as classroom guidance (Kasneci et al., 2023; Miao & Holmes, 2023).

## 9. Limitations and Future Work

Single institution, single product family, December 2026 snapshots; extension internals characterised from public materials rather than full current code; server behaviour deliberately not probed; no prevalence, usage, or outcome data; manual static reading subject to the validity threats in Section 3.6. Future work: longitudinal tracking of the bypass-product category (versions, permissions, backend rotation, disclosure changes); comparative cases at other online universities and course platforms; institutional-log studies conducted in partnership with the university to test server acceptance and validation effectiveness; controlled evaluation of server-side countermeasures (plausibility validation, flow binding, survey hygiene) against documented client behaviours; and student-facing research on why companion tools are adopted and which legitimate features (reminders, calendars, themes) drive installation, so institutions can meet those needs safely.

## 10. Conclusion

A third-party companion tool with tens of thousands of users demonstrably implements silent question harvesting, AI quiz solving through an undisclosed model, fabricated engagement reports, removal of integrity controls, automated evaluation fabrication, and weak credential handling inside a university LMS, within a wider ecosystem of comparable products totalling roughly 67,000 rounded users. On current evidence it does not transmit passwords to the developer, and neither server compromise nor grade-record alteration is established or claimed. The integrity risk is structural: controls executed on the student's device can be rewritten by software the student installs, and records written from client assertions inherit that weakness. Institutions that validate on the server, design assessments assuming AI and copy-paste availability, enforce honest store disclosure, and educate students on the preparation/graded boundary will be resilient; those that trust the client will continue to record learning that did not happen.

## Ethics and Disclosure

Static analysis only; no live systems were accessed with the tool, no bypass was used, no personal data were collected, and package access controls were not circumvented. **AI assistance:** drafted with AI assistance under the author's direction; findings derive from the documented code analysis and evidence package. **Conflicts:** the author is an independent researcher and founder-engineer of MIHORA, a study platform in the same ecosystem; the paper is independent, not an official university publication, and has not been peer reviewed. A public summary with evidence appendix is available at study.mihora.tech/blog/is-vu-toolkit-safe-legal-ethical/; a related submission was made to a national newspaper blog in December 2026 (publication not confirmed at time of writing). Right of reply and corrections: factual errors shown to the author will be corrected in the canonical version.

## References

Arzt, S., Rasthofer, S., Fritz, C., Bodden, E., Bartel, A., Klein, J., Le Traon, Y., Octeau, D., & McDaniel, P. (2014). FlowDroid: Precise context, flow, field, object-sensitive and lifecycle-aware taint analysis for Android apps. *ACM SIGPLAN Notices, 49*(6), 259–269. https://doi.org/10.1145/2594291.2594299

Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). On the dangers of stochastic parrots: Can language models be too big? In *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency* (pp. 610–623). Association for Computing Machinery. https://doi.org/10.1145/3442188.3445922

Bretag, T., Harper, R., Burton, M., Ellis, C., Newton, P., Rozenberg, P., & van Haeringen, K. (2019). Contract cheating: A survey of Australian university students. *Studies in Higher Education, 44*(11), 1837–1856. https://doi.org/10.1080/03075079.2018.1462788

Cotton, D. R. E., Cotton, P. A., & Shipway, J. R. (2024). Chatting and cheating: Ensuring academic integrity in the era of ChatGPT. *Innovations in Education and Teaching International, 61*(2), 228–239. https://doi.org/10.1080/14703297.2023.2190148

Dawson, P. (2021). *Defending assessment security in a digital world: Preventing e-cheating and supporting academic integrity in higher education*. Routledge. https://doi.org/10.4324/9780429324178

Enck, W., Gilbert, P., Han, S., Tendulkar, V., Chun, B.-G., Cox, L. P., Jung, J., McDaniel, P., & Sheth, A. N. (2014). TaintDroid: An information-flow tracking system for realtime privacy monitoring on smartphones. *ACM Transactions on Computer Systems, 32*(2), Article 5. https://doi.org/10.1145/2619091

Felt, A. P., Chin, E., Hanna, S., Song, D., & Wagner, D. (2011). Android permissions demystified. *Proceedings of the 18th ACM Conference on Computer and Communications Security*, 627–638. https://doi.org/10.1145/2046707.2046779

Higher Education Commission. (2026). *Framework on the use of generative AI tools in higher education institutions* (notified September 4, 2026). Government of Pakistan.

Holden, O. L., Norris, M. E., & Kuhlmeier, V. A. (2021). Academic integrity in online assessment: A research review. *Frontiers in Education, 6*, Article 639814. https://doi.org/10.3389/feduc.2021.639814

Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys, 55*(12), Article 248. https://doi.org/10.1145/3571730

Kasneci, E., Sessler, K., Küchemann, S., Bannert, M., Dementieva, D., Fischer, F., Gasser, U., Groh, G., Günnemann, S., Hüllermeier, E., Krusche, S., Kutyniok, G., Michaeli, T., Nerdel, C., Pfeffer, J., Poquet, O., Sailer, M., Schmidt, A., Seidel, T., . . . Kasneci, G. (2023). ChatGPT for good? On opportunities and challenges of large language models for education. *Learning and Individual Differences, 103*, Article 102274. https://doi.org/10.1016/j.lindif.2023.102274

Li, L., Bartel, A., Bissyandé, T. F., Klein, J., Le Traon, Y., Arzt, S., Rasthofer, S., Bodden, E., Octeau, D., & McDaniel, P. (2015). IccTA: Detecting inter-component privacy leaks in Android apps. *Proceedings of the 37th International Conference on Software Engineering* (Vol. 1, pp. 280–291). IEEE. https://doi.org/10.1109/ICSE.2015.48

Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. https://doi.org/10.54675/EWZM9535

Virtual University of Pakistan. (2020). *Student (Discipline and Conduct) Regulations, 2020*.

Virtual University of Pakistan. (2021). *Examination Regulations, 2021*.

Whitlow, E., & Metts, S. (2024). Assuring academic integrity of online testing in fundamentals of accounting courses. *Online Learning, 28*(1), 87–105. https://doi.org/10.24059/olj.v28i1.3706

## Appendix A. Evidence Package Inventory

Package assembled 27 December 2026. Archive: `VU-Toolkit-public-proofs-2026-12-27.zip`, 3,732,058 bytes, SHA-256 `3c2fda0e92ab4d0ddf88833719507c713fb75d993916df0ca13e79b6b0db32a3`. Originals and web derivatives are distinguished; hashes below were verified against the files held. Capture dates/times are Pakistan Time (PKT) as recorded in the public summary. Personal traces were cropped from published derivatives; developer personal contact details present in originals are not reproduced in this paper.

**Table A1. Proofs: provenance, integrity, and evidentiary limits.**

| # | Proof | Date / version | Size; dimensions | SHA-256 | Source | What it proves | What it does not prove |
|---|---|---|---|---|---|---|---|
| P1 | Promotional image (original PNG) | Captured 2 Dec 2026, 21:09 PKT | 311,047 B; 1280×800 | `b627991d1cc61a497c3473f262556ab4641e39f087062de3244b3f32cd9ee282` | Developer listing/promotion | Developer advertised lecture bypass, AI quiz solving, firewall bypass, GDB copy-paste, survey bypass, Cisco copy/solve as headline features | Code behaviour of any version; current (6.80) functionality |
| P1w | Promotional image (WebP derivative) | Derived 27 Dec 2026 | 123,012 B; 1280×800 | `65a43ad766b704063c3fbce2fdd669f372874f8e9340fe0e1bd754f0458710a9` | Conversion of P1 for publication | Same content as P1 in web format | Anything beyond P1 |
| P2 | Extension popup capture (original PNG) | v6.40; captured 2 Dec 2026, 21:09 PKT | 123,512 B; 453×936 | `88fc4dd86155d849e99c46401490e270c879cece7ecb867e61ab13b8bb4230b3` | Extension interface | v6.40 presented toggles for lecture bypass, AI solving, quiz screenshot, assignment/GDB copy-paste, survey bypass, Cisco copy | v6.80 behaviour; that toggles functioned as labelled |
| P2w | Popup capture (WebP derivative) | Derived 27 Dec 2026 | 53,630 B; 453×936 | `f91e32516bb9b0e81785d3b9cae9a3c8b327ffb91b246500fe3a574a7ae0e3f1` | Conversion of P2 | Same content as P2 | Anything beyond P2 |
| P3 | Developer update page (PDF record, 2 pages) | v6.40 content; captured 2 Dec 2026, 21:09 PKT | 883,415 B | `048053bd2daae6a50e0fd389e5d3c405f51761a90c51e0679cf463aa07c75ab9` | Developer update page | Developer version notes that day, incl. Cisco/NetAcad free-solve claim, channel/group promotion, rating request. Note: the phrase "Copy & Solve with AI" does **not** appear in this PDF; it appears in P1/P4 | AI-solving claims (absent here); later-version behaviour |
| P3w | Update page first-page image (WebP) | Derived 27 Dec 2026 | 14,404 B; 855×580 | `80eb7b48a17d031098dad1bbd9acac7288cc5f755c79b1e2df770fe613bd9f57` | Rendering of P3 p.1 | Visual record of P3 first page | Full PDF content |
| P4 | WhatsApp announcement video | 22 Dec 2026, 09:47 PKT; 20.35 s; ~28,000 followers shown | 3,219,172 B; 388×848 (H.264/AAC) | `7497410283fe373a939ed3fca1f3fed0cb6c2e89c1bf93a054b8f24f3275c8c0` | Developer WhatsApp channel | Developer announced app with quiz copy/AI solve, GDB copy-paste, one-click lecture viewing; channel scale | App code behaviour; store-description content |
| P4w | Announcement frame (WebP) | Frame from P4 | 38,040 B; 388×848 | `09495e86ff45b497be46ac54e4a4aadfab5c0fa191536ac5d2f31ed6ea169395` | Extracted frame (clean 10 s frame used; 19 s frame had recording overlay) | Feature list as announced | Anything beyond P4 |
| P4a | Announcement crop: app presentation (WebP) | Derived 27 Dec 2026 | 265,050 B; 1164×2295 | `f4fe24c585f903ba30e16b4f5dad792446dc0ffbba0d20c41ac7efaed04d7507` | Cropped frame from P4, status details removed | App presented as carrying extension's powerful features | Code behaviour |
| P4b | Announcement crop: feature list (WebP) | Derived 27 Dec 2026 | 259,976 B; 1164×2295 | `da282652c1f319ffc654613150ca366bf086453508a54b1fe95b3f7fbc46eb72` | Cropped frame from P4 | Advertised one-click lectures, quiz copy/AI solve, screenshot/PDF, dark theme, GDB copy-paste | Code behaviour; Play description content |
| P5 | Report-pack note (authors' explanatory/complaint drafts) | Prepared 2 Dec 2026 evening; packaged 27 Dec 2026 | 4,795 B | `f468af51387c08114f444a917e3e5f01e6b3b0890b7f49e287c4d0b2758cf462` | Authors, **not developer evidence** | Provenance/context of the proof set; draft institutional-report wording (nothing submitted from that pack) | Any developer claim or behaviour; excluded from public evidence presentation |
| P6 | Academic-rules excerpt image (WebP) | Derived 27 Dec 2026 | 71,734 B; 1462×593 | `4dca15507fc0eac0b3fc8c472af7f1803023870083d0a0b12a622e41490b4f9a` | University academic rules | Grade relevance of semester components as published | Individual penalty outcomes |

Version-label discipline: P2/P3 prove what **v6.40** advertised on 2 December 2026; the listing later showed **6.80**, whose internals rest on manifest/listing/tracker evidence only. P4 proves December 2026 app marketing; app behaviour rests on the v1.0.4 static analysis. No proof in this appendix, alone or combined, establishes password transmission, server acceptance of falsified records, or grade alteration.

## Appendix B. Claim-to-Evidence Index

| Paper claim | Primary basis | Corroboration | Limit |
|---|---|---|---|
| Silent quiz upload on page load | App quiz-solver script (59,055 B) | Extension manifest/advertising indicate same pattern | Receipt/retention unobserved |
| AI answers via developer server | App script + native fallback | P1, P4 advertising; release notes | Model/logging undisclosed |
| Fabricated lecture reports | App lecture script | P1, P2, P4 advertising | Server acceptance untested |
| Warning removal; copy-paste enablement | App firewall/copy-paste scripts | P1, P2 advertising | Extension current code unread |
| Survey fabrication | App survey script | P1, P2 advertising | Server acceptance untested |
| Weak credential storage | App accounts script + native storage/backup config | — | Local risk only; no transmission found |
| TLS/session/bridge weaknesses | Native WebView/bridge code | — | No attack/exploitation observed |
| Extension permissions/backends/remote messaging | v6.80 public manifest | Trackers; v6.25 scan (older) | Current code not read |
| Scale/ecosystem counts | Store listings, Dec 2026 | P4 follower count; promotional banner | Rounded snapshots; overlap possible |
| Rules context | VU regulations; HEC framework | Public summary legal survey | Penalties/liability for authorities |

## Appendix C. Glossary

**Assessment security:** measures hardening assessment against cheating, including detection and evidencing (Dawson, 2021). **Demonstrated functionality:** behaviour implemented in examined code under a stated trigger. **Confirmed compromise:** server-side acceptance/effect established by institutional records — not established here. **GDB:** graded discussion board activity. **MAIN world:** page's own JavaScript context, as opposed to an isolated extension context. **Static analysis:** examination of code without executing it. **VULMS:** Virtual University learning management system.
