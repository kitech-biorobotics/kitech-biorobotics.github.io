---
title: Team
date: 2025-10-24

type: landing

sections:
  - block: people
    id: principal-investigators
    content:
      title: Principal Investigators
      user_groups:
        - Principal Investigators
      sort_by: Params.enrollment_order
      sort_ascending: true
    design:
      css_class: team-section
      show_interests: false
      show_role: true
      show_social: true

  - block: people
    id: researchers-students
    content:
      title: Researchers and students
      user_groups:
        - Researchers
        - Graduate Students
        - Undergraduate Students
        - Visitors
        - Incoming Students
      sort_by: Params.enrollment_order
      sort_ascending: true
    design:
      css_class: team-section
      show_interests: false
      show_role: true
      show_social: true

  - block: people
    id: alumni
    content:
      title: Alumni
      user_groups:
        - Alumni
      sort_by: Params.enrollment_order
      sort_ascending: true
    design:
      css_class: team-section team-section--alumni
      show_avatar: false
      show_interests: false
      show_role: true
      show_social: false
---
