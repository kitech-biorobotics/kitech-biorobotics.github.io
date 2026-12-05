# Researcher publication expansion audit

This extends the initial Suncheol Kwon import documented in [publications.md](publications.md). Checked 5 December 2026.

## Subsequent affiliation exclusions

The owner subsequently excluded the following four journal papers because they do not list a KITECH affiliation. They were removed from the page bundles and `publications.bib`; do not re-import them solely because they appear in an investigator's publication history.

- `2022-jmmb-sleepmonitoring`
- `2012-ahn-robotic-palpation-and-mechanical-property-characterization-for-abnormal-tissue-localization`
- `2013-kim-local-property-characterization-of-prostate-glands-using-inhomogeneous-modeling-based`
- `2023-park-stiffness-switchable-hydrostatic-transmission-toward-safe-physical-humanrobot-interaction`

The owner later explicitly excluded one additional journal paper. It must also remain excluded from imports:

- `2014-kim-digital-rectal-examination-in-a-simulated-environment-using-sweeping-palpation` — *Digital rectal examination in a simulated environment using sweeping palpation and mechanical localization*, DOI `10.1007/s12541-013-0321-6`.

The current collection contains **43 publications: 28 journal articles and 15 conference publications**, with 40 DOI links and three official program/abstract/proceedings links. Citation and duplicate Source Document buttons are hidden in publication views.

Historically, the first four exclusions reduced the collection to 43 publications (29 journal articles and 14 conference publications). The subsequent [CV review](ahn-cv-update.md) added one verified ASPE conference publication, producing 44 publications before the additional exclusion above. The import counts and mappings below document the original 47-record import, before all five exclusions and the CV review.

## Original import union (historical)

| Set | Verified selected records | Existing records merged | New records |
| --- | ---: | ---: | ---: |
| Suncheol Kwon baseline (2022 onward) | 16 | — | 16 baseline |
| Wonseok Shin (2023 onward, inclusive) | 11 | 8 | 3 |
| Bummo Ahn (2012 onward, inclusive) | 36 | 8 | 28 |
| Final unique site collection | **47** | | **31 added to baseline** |

- **33 journal articles and 14 international conference publications.** The conference section includes one explicitly labeled EUS conference abstract and preserves the existing ICNR 2026 program record.
- 45 records have verified DOI values. EUS 2013 and ICNR 2026 have official program/abstract links without an invented DOI.
- All original 16 page paths, dates, and DOI identities are preserved. Shared papers appear once, with verified full author lists and supplemental bibliographic metadata.
- DOI comparison ignores casing; normalized-title comparison catches no-DOI duplicates and title variants. No conflicting DOI/title pair was encountered.

## Scope and research coverage

- Bummo Ahn: all 63 rows of the supplied [Scholar profile](https://scholar.google.com/citations?user=ibIV8L0AAAAJ&view_op=list_works&sortby=pubdate) were inspected (Show more disabled), including 42 rows dated 2012 or later. Publisher records, Crossref, the [KITECH profile](https://www.kitech.re.kr/researcher/view?id=20120517&tab=5) and its second publication page, and [KAIST international publications](https://biorobotics.kaist.ac.kr/international-publications/) were cross-checked. Supplemental discovery identified omitted eligible papers.
- Wonseok Shin: all 41 Scholar rows linked from the [official personal website](https://sites.google.com/view/wonseok-shin/) were inspected; 20 are dated 2023 onward. Eleven published international papers were verified. Seven domestic conference items, one doctoral thesis, and one preprint were excluded.
- Patents, domestic publications, theses, preprints, Submitted manuscripts, and records outside each researcher’s inclusive year range were excluded. Preprints were not duplicated when a published version was selected.
- Public lists and publisher/institutional evidence were used; this is not a claim to have accessed a complete private CV.

## Metadata and display decisions

- Existing citation layout is unchanged. The conference heading is now **International Conference Publications**, so it does not incorrectly call every entry a peer-reviewed full proceeding.
- EUS 2013 uses `publication_subtype: conference-abstract`, a visible **Conference abstract** label, and abstract number 8. The program PDF page reference is kept in the URL instead of being presented as a verified article page range. The abstract collection DOI was not assigned to this individual contribution.
- Existing ICNR 2026 retains its verified four authors and official program source (actual PDF page 59, printed page 58). A DOI/individual publisher page remains unverified.
- New year-only records use January 1 internally only for sorting, `date_precision: year`, `show_date: false`, and an explicit Publication year line. The exact unknown day is not shown as a fact. Month-only records retain month precision in citation exports and display January 2006-style dates.
- Existing dates are preserved to avoid replacing issue/conference dates with earlier online dates. New Mechatronics paper DOI contains 2022 but its verified issue is April 2023; it correctly belongs in Shin’s 2023-onward scope.
- HTML entities were decoded before display/export. BibTeX keeps literal ampersands escaped and preserves the family name `de Novi, Gianluca`.
- Four newly imported MDPI numeric locators (5299, 2886, 1431, 1921) were confirmed as article identifiers on the official article pages and stored as `article_number` / BibTeX `eid`, not page ranges. World Scientific locator 1950001 remains in the source-provided `pages` field because explicit article-number classification could not be verified; the site does not add a `pp.` label for that field.
- Shared Airknee awards remain outside the clean bibliographic title and visible in the existing citation layout.
- All Source buttons use HTTPS. Four legacy HTTP Springer destinations were directly checked (HTTP 200, matching article title) and changed to their canonical HTTPS article URLs.
- Cupping paper DOI `10.19852/j.cnki.jtcm.2021.05.015` is explicitly indexed by [PubMed PMID 34708641](https://pubmed.ncbi.nlm.nih.gov/34708641/). Since Crossref lookup is unavailable for this DOI and resolver access is restricted, Source links to that verified PubMed record instead of duplicating the DOI resolver.

## Original import record mapping (historical)

| Site page bundle | Publication year | Scope membership | DOI / official source |
| --- | ---: | --- | --- |
| `2026-icnr-skwon-emgclassification` | 2026 | Kwon baseline | [Source](https://2026.icneurorehab.org/wp-content/uploads/2026/09/ICNR2026_PROGRAM_booklet_v2.1-45.7-MB.pdf#page=59) |
| `2026-sensors-fingertip` | 2026 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.3390/s26154756) · [Source](https://www.mdpi.com/1424-8220/26/15/4756) |
| `2026-ur-swkim-ssin` | 2026 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1109/ur69537.2026.11626810) · [Source](https://ieeexplore.ieee.org/document/11626810/) |
| `2026-aim-wsshin-gearbox` | 2026 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1109/aim65483.2026.11658147) · [Source](https://ieeexplore.ieee.org/document/11658147/) |
| `2026-tmech-armsupport-tsa` | 2026 | Kwon baseline | [DOI](https://doi.org/10.1109/TMECH.2026.3681318) · [Source](https://ieeexplore.ieee.org/document/11494333/) |
| `2026-access-skwon-handexo` | 2026 | Kwon baseline | [DOI](https://doi.org/10.1109/ACCESS.2026.3678939) · [Source](https://ieeexplore.ieee.org/document/11457865/) |
| `2026-access-skwon-hipexo` | 2026 | Kwon baseline | [DOI](https://doi.org/10.1109/ACCESS.2026.3676294) · [Source](https://ieeexplore.ieee.org/document/11450369/) |
| `2025-ur-stpark-airknee` | 2025 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1109/ur65550.2025.11078079) · [Source](https://ieeexplore.ieee.org/document/11078079/) |
| `2025-jner-skwon-botoxrehab` | 2025 | Kwon baseline | [DOI](https://doi.org/10.1186/s12984-025-01584-1) · [Source](https://link.springer.com/article/10.1186/s12984-025-01584-1) |
| `2025-tmech-wsshin-vsa` | 2025 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1109/tmech.2024.3517540) · [Source](https://ieeexplore.ieee.org/document/10819944/) |
| `2024-access-skwon-clutch` | 2024 | Kwon baseline, Shin ≥2023 | [DOI](https://doi.org/10.1109/access.2024.3513353) · [Source](https://ieeexplore.ieee.org/document/10786196/) |
| `2024-applied-skwon-emgnalysis` | 2024 | Kwon baseline | [DOI](https://doi.org/10.3390/app142311119) · [Source](https://www.mdpi.com/2076-3417/14/23/11119) |
| `2024-aim-wsshin-gearbox` | 2024 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1109/aim55361.2024.10637046) · [Source](https://ieeexplore.ieee.org/document/10637046/) |
| `2023-actuator-skwon-fingerprosthesis` | 2023 | Kwon baseline, Ahn ≥2012 | [DOI](https://doi.org/10.3390/act12120434) · [Source](https://www.mdpi.com/2076-0825/12/12/434) |
| `2023-jner-wsshin-afo` | 2023 | Kwon baseline, Ahn ≥2012, Shin ≥2023 | [DOI](https://doi.org/10.1186/s12984-023-01261-1) · [Source](https://jneuroengrehab.biomedcentral.com/articles/10.1186/s12984-023-01261-1) |
| `2023-park-stiffness-switchable-hydrostatic-transmission-toward-safe-physical-humanrobot-interaction` | 2023 | Shin ≥2023 | [DOI](https://doi.org/10.1109/thms.2023.3294517) · [Source](https://ieeexplore.ieee.org/document/10192588/) |
| `2023-park-preliminary-study-of-portable-vibrotactile-and-electrical-stimulation-system-for` | 2023 | Shin ≥2023 | [DOI](https://doi.org/10.1109/ur57808.2023.10202396) · [Source](https://ieeexplore.ieee.org/document/10202396/) |
| `2023-shin-switchable-compliant-actuator-with-fast-stiffness-modulation-and-energy-efficient` | 2023 | Shin ≥2023 | [DOI](https://doi.org/10.1016/j.mechatronics.2022.102929) · [Source](https://www.sciencedirect.com/science/article/pii/S0957415822001477) |
| `2022-choi-underwater-gripping-control-with-waterproof-glove-for-robot-hand` | 2022 | Ahn ≥2012 | [DOI](https://doi.org/10.1049/ell2.12639) · [Source](https://ietresearch.onlinelibrary.wiley.com/doi/10.1049/ell2.12639) |
| `2022-jeong-characterization-of-circumference-and-internal-pressure-of-a-penis-by` | 2022 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s12541-021-00569-z) · [Source](https://link.springer.com/10.1007/s12541-021-00569-z) |
| `2022-jmmb-sleepmonitoring` | 2022 | Kwon baseline | [DOI](https://doi.org/10.1142/S0219519422400231) · [Source](https://www.worldscientific.com/doi/10.1142/S0219519422400231) |
| `2021-ahn-optimal-intensity-and-duration-of-cupping-for-minimizing-possible-mechanical` | 2021 | Ahn ≥2012 | [DOI](https://doi.org/10.19852/j.cnki.jtcm.2021.05.015) · [Source](https://pubmed.ncbi.nlm.nih.gov/34708641/) |
| `2021-nam-gait-analysis-accuracy-difference-with-different-dimensions-of-flexible-capacitance` | 2021 | Ahn ≥2012 | [DOI](https://doi.org/10.3390/s21165299) · [Source](https://www.mdpi.com/1424-8220/21/16/5299) |
| `2020-lee-real-time-human-action-recognition-with-a-low-cost-rgb` | 2020 | Ahn ≥2012 | [DOI](https://doi.org/10.3390/s20102886) · [Source](https://www.mdpi.com/1424-8220/20/10/2886) |
| `2020-ahn-compliance-control-of-slave-manipulator-using-emg-signal-for-telemanipulation` | 2020 | Ahn ≥2012 | [DOI](https://doi.org/10.3390/app10041431) · [Source](https://www.mdpi.com/2076-3417/10/4/1431) |
| `2020-ahn-optimal-microneedle-design-for-drug-delivery-based-on-insertion-force` | 2020 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s12555-019-0220-8) · [Source](https://link.springer.com/article/10.1007/s12555-019-0220-8) |
| `2020-choi-monitoring-system-for-diabetic-foot-ulceration-patients-using-robotic-palpation` | 2020 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s12555-019-0242-y) · [Source](https://link.springer.com/article/10.1007/s12555-019-0242-y) |
| `2019-choi-a-flexible-sensor-for-suture-training` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1109/lra.2019.2933995) · [Source](https://ieeexplore.ieee.org/document/8792097/) |
| `2019-lee-shock-absorber-mechanism-based-on-an-sma-spring-for-lightweight` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s12541-019-00169-y) · [Source](https://link.springer.com/article/10.1007/s12541-019-00169-y) |
| `2019-oh-research-on-patient-satisfaction-of-robotic-telerounding-a-pilot-study` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1016/j.urology.2019.04.030) · [Source](https://linkinghub.elsevier.com/retrieve/pii/S0090429519304200) |
| `2019-jung-tactile-transfer-glove-using-vibration-motor` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/978-981-13-3194-7_23) · [Source](https://link.springer.com/chapter/10.1007/978-981-13-3194-7_23) |
| `2019-nam-development-of-pant-type-harness-with-fabric-air-pocket-for` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.3390/app9091921) · [Source](https://www.mdpi.com/2076-3417/9/9/1921) |
| `2019-kim-infra-obturator-tension-sling-for-urinary-incontinence-treatment` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1142/s0219519419500015) · [Source](https://www.worldscientific.com/doi/abs/10.1142/S0219519419500015) |
| `2019-kim-development-of-an-interactive-game-based-mirror-image-hand-rehabilitation` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s11370-018-00272-5) · [Source](https://link.springer.com/article/10.1007/s11370-018-00272-5) |
| `2019-ahn-incision-sensor-using-conductive-tape-for-cricothyrotomy-training-simulation-with` | 2019 | Ahn ≥2012 | [DOI](https://doi.org/10.1109/access.2019.2891958) · [Source](https://ieeexplore.ieee.org/document/8607980/) |
| `2015-ahn-gs11-3-infra-obturator-tension-sling-for-urinary-incontinence-treatment` | 2015 | Ahn ≥2012 | [DOI](https://doi.org/10.1299/jsmeapbio.2015.8.216) · [Source](https://www.jstage.jst.go.jp/article/jsmeapbio/2015.8/0/2015.8_216/_article) |
| `2014-ahn-robotic-system-with-sweeping-palpation-and-needle-biopsy-for-prostate` | 2014 | Ahn ≥2012 | [DOI](https://doi.org/10.1002/rcs.1543) · [Source](https://onlinelibrary.wiley.com/doi/10.1002/rcs.1543) |
| `2014-kim-indenter-study-associations-between-prostate-elasticity-and-lower-urinary-tract` | 2014 | Ahn ≥2012 | [DOI](https://doi.org/10.1016/j.urology.2013.10.061) · [Source](https://www.sciencedirect.com/science/article/abs/pii/S0090429513015136) |
| `2014-kim-digital-rectal-examination-in-a-simulated-environment-using-sweeping-palpation` | 2014 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s12541-013-0321-6) · [Source](https://link.springer.com/article/10.1007/s12541-013-0321-6) |
| `2013-jin-1g-3-the-development-of-interactive-ski-simulation-system-by` | 2013 | Ahn ≥2012 | [DOI](https://doi.org/10.5100/jje.49.S432) · [Source](https://www.jstage.jst.go.jp/article/jje/49/Supplement/49_S432/_article/-char/en) |
| `2013-kim-advanced-2d-machine-palpation-for-tissue-abnormality-localization-in-a` | 2013 | Ahn ≥2012 | [DOI](https://doi.org/10.1109/WHC.2013.6548397) · [Source](https://ieeexplore.ieee.org/document/6548397/) |
| `2013-kim-local-property-characterization-of-prostate-glands-using-inhomogeneous-modeling-based` | 2013 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s11517-012-0984-7) · [Source](https://link.springer.com/article/10.1007/s11517-012-0984-7) |
| `2013-kim-indenter-study-higher-elasticity-of-prostate-is-associated-with-lower` | 2013 | Ahn ≥2012 | [Source](https://engineering-urology.org/am/28EUS_2013.pdf#page=24) |
| `2012-ahn-robotic-palpation-and-mechanical-property-characterization-for-abnormal-tissue-localization` | 2012 | Ahn ≥2012 | [DOI](https://doi.org/10.1007/s11517-012-0936-2) · [Source](https://link.springer.com/article/10.1007/s11517-012-0936-2) |
| `2012-lee-localization-of-abnormality-using-finite-element-modeling-of-prostate-glands` | 2012 | Ahn ≥2012 | [DOI](https://doi.org/10.1109/BioRob.2012.6290915) · [Source](https://ieeexplore.ieee.org/document/6290915/) |
| `2012-ottensmeyer-ocular-and-craniofacial-trauma-treatment-training-system-overview-eyelid-laceration` | 2012 | Ahn ≥2012 | [DOI](https://doi.org/10.3233/978-1-61499-080-2-319) · [Source](https://ebooks.iospress.nl/Extern/OpenUrl.aspx?issn=1875-4163&volume=13&spage=319) |
| `2012-novi-event-driven-surgical-gesture-segmentation-and-task-recognition-for-ocular` | 2012 | Ahn ≥2012 | [DOI](https://doi.org/10.3233/978-1-61499-080-2-341) · [Source](https://ebooks.iospress.nl/Extern/OpenUrl.aspx?issn=1875-4163&volume=13&spage=341) |

## Held candidates — not added

These five Ahn-related candidates lack a verified separately published paper record or sufficiently complete primary evidence. No DOI, authorship, or full-paper status was guessed.

- **Mechanical Localization in a Simulated Environment** (2013): Only supplied Scholar profile supports record. Exact-title web searches and KAIST lab international-publications list did not yield a program/proceedings or publisher record. Scholar detail is behind session verification. Do not assume it is the same as the independently verified World Haptics paper or 2014 journal article; hold for primary source.
  [Available evidence](https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ibIV8L0AAAAJ&pagesize=100&sortby=pubdate&citation_for_view=ibIV8L0AAAAJ:eflP2zaiRacC).
- **Step length adaptable active ankle foot orthosis for drop foot patients** (2018): Official conference paper list confirms paper P00312/session TP-B-35, and proceedings contents gives authors and KITECH/UST affiliation, but pages are N/A. No publisher full-paper record or DOI found. Hold as presentation candidate pending publication evidence.
  [Available evidence](https://www.proceedings.com/content/042/042198webtoc.pdf#page=23).
- **Optimal Microneedle Design for Drug Delivery Based on Insertion Force Experiments with Variable Geometry** (2017): Official oral presentation program confirms paper SW7001, 2017-10-28 10:45–11:00. Program alone does not establish a separately published conference paper. Later 2020 journal paper with same title exists; do not duplicate without proceedings evidence.
  [Available evidence](https://imeti.org/IMETI2017/download/Oral%2C%20Poster%20presentation.pdf#page=9).
- **Urinary Incontinence Treatment Tension Sling** (2017): Additional presentation found on the same official program: SW7002, 2017-10-28 11:00–11:15. No separate full-paper proceedings/DOI verified. Potentially related to 2015 conference and 2019 journal study, but do not merge or infer identity without source.
  [Available evidence](https://imeti.org/IMETI2017/download/Oral%2C%20Poster%20presentation.pdf#page=9).
- **Portable Palpation Probe for Diabetic Foot Ulceration Monitoring** (2018): Publisher has a one-page conference abstract, event Boston 2018-04-23–24. Full journal/conference paper and DOI not found. Keep as abstract candidate outside selected full-paper list.
  [Available evidence](https://publications.waset.org/abstracts/91632.pdf#page=1).

## Validation

- Independent reconciliation confirmed the final 47 unique records, 33/14 category split, 45 unique DOI values, and no normalized-title duplicates.
- Verified all selected author orders, publication types, inclusive year cutoffs and canonical duplicate paths.
- Checked front matter against each bundle’s BibTeX title, author sequence, year, DOI and type, including the multiword family name de Novi.
- Each of 47 `cite.bib` entries appears exactly once in `publications.bib`; original citation keys are retained for existing records.
- Year-only and month-only precision, EUS subtype/abstract label, ICNR program metadata, and Airknee award preservation were checked.
- `git diff --check -- content/publication publications.bib _tools/content-audit` passed. Full site build and UI checks are handled by the main task.

## Working evidence files

- `/workspace/lab-ahn-publications.json` and `.md`: full selected metadata, source URLs, exclusions and unresolved decisions.
- `/workspace/lab-shin-publications.json` and `.md`: Shin selection and complete-profile screening.
- `/workspace/lab-publications-integration-shin.json`, `lab-publications-integration-ahn.json`, and `lab-publications-integration-abstract.json`: exact add/merge operations.
- `/workspace/lab-publication-https-check.json`: four verified HTTPS migrations.
