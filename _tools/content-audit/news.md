# Lab news audit

Updated 2026-12-05. Scope: `content/post/**`. No repository commits were created by this content task.

## Dates and publication

- All published posts have explicit `date`, `publishDate`, and `event_date` values. None is later than 2026-12-05, so a normal Hugo build should include them without `--buildFuture`.
- For events supplied only as a month, the first day is an internal sorting/publication value, **not an asserted event day**. These posts use `event_date_label`, `show_date: false`, a month in the summary, and a month-only line in the body. They must not display the internal first-day value as the actual event date.
- Month-only events: Dong-woo Nam PhD (February 2024), UR award (July 2025), Seungtae Park master's completion (August 2025), his PhD enrollment (September 2025), Ji-hoon Kang master's completion (February 2026), AirX Robotics establishment (December 2026).
- The former Ji-hoon Kang placeholder used February 15; that unsupported day has been removed from visible content.
- The former `202603-student-joined` entry was a sample draft, not a verified event. It was removed during repository cleanup; news examples now live in `CONTRIBUTING.md` instead of the content tree.

## User-provided milestones

The degree completions/enrollment and AirX Robotics establishment are based on the user's explicit updates, not inferred from public profiles. No degree university, thesis title, future employer, company product, investment, official company URL, or exact event day has been invented.

- February 2024: Dong-woo Nam completed his PhD.
- August 2025: Seungtae Park completed his master's degree.
- September 2025: Seungtae Park began his PhD.
- February 2026: Ji-hoon Kang completed his master's degree.
- December 2026: PI Bummo Ahn established AirX Robotics as a research institute company (연구소기업). The user will provide the link later, so the post contains no placeholder or guessed URL.

## UR 2025 award

Replaced the generic award entry with the AirKNEE paper and authors from the existing publication record. The paper DOI is `10.1109/UR65550.2025.11078079`.

- [KITECH announcement, September 9, 2025](https://www.kitech.re.kr/pages/61?id=14242&menuMode=READ) explicitly confirms that AirKNEE won the top application award at Ubiquitous Robots 2025 in July.
- [Official UR 2025 site](https://2025.ubiquitousrobots.org/) calls the category **Best Application Paper Award** and lists AirKNEE as a finalist. The official site establishes the category name; the KITECH report establishes the win. Do not describe finalist status alone as evidence of winning.
- [Suncheol Kwon's publications](https://suncheolkwon.github.io/publications/) also labels the paper Best Application Paper Award. The existing lab publication bibliography used `Best Application Award Winner`.
- Used **Best Application Paper Award at UR 2025**, rather than claiming the separate Best Conference Paper Award.
- Conference location is College Station, Texas, USA. No award ceremony day is asserted.

## Media coverage after 2022

Reviewed `/workspace/suncheolkwon.github.io/_data/media.yml` and `media_news.yml`. Exactly three distinct stories meet the requested 2022-and-later cutoff. The text-news file contains only 2018–2020 stories, so it contributes no additional eligible items.

| Lab post | Verified report date | Source / duplicate treatment |
| --- | --- | --- |
| `202302-assist-ytn` | 2023-02-23 | [YTN Science](https://science.ytn.co.kr/program/view.php?key=202302231700071637&mcd=0082), official embedded video `zob_SdgSQ88`; one story for the article and video |
| `202509-media-feature` | 2025-09-09 | [SBS 8 News](https://news.sbs.co.kr/news/endPage.do?news_id=N1008250207), video `QjHcJfI7Cik`; YTN `ULhnd7TFMag` covers the same AirKNEE announcement and appears only as an additional link |
| `202610-motion-platform-media` | 2026-10-14 | [DongA Science](https://www.dongascience.com/ko/news/80326), video `ZixzOVCCQnI`; article/video are one HHIP story |

The prior generic September 2025 media entry has been replaced in place, not retained alongside the specific SBS story. Its unsupported September 5 date has been corrected to the SBS publication date, September 9.

The July 2025 award and September 2025 AirKNEE media coverage are different events, so they have separate posts. The September article mentions the earlier award; that does not create a second award post. The October 2026 HHIP platform coverage is a distinct research story even though it includes AirKNEE evaluation.

Videos use Hugo's native YouTube shortcode with the verified video IDs and include direct watch links. No autoplay was added. Source titles and brief factual descriptions are used; news articles are not reproduced.

## Validation completed

- Hugo 0.135.0 extended production build succeeded without `--buildFuture` (194 pages in the shared working tree at the time of this check). Output: `/workspace/lab-news-check`.
- All nine published post URLs render; the sample draft is excluded.
- Generated single-post HTML contains no `article-date` or `article-reading-time` element. Visible text contains no inferred first-of-month event day and no `qwer` sample name. The theme's `page_metadata.html` explicitly respects per-page `show_date: false`; no layout override was needed.
- `/post/` contains all nine stories in descending `Params.event_date` order, beginning with AirX Robotics and HHIP.
- Exactly three media post pages contain one YouTube embed each, matching the verified IDs. The AirKNEE YTN coverage is an additional link.
- The News collection now uses the supported `compact` view rather than the unavailable `simple` partial. Month labels are included in summaries, so the date remains clear while generated metadata is hidden.
- `git diff --check -- content/post _tools/content-audit/news.md` passed.

An initial concurrent build ran while the UI agent was adding the `team` stylesheet and failed on that missing import. After the stylesheet was available, the production build and the checks above passed without changing unrelated files.
