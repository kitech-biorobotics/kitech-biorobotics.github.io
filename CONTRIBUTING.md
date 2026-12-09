# 웹사이트 유지보수 안내

이 문서는 KITECH Bio-Robotics Lab 웹사이트의 콘텐츠를 추가·수정할 때 참고하는 작업 안내입니다. 설치와 저장소 개요는 [README](README.md), 이름·정렬·날짜·논문 선정에 관한 공통 규칙은 [콘텐츠 규칙](_tools/content-guide.md)을 먼저 확인하세요. 확인되지 않은 학력, 입학연도, 소속, DOI, 사진 정보는 추정해서 채우지 않습니다.

## 수정할 파일 찾기

| 변경할 내용 | 수정 위치 |
| --- | --- |
| 첫 화면 소개·대표 이미지·출처 표시 | [`content/_index.md`](content/_index.md), `assets/media/` |
| 상단 메뉴와 Team·Publications 하위 메뉴 | [`config/_default/menus.yaml`](config/_default/menus.yaml) |
| Team 영역·그룹 구성 | [`content/people/index.md`](content/people/index.md) |
| 멤버 이름·역할·이력·사진·소셜 링크 | `content/authors/<이름-slug>/_index.md`, 같은 폴더의 `avatar.*` |
| Biography 공통 화면 | `layouts/authors/list.html`, `assets/scss/profiles.scss` |
| 논문 서지정보 | `content/publication/<논문-slug>/index.md`, `cite.bib`, [`publications.bib`](publications.bib) |
| 특허 등록정보·명칭·상세 링크 | [`data/patents.json`](data/patents.json), [`content/patent/_index.md`](content/patent/_index.md) |
| 논문 목록 구성·버튼 | [`content/publication/_index.md`](content/publication/_index.md), `layouts/partials/views/publication-citation.html`, `layouts/partials/publications/links.html` |
| 연구실 내부 뉴스(수상·졸업·진학·창업) | `content/post/<기사-slug>/index.md` |
| 뉴스 목록·페이지 이동 | [`layouts/post/list.html`](layouts/post/list.html) |
| 외부 언론·방송 보도 | `content/media/<보도-slug>/index.md` |
| Media 목록 | [`content/media/_index.md`](content/media/_index.md), `layouts/media/list.html` |
| 디자인·동작 | `assets/scss/`의 기능별 파일, `assets/js/navigation.js`, 관련 `layouts/` 파일 |
| 변경 근거와 검증 기록 | [`_tools/content-audit/`](_tools/content-audit/) |

## 멤버 추가·이동

새 멤버는 영문 전체 이름을 사용한 폴더 하나에 작성합니다. 예를 들어 `content/authors/firstname-lastname/_index.md`를 만들고 다음 틀의 이름과 역할을 실제 정보로 교체합니다. 예시 상태로 공개되지 않도록 초안으로 시작합니다.

```yaml
---
title: Firstname Lastname
slug: firstname-lastname
first_name: Firstname
last_name: Lastname
role: Graduate Student<br>(Master program)
user_groups:
  - Graduate Students
draft: true
---

확인된 소속과 연구 소개를 작성합니다.
```

- 현재 그룹은 `Principal Investigators`, `Researchers`, `Graduate Students`, `Incoming Students`, `Alumni`입니다. 박사후연구원은 `Researchers`, 합류 예정자는 `Incoming Students`, 졸업생은 `Alumni`에 넣습니다. 예정자의 날짜를 재학·졸업 날짜로 표시하지 않습니다. 검토 후 `draft: true`를 제거하면 일반 빌드에 포함됩니다.
- 기존 인물의 그룹이 바뀌면 **기존 프로필 파일을 수정**합니다. 다른 폴더에 같은 사람을 다시 만들지 않습니다. 일부 기존 약칭 폴더도 있으므로 `title`, `slug`, 논문의 `authors`를 함께 검색하세요.
- 공개 주소는 `/author/<slug>/`입니다. 폴더명이나 `slug` 변경은 기존 링크와 논문 저자 연결에 영향을 줍니다. 현재 `disableAliases: true`이므로 `aliases` 필드만 추가해 이전 주소가 유지된다고 가정하지 않습니다.
- `enrollment_order`는 확인된 입학·합류 **순서**입니다. 현재 학생은 Seungtae Park `1`, Siwoo Kim `2`, Sungeun Kim `3`, Yoonhyuk Jang `3`, Yurong Xu `4`입니다. 같은 값은 같은 기수이며 이름순으로 표시됩니다. 다음 멤버의 순서가 확인된 경우에만 필드를 추가합니다.
- 순서가 없는 멤버는 확인된 순서 뒤에서 안정적인 이름순으로 표시됩니다. Alumni의 미확인 입학연도나 순서를 졸업일·논문 연도로 추정하지 않습니다.
- 확인된 본인 사진만 `avatar.*`로 추가합니다. 사진이 없으면 이니셜 원형이 자동 표시됩니다. 다른 사람의 사진이나 템플릿 사진을 복사하지 않습니다.

Alumni는 사진과 이니셜 없는 텍스트 목록입니다. 상세 biography에서도 졸업생 사진을 표시하지 않습니다. Biography는 권순철 프로필의 제목 순서와 표현 형식을 따르되, 확인된 내용이 없는 절은 만들지 않습니다. 논문은 Publications에서 관리하며 프로필 아래에 자동 논문 목록을 붙이지 않습니다.

PI 표기는 **Principal Investigators**, Bummo Ahn의 역할에는 **Group Leader**를 유지합니다. 상세 규칙은 [콘텐츠 규칙](_tools/content-guide.md)을 따릅니다.

## 뉴스 추가

News에는 수상·졸업·진학·창업 등 **연구실 내부 소식**을 등록합니다. 외부 언론·방송 보도는 아래 Media 절을 따릅니다. 관련 기존 기사 한 개를 참고해 `content/post/YYYYMM-짧은-주제/index.md`를 만듭니다. 아래는 **형식 예시**이며 날짜·제목·본문은 확인한 사실로 교체합니다.

```yaml
---
title: "News title"
event_date: "2026-12-01"
event_date_label: "December 2026"
event_date_precision: month
date: "2026-12-01"
publishDate: "2026-12-01"
show_date: false
reading_time: false
summary: "December 2026 — Brief verified summary."
tags:
  - Lab
draft: true
---

**December 2026**

확인된 사실과 관련 인물을 소개하고 원문 출처 링크를 추가합니다.
```

- `event_date`가 최신순 정렬 기준입니다. 월만 아는 경우 위처럼 내부 값은 그달 1일, `event_date_precision`은 `month`, 표시 문구와 본문은 월까지만 작성합니다. 1일에 일어난 사건이라고 표현하지 않습니다.
- 정확한 날짜를 확인했다면 `event_date_precision: day`와 일 단위 `event_date_label`을 사용합니다. `date`와 `publishDate`도 의도한 게시일인지 확인하세요. 미래 게시일이나 `draft: true`인 글은 일반 빌드에 나오지 않습니다.
- 뉴스에서 PI 이름 앞에는 `Dr.`를 붙이고, Dr. Bummo Ahn은 Group Leader임을 명시합니다.
- 뉴스 목록은 기존 **제목·요약 중심의 compact 목록** 스타일을 유지하고 **페이지당 10개**를 표시합니다. 공개 기사가 10개를 넘을 때만 **Previous / 페이지 번호 / Next** 버튼이 자동 생성됩니다. 새 페이지를 수동으로 만들 필요가 없습니다. 첫 화면에는 최신 3개가 표시됩니다.

검증한 수상·졸업·진학 정보의 근거는 [뉴스 검증 기록](_tools/content-audit/news.md)을 참고하세요.

## Media 보도 추가

Media는 **2022년 1월 1일 이후**에 나온 외부 보도와 소유자가 직접 추가 요청한 연구 영상을 소개합니다. 현재 개인 홈페이지에서 선정한 보도 3건과 KITECH 공식 채널 영상 1건을 `content/media/`에 보관합니다.

- 하나의 연구 보도 주제는 카드 하나로 유지합니다. 같은 내용의 방송·YouTube·텍스트 기사는 별도 카드로 복제하지 말고 대표 원문에 연결합니다. SBS AirKNEE 보도의 YTN 영상은 `related_url` 링크입니다.
- 영문 `title`, `summary`, 본문과 기존 날짜 필드는 유지합니다. 원문의 한국어 제목은 `media_title`, 언론사는 `outlet`, 검증한 영상 ID는 `youtube_id`, 원문 링크는 `source_url`에 작성합니다. 관련 보도가 있으면 `related_url`과 `related_label`을 함께 넣습니다. 원자료에 짧은 설명이 있는 경우에만 `media_description`을 추가합니다.
- `featured: true`는 현재 SBS 지상파 보도에만 지정합니다. 다른 보도는 `false`로 두며 중요도를 추정해서 바꾸지 않습니다.
- 확인되지 않은 영상 업로드 날짜는 `event_date`에 채우지 않습니다. 이 필드가 없으면 카드에서 날짜를 생략합니다. 목록은 `date` 최신순이며 SBS를 먼저 표시합니다. 새 영상의 `date`·`publishDate`는 홈페이지 등록일로 사용할 수 있으나 업로드 날짜로 표현하지 않습니다.
- 사용 가능한 영상은 `youtube_id`와 상세 본문의 `{{< youtube VIDEO_ID >}}`로 표시합니다. 영상이 재생 불가이면 해당 ID·shortcode·시청 링크를 제거하고 원문 기사 카드로 제공합니다. 현재 YTN 2023 보도가 이에 해당합니다. 임베드에 자동 재생을 설정하지 않고 기사 전문을 복사하지 않습니다.
- 이전 News에서 이동한 3건은 `url: "/post/<기존-slug>/"`를 명시해 공개 주소를 유지합니다. `disableAliases: true`이므로 `aliases`에 의존하거나 URL 필드를 지우지 않습니다. 새 보도는 `content/media/<새-slug>/index.md`에 만들고 기본 `/media/<새-slug>/` 주소를 사용합니다.
- `content/post/`에는 동일한 보도 사본을 남기지 않습니다. 홈 Latest News는 `post` 폴더만 조회하므로 내부 뉴스만 표시됩니다. Media 목록에 묶이도록 이동한 보도에 `type: post`를 지정하지 않습니다.

선정 범위·중복 처리·이전 URL 대응은 [Media 검증 기록](_tools/content-audit/media.md)을 참고하세요. 원자료의 텍스트 뉴스 6건은 모두 2018–2020년 보도여서 이번 선정에 포함되지 않습니다.

## 논문 수정과 BibTeX 가져오기

논문 한 편은 페이지 번들 한 개로 유지합니다. 제목·저자 순서·연도·DOI를 바꿀 때는 해당 `index.md`, `cite.bib`, 루트 `publications.bib`의 같은 레코드를 함께 확인합니다. 기존 폴더명과 citation key는 불필요하게 바꾸지 않습니다.

- 현재 선정 목록은 저널 **28편**, 학회 **15편**입니다. 이 숫자는 현재 상태이며 새 논문을 검증해 추가할 수 있습니다.
- `publication_types`는 저널 `article-journal`, 학회 `paper-conference`입니다. 번호는 그룹별 최신순으로 자동 표시되므로 직접 입력하지 않습니다.
- `doi`에는 확인한 DOI 식별자를 넣습니다. 화면에는 DOI 버튼 하나가 표시됩니다. DOI가 없는 레코드는 `url_source`의 공식 Program/Abstract/Proceedings 링크를 유지하며 DOI를 만들지 않습니다. 출처 종류를 지정할 때는 `source_label`을 사용합니다.
- [논문 제외 목록](_tools/content-audit/researcher-publications.md#subsequent-affiliation-exclusions)에 기재된 논문을 개인 연구자의 전체 논문 목록이나 BibTeX에서 다시 넣지 않습니다. 선정 근거와 보류 항목도 같은 기록에 있습니다.
- 논문 제목에 수상 문구를 섞지 않고 기존 수상 메모·표시를 보존합니다. 출처에 없는 권·호·페이지·발행일은 채우지 않습니다.

[`BibTeX import preview`](.github/workflows/import-publications.yml)는 **Actions에서 수동 실행**하는 작업입니다. 임시 폴더에서 변환한 결과를 다운로드 가능한 artifact로 제공하며, 저장소를 수정하거나 커밋·푸시·배포하지 않습니다.

가져오기가 필요하면 Actions의 실행 결과에서 미리보기 파일을 내려받아 기존 논문과 대조합니다. 변환기가 citation key를 폴더명으로 바꾸는 방식이 기존 경로와 다를 수 있으므로 결과 폴더를 그대로 복사하지 않습니다. DOI와 제목으로 기존 논문을 먼저 찾고, 날짜·저자·수상 메모·공식 링크를 검토한 뒤 작업 브랜치에서 필요한 항목만 반영합니다. 제외 목록의 논문이 복구되지 않았는지도 확인한 다음 PR을 만듭니다. 이전 가져오기 방식과 주의점은 [초기 논문 검증 기록](_tools/content-audit/publications.md#import-workflow-note)에 남겨 두었습니다.

## 이미지와 출처

대표 이미지는 `content/_index.md`의 `image` 설정에서 `filename`, `alt`, `caption`, `source_label`, `source_url`을 함께 관리합니다. 파일만 교체하고 이전 설명이나 출처를 남기지 않도록 확인하세요. 현재 대표 이미지는 SBS 보도 장면을 편집한 이미지라는 표시와 원문 링크를 유지합니다. [이미지 출처 기록](_tools/content-audit/hero.md)도 함께 갱신합니다.

## 확인 후 배포

빌드 기준은 [배포 workflow](.github/workflows/publish.yaml)의 **Hugo Extended 0.135.0**입니다. Hugo Modules를 사용하므로 Go도 필요합니다. [`go.mod`](go.mod)는 `go 1.15`를 선언하지만 현재 CI는 Go 실행 버전을 별도로 고정하지 않습니다. 모듈을 변경할 때는 `go.mod`와 `go.sum`의 변경을 함께 검토합니다.

저장소 루트에서 다음을 실행합니다.

```sh
hugo version
go version
hugo --minify --printPathWarnings
hugo server
```

초안을 확인할 때만 `hugo server --buildDrafts`를 사용합니다. 배포 확인은 초안을 포함하지 않는 일반 빌드로 합니다.

PR을 보내기 전에 빌드 오류·중복 출력 경로 경고와 `git diff --check`를 확인하고, 바뀐 페이지를 데스크톱과 좁은 화면에서 확인합니다. 멤버 변경은 Team 순서와 `/author/` 링크, 논문 변경은 그룹·중복·버튼, 뉴스 변경은 날짜 표시와 페이지 이동을 확인하세요. Media 변경은 원문·영상·추가 보도 링크와 이전 `/post/` 주소, 홈 Latest News에서의 제외 여부도 확인합니다. 메뉴는 키보드와 모바일에서도 열리고 해당 영역으로 이동해야 합니다.

`public/`과 `resources/` 같은 생성 결과는 커밋하지 않습니다. `main` 대상 PR은 빌드 검사를 실행하고, `main`에 반영되면 GitHub Pages 배포가 실행됩니다. Actions의 배포 완료 후 실제 공개 페이지에서도 변경을 확인합니다.
