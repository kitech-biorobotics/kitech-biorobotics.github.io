# Wonseok Shin biography verification

Updated 2026-12-06 (Asia/Seoul). Sources for `content/authors/wonseok-shin/_index.md`.

## Verified sources and changes

- [Personal website](https://sites.google.com/view/wonseok-shin/): identifies him as a KITECH **Senior Researcher** and names actuator design/control, manufacturing, and mechatronics as research interests. The user's current-rank clarification is authoritative. The latest instruction keeps front-matter `role: Principal Investigator` for the Team/profile label; the biography and employment history distinguish the company rank. No `lab_role` field was added.
- [KSME 2026 official invited-speaker profile, PDF page 17](https://ksme.or.kr/UploadData/Editor/Conference/202604/CC830C76AA3E4AEC81DA4BBFB356A864.pdf#page=17): directly downloaded and checked. Senior Researcher **Oct. 2024–present**; KITECH Postdoctoral Researcher **Feb. 2023–Sep. 2024**. Hanyang mechanical-engineering BS **Feb. 2016**, KAIST MS **Feb. 2018**, KAIST PhD **Feb. 2023**. Also verifies the 2026 invited talk, institutional email, and May 2018 KSPE Spring Conference 최우수상. The latter is not labeled a paper/design award, so that subtype is not inferred.
- [KITECH author biography](https://journal.kitech.re.kr/archive/?pmode=archivedetail&seq=174): confirms the institutional email `wsshin@kitech.re.kr`, current rank, degree periods, and research in backdrivable gear reducers, variable-stiffness actuation, robot platforms, and electric motors. Biography prose is paraphrased.
- [KAIST Biorobotics Lab alumni record](https://biorobotics.kaist.ac.kr/members/alumni/): confirms the three degrees and both thesis titles. Its link points to the supplied personal website, distinguishing this researcher from same-name MIT/Stanford electrical-engineering and Seoul National University computer-science researchers.
- [KITECH AirKNEE award report](https://www.kitech.re.kr/pages/61?id=14242&menuMode=READ) and the existing verified lab award/publication records establish the precise **Best Application Paper Award** name and coauthorship. The KSME profile abbreviates it as UR “Best Paper”; the profile uses the verified specific category.

## Limits and cleanup

The personal website's [linked CV](https://docs.google.com/document/d/1BAEynTH1QvCuzJXE339j8ID_pUoOwjvA/edit) could not be read: the search opener failed, direct requests returned HTTP 401, and the connected Drive fetch returned 404. Its contents were not inferred. Official sources supplied the employment and graduation months; no precise days, visiting appointments, advisers, or further previous employers were added.

Removed the unsupported Principal Researcher claim, duplicate generic research-area prose, and placeholder Selected Publications/“available below” text. Kept the requested introduction, Research Interests, Professional Experience, Education, Honors and Awards, Professional Activities, and Contact structure. Omitted Visiting Research because no verified appointment was found. Publication lists are managed separately by the shared author template task.

Validation: Hugo 0.135.0 extended production build and `git diff --check` passed. The generated profile was checked for the correct company rank, PI label, employment/degree dates, contact link, and removal of the unsupported rank and publication placeholder.
