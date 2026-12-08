# What broke
- City aliases were case-sensitive.
- Experience filtering used the wrong number.
- Duplicate detection was case-sensitive and ignored tracking parameters.
# What I changed
- Fixed city normalization and minimum experience detection.
- Improved duplicate detection and posting date handling.
- Built a mobile-first job search page with search and city filters.
# What I threw away
- Case-sensitive city matching and incorrect duplicate comparison logic.
