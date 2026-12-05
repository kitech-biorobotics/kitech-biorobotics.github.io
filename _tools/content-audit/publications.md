# Initial Suncheol Kwon publication sync audit

The later Ahn/Shin expansion and current 47-record totals are documented in [researcher-publications.md](researcher-publications.md).

Source: `suncheolkwon.github.io/_publications` (local checkout).
Scope: source `date` on or after 2022-01-01, category `manuscripts` or `conferences`, excluding `Submitted`.

## Counts

- 16 publications: 11 international journal articles and 5 international conference proceedings.
- 8 existing page bundles matched by DOI or normalized title and updated in place.
- 8 new page bundles added.
- 16 `cite.bib` files and 16 unique entries in `publications.bib`.
- 15 publications have source DOIs; 2026 ICNR has no source DOI.

## Source mapping

| Personal-site source | Lab page bundle | Type | Action |
| --- | --- | --- | --- |
| `2022jmmb-sleepmonitoring.md` | `2022-jmmb-sleepmonitoring` | Journal | Added |
| `2023actuator-skwon-fingerprosthesis.md` | `2023-actuator-skwon-fingerprosthesis` | Journal | Updated |
| `2023jner-wsshin-afo.md` | `2023-jner-wsshin-afo` | Journal | Updated |
| `2024access-skwon-clutch.md` | `2024-access-skwon-clutch` | Journal | Updated |
| `2024aim-wsshin-gearbox.md` | `2024-aim-wsshin-gearbox` | Conference | Updated |
| `2024applied-skwon-emgnalysis.md` | `2024-applied-skwon-emgnalysis` | Journal | Updated |
| `2025jner-skwon-botoxrehab.md` | `2025-jner-skwon-botoxrehab` | Journal | Added |
| `2025tmech-wsshin-vsa.md` | `2025-tmech-wsshin-vsa` | Journal | Updated |
| `2025ur-stpark-airknee.md` | `2025-ur-stpark-airknee` | Conference | Updated |
| `2026access-skwon-handexo.md` | `2026-access-skwon-handexo` | Journal | Added |
| `2026access-skwon-hipexo.md` | `2026-access-skwon-hipexo` | Journal | Updated |
| `2026aim-wsshin-gearbox.md` | `2026-aim-wsshin-gearbox` | Conference | Added |
| `2026icnr-skwon-emgclassification.md` | `2026-icnr-skwon-emgclassification` | Conference | Added |
| `2026sensors_fingertip.md` | `2026-sensors-fingertip` | Journal | Added |
| `2026tmech-armsupport-tsa.md` | `2026-tmech-armsupport-tsa` | Journal | Added |
| `2026ur-swkim-ssin.md` | `2026-ur-swkim-ssin` | Conference | Added |

## Metadata preservation

- Source titles, author order/spelling, DOI values, dates, publication categories, venues, and available volume/issue/page/article-number fields were retained. Existing bibliography-only metadata such as ISSNs, keywords, and known pages was preserved when the source had no replacement.
- The hip-exoskeleton record had no DOI in the lab site; normalized title matching identified it as an existing publication. Its DOI and full date now match the personal site.
- The Airknee record matched by DOI despite the award text formerly embedded in its title. The bibliographic title is now clean. Both source award labels remain visible after the venue using the existing citation renderer, in the page summary/body, and in the BibTeX note. No shared template or stylesheet was changed.
- `2026-icnr-skwon-emgclassification` initially had no source authors/DOI/pages. A follow-up link audit verified the official [ICNR 2026 program, PDF page 59 / printed page 58](https://2026.icneurorehab.org/wp-content/uploads/2026/09/ICNR2026_PROGRAM_booklet_v2.1-45.7-MB.pdf#page=59), paper ID263. The exact title and authors Siwoo Kim, Wonseok Shin, Bummo Ahn, and Suncheol Kwon match. These authors and the program source link were added to both sites and citation records. A DOI or individual paper page was not verified; no DOI/pages were invented.
- `2026-tmech-armsupport-tsa` is marked Early Access in source metadata and the citation note; empty volume/pages were not invented.
- Article identifiers are stored as `article_number` in front matter and `eid` in BibTeX, not reclassified as page ranges.
- Both per-page citations and the aggregate bibliography carry exact source `date`, plus year/month/day. Citation titles are protected with braces to preserve capitalization.
- Existing generated `publishDate` values were preserved; no artificial publish timestamps were added to new content.

## Excluded records

- `2026ijms-backlashmodeling.md` — Submitted manuscript; no published journal/conference venue in source.
- `2026tnsre-airknee.md` — Submitted manuscript; no published journal/conference venue in source.
- Pre-2022 source dates were excluded. In particular, the two ICNR 2020 records retain 2020 source dates even though their proceedings were published later.

## Validation

- Independently reconciled source selection and duplicate counts.
- Checked all 16 target titles, dates, DOI values and author counts against the source.
- Confirmed unique normalized titles, unique nonempty DOIs, and 11 journal / 5 conference type counts.
- Confirmed each bundle citation is present in `publications.bib`, all 16 keys are unique, and citation braces balance. The ICNR authors were subsequently verified from its official program; its DOI remains unverified.
- `git diff --check -- content/publication publications.bib` passed.
- Full Hugo build and visual checks are handled by the build agent.

## Import workflow note

The former automatic Academic import workflow was changed to a manual action during the initial publication update. Repository cleanup subsequently replaced direct commits with a read-only import preview artifact. Its generated folders must be matched to existing records before use: the converter's slug normalization differs from three existing page paths and can otherwise create duplicate papers. It no longer writes to the site's source tree.

The initial import also found a `day` field for the 2023 JNER paper while its generated page used day 01. Preserve curated dates, missing-author handling, and award presentation when reviewing generated metadata.

## Follow-up direct links

The DOI audit verified all 15 existing DOI registrations and publisher destinations. Each corresponding page now has a native Hugo `url_source` link to its verified IEEE, Springer, MDPI, or World Scientific article. The ICNR record links to its official program instead. The DOI links and citation-list styling remain in place.
