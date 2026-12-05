# Media selection and migration audit

Updated 2026-12-06 (Asia/Seoul). Scope: the three external-coverage bundles in `content/media/`, moved from `content/post/`. No new reporting or inferred metadata was added.

## Source selection

Read the personal website's [`_data/media.yml`](https://github.com/suncheolkwon/suncheolkwon.github.io/blob/main/_data/media.yml) and [`_data/media_news.yml`](https://github.com/suncheolkwon/suncheolkwon.github.io/blob/main/_data/media_news.yml) from the existing read-only checkout at `/workspace/suncheolkwon.github.io`.

- Cutoff: report date **2022-01-01 or later**, inclusive.
- `media.yml`: six records, three eligible research stories.
- `media_news.yml`: six text-news records, all dated 2018–2020, so none qualifies.
- The 2019 KTV, 2018 MorningWalk, and 2017 YTN DMB videos are outside the requested period and were not copied.
- One card represents one research story. An article and its video are one story; repeat coverage is an additional source link.

| Media source bundle | Report date | Outlet / source title | Video status | Preserved public URL |
| --- | --- | --- | --- | --- |
| `content/media/202509-media-feature/` | 2025-09-09 | SBS 8뉴스 / 더 가볍고 편하게…'초경량' 무릎 보조 로봇 | `QjHcJfI7Cik` | `/post/202509-media-feature/` |
| `content/media/202610-motion-platform-media/` | 2026-10-14 | 동아사이언스TV / 머리부터 발끝까지…전신 동작 기록하는 플랫폼 구축 | `ZixzOVCCQnI` | `/post/202610-motion-platform-media/` |
| `content/media/202302-assist-ytn/` | 2023-02-23 | YTN 사이언스 / 옷 안에 착용하는 고출력·초경량 보행 보조로봇 개발 | Original report link; former video `zob_SdgSQ88` is unavailable | `/post/202302-assist-ytn/` |

## Story identity and source fields

- **AirKNEE / SBS:** [SBS original report](https://news.sbs.co.kr/news/endPage.do?news_id=N1008250207). The YTN video [`ULhnd7TFMag`](https://www.youtube.com/watch?v=ULhnd7TFMag) covers the same research announcement. It remains `related_url` with the original `related_label`, and is not a fourth card. This is the only `featured: true` story, reflecting the user's emphasis on terrestrial SBS coverage. The personal source's Korean description is copied into `media_description`.
- **HHIP / DongA Science:** [Original report](https://www.dongascience.com/ko/news/80326). Its article and video are one full-body motion-data-platform story. AirKNEE's appearance within that report does not make it a duplicate of the 2025 SBS report.
- **ASSIST / YTN Science:** [Original report](https://science.ytn.co.kr/program/view.php?key=202302231700071637&mcd=0082). The article and video describe one walking-assistance-robot story. During the final player check, the historical YouTube ID `zob_SdgSQ88` displayed “This video is unavailable.” The Media card and retained detail page therefore link to the original report without embedding or offering that unavailable video.

The added flat front matter is `media_title`, `outlet`, `youtube_id`, `source_url`, `featured`, optional `related_url`/`related_label`, and optional `media_description`. The English titles, summaries, dates, and factual descriptions are preserved. SBS and DongA keep their YouTube embeds and direct links; YTN 2023 uses its original report link after the unavailable video was removed. No missing description, article date, or video identifier was invented.

## Collection and URL policy

- The three bundles belong to the `media` section/type by their new source location. They do not set `type: post`.
- Each moved bundle declares its existing `/post/<slug>/` address with an explicit `url` field. The repository disables aliases; preserving the canonical URL directly avoids broken existing links without relying on redirects.
- No corresponding bundle remains in `content/post/`. That section now has six internal stories: UR 2025 award, Dongwoo Nam PhD, Seungtae Park master's completion and PhD enrollment, Ji-hoon Kang master's completion, and Group Leader Dr. Bummo Ahn's AirX Robotics establishment.
- The homepage's existing `folders: [post]` filter consequently lists internal milestones only. No homepage content change is required.
- The UR award remains a News milestone even though the same research later received SBS coverage. The award and external report are different events.
- New external-coverage bundles can use `/media/<new-slug>/`; only the migrated articles need their existing `/post/` URLs preserved.

## Content validation

- Compared the moved content against the prior `content/post/` versions. SBS and DongA bodies are unchanged; YTN differs only by removal of the unavailable YouTube shortcode and watch link. All dates, factual descriptions, and English summaries are unchanged.
- Confirmed the source selection is exactly three eligible video stories and zero eligible text-news stories, with only one SBS featured flag.
- Hugo 0.135.0 extended production build with `--minify --printPathWarnings` succeeded without duplicate-path warnings. Hugo's content listing assigns all three moved bundles to `media` while preserving the original canonical URLs.
- Confirmed the old source paths are absent and six internal News bundles remain. All three original detail URLs build; SBS and DongA have one embed each, while YTN provides the original report link; none of those URLs appears in the News listing or homepage Latest News.
- `git diff --check` passed for the changed content and documentation.
- The personal website was used as a source and was not modified.

## Player validation

The Cloud test browser initially rejected the embedding service certificate. A QA-only context using the environment-compatible trust setting reached all three embed documents with HTTP 200. SBS and DongA showed their expected player/title; YTN showed an actual unavailable-video message and was converted to an article card. This checks player availability, not uninterrupted video playback. Production browser security settings were not changed.
