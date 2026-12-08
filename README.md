# Beep Fresher Job Feed

A mobile-first job search application that helps freshers discover relevant job opportunities through a searchable job feed and city-based filters.

## Live Demo

**Live Website:** https://shobha0703.github.io/beep-fresher-job-feed/

**GitHub Repository:** https://github.com/Shobha0703/beep-fresher-job-feed

## Project Overview

The application displays fresher-friendly job opportunities and allows users to search for roles and filter jobs by city.

## Features

- Mobile-first, responsive user interface.
- Search jobs by job title and company name.
- Filter job opportunities by city.
- Display fresher-friendly opportunities.
- Remove duplicate job listings.
- Normalize city names and handle common city aliases.
- Sort job listings by posting date (newest first).
- Display job details, company names, experience requirements, and application links.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Python
- Pytest
- Git and GitHub
- GitHub Pages

## Project Structure

```text
beep-fresher-job-feed/
│
├── data/
│   └── jobs.json
│
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
│
├── tests/
│   └── test_feed.py
│
├── app.js
├── index.html
├── style.css
├── ISSUE.md
├── NOTES.md
└── README.md
```

## Python Test Results

The Python repository fixes were verified using:

```bash
py -m pytest -q
```

**Result:** 3 tests passed.

## Running the Frontend Locally

1. Clone the repository:

```bash
git clone https://github.com/Shobha0703/beep-fresher-job-feed.git
```

2. Open the project folder:

```bash
cd beep-fresher-job-feed
```

3. Start the project using VS Code Live Server or another local HTTP server.

4. Open the local URL in your browser.

## Deployment

The frontend is deployed using GitHub Pages.

**Live URL:** https://shobha0703.github.io/beep-fresher-job-feed/

---
