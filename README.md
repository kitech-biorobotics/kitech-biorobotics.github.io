# KITECH Bio-Robotics Lab

[Website](https://kitech-biorobotics.github.io/) · [Team](https://kitech-biorobotics.github.io/people/) · [Publications](https://kitech-biorobotics.github.io/publication/) · [Patents](https://kitech-biorobotics.github.io/patent/) · [News](https://kitech-biorobotics.github.io/post/) · [Media](https://kitech-biorobotics.github.io/media/)

[![Build and deploy](https://github.com/kitech-biorobotics/kitech-biorobotics.github.io/actions/workflows/publish.yaml/badge.svg)](https://github.com/kitech-biorobotics/kitech-biorobotics.github.io/actions/workflows/publish.yaml)

Source for the **KITECH Bio-Robotics Lab** website at the Korea Institute of Industrial Technology. Our research spans biomechatronics, wearable robotics, robotic actuation, and human motion sensing and understanding.

![AirKnee testing in the lab](assets/media/airknee-news-hero.png)

*Edited frame from [SBS 8 News, September 9, 2025](https://news.sbs.co.kr/news/endPage.do?news_id=N1008250207). [Image provenance](_tools/content-audit/hero.md).*

## Updating the website

See the [한국어 편집 안내](CONTRIBUTING.md) for member, publication, news, and media guidance, and the [content conventions](_tools/content-guide.md) for the lab's editorial rules. News covers internal lab milestones; Media collects distinct external coverage since 2022. Patents remains available under the Publications menu.

| What to update | Source |
| --- | --- |
| Homepage introduction and latest news block | [`content/_index.md`](content/_index.md) |
| Member profiles and admission order | [`content/authors/`](content/authors/) |
| Team sections | [`content/people/index.md`](content/people/index.md) |
| Publications and citation exports | [`content/publication/`](content/publication/) and [`publications.bib`](publications.bib) |
| Patent titles, registration numbers, and record links | [`data/patents.json`](data/patents.json) |
| Internal lab news | [`content/post/`](content/post/) |
| External media coverage since 2022 | [`content/media/`](content/media/) |
| Navigation | [`config/_default/menus.yaml`](config/_default/menus.yaml) |
| Site appearance and custom layouts | [`assets/scss/`](assets/scss/) and [`layouts/`](layouts/) |
| Content sources and verification notes | [`_tools/content-audit/`](_tools/content-audit/) |

## Local preview

Install **Hugo Extended 0.135.0** (matching CI), **Go**, and Git. Hugo resolves the theme modules from `go.mod` and `go.sum`.

```sh
git clone https://github.com/kitech-biorobotics/kitech-biorobotics.github.io.git
cd kitech-biorobotics.github.io
hugo server
```

Open the local address printed by Hugo. To check the production build:

```sh
hugo --minify --printPathWarnings
```

Generated output in `public/` and `resources/` is ignored by Git.

## Publishing

Changes are made on a branch and reviewed in a pull request. [GitHub Actions](.github/workflows/publish.yaml) builds pull requests and deploys `main` to GitHub Pages after merge.

The [BibTeX import preview](.github/workflows/import-publications.yml) runs manually and provides converted files as a downloadable artifact. It does not commit or publish them. Review the generated filenames and metadata before updating existing publication bundles, and keep `publications.bib` in sync with their citation files.

## Credits

Built with [Hugo](https://gohugo.io/) and the [Hugo Blox Research Group starter](https://github.com/wowchemy/starter-hugo-research-group). The original [MIT license](LICENSE.md) is preserved. Research photographs and media retain their individual source credits.
