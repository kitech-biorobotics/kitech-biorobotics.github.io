# Lab content conventions

- Publications are grouped into international journal articles and conference publications, newest first. The citation view assigns two-digit descending numbers within each group. A DOI is the primary button; a paper without a DOI keeps its official Program or Abstract link.
- Include only papers approved for the lab's publication list. The four affiliation exclusions in [the publication audit](content-audit/researcher-publications.md) must not be restored by a bibliography import.
- Patent records in `data/patents.json` list verified grants assigned to KITECH. Keep application numbers distinct from registration numbers and registration dates distinct from publication dates. Related grants in different jurisdictions have separate records with a shared family ID. Do not infer current enforceability from a grant record.
- Use **Principal Investigators** in team headings and navigation. Bummo Ahn is the **Group Leader**. In news, write **Dr.** before every principal investigator's name and identify Dr. Bummo Ahn as Group Leader.
- Member `enrollment_order` values record the confirmed admission/joining sequence, not calendar years. Equal values represent the same cohort and are ordered by name. Members with no confirmed order follow in stable name order; do not infer an entry year from a graduation or publication date.
- The current student order is Seungtae Park, Siwoo Kim, Sungeun Kim and Yoonhyuk Jang (same cohort), then Yurong Xu.
- News uses `event_date` for newest-first ordering and displays 10 entries per page. Set `event_date_label` to the known date and `event_date_precision: month` when only the month is known. Page navigation appears automatically once more than 10 published entries exist. Keep placeholder stories as drafts.
