const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");

let allJobs = [];

// Normalize city names and handle common city aliases.
function normalizeCity(city) {
    const aliases = {
        bangalore: "Bengaluru",
        gurgaon: "Gurugram",
        delhi: "New Delhi",
        "navi mumbai": "Mumbai"
    };

    const cleaned = String(city || "").trim().toLowerCase();

    if (!cleaned) {
        return "Unknown";
    }

    return aliases[cleaned] ||
        cleaned.replace(/\b\w/g, letter => letter.toUpperCase());
}

// Extract the minimum experience required for a job.
function minYears(experience) {
    const text = String(experience || "").toLowerCase();

    if (
        text.includes("fresher") ||
        text.includes("intern")
    ) {
        return 0;
    }

    const numbers = text.match(/\d+(?:\.\d+)?/g);

    return numbers ? Number(numbers[0]) : null;
}

// Identify jobs suitable for freshers.
function isFresher(job) {
    const years = minYears(job?.experience);

    return years !== null && years <= 1;
}

// Remove duplicate jobs.
function getUniqueJobs(jobs) {
    const seen = new Set();

    return jobs.filter(job => {
        const key = [
            job.company,
            job.title,
            normalizeCity(job.city)
        ]
            .map(value =>
                String(value || "").trim().toLowerCase()
            )
            .join("|");

        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
}

// Populate the city dropdown automatically.
function populateCities(jobs) {
    const cities = [
        ...new Set(
            jobs.map(job => normalizeCity(job.city))
        )
    ].sort((a, b) => a.localeCompare(b));

    // Keep one default All cities option.
    cityFilter.replaceChildren(
        new Option("All cities", "")
    );

    cities.forEach(city => {
        const option = document.createElement("option");

        option.value = city.toLowerCase();
        option.textContent = city;

        cityFilter.appendChild(option);
    });
}

// Display job cards on the webpage.
function renderJobs(jobs) {
    jobsContainer.replaceChildren();

    resultCount.textContent =
        `${jobs.length} ${jobs.length === 1 ? "job" : "jobs"} found`;

    emptyMessage.hidden = jobs.length !== 0;

    jobs.forEach(job => {
        const card = document.createElement("article");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title || "Untitled role";

        const company = document.createElement("p");
        company.className = "company";
        company.textContent =
            job.company || "Company not specified";

        const tags = document.createElement("div");
        tags.className = "job-tags";

        const cityTag = document.createElement("span");
        cityTag.className = "job-tag";
        cityTag.textContent = normalizeCity(job.city);

        const experienceTag = document.createElement("span");
        experienceTag.className = "job-tag experience";
        experienceTag.textContent =
            job.experience || "Fresher";

        tags.append(cityTag, experienceTag);

        const date = document.createElement("p");
        date.className = "job-date";

        date.textContent = job.posted_on
            ? `Posted: ${job.posted_on}`
            : "";

        card.append(title, company, tags, date);

        // Display the application link when available.
        const url = job.apply_url || job.url;

        if (url) {
            try {
                const parsedUrl = new URL(url);

                if (
                    parsedUrl.protocol === "https:" ||
                    parsedUrl.protocol === "http:"
                ) {
                    const link = document.createElement("a");

                    link.className = "apply-link";
                    link.href = parsedUrl.href;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = "View opportunity ↗";

                    card.appendChild(link);
                }
            } catch {
                
            }
        }

        jobsContainer.appendChild(card);
    });
}

// Search jobs and filter by city.
function filterJobs() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCity = cityFilter.value;

    const filteredJobs = allJobs.filter(job => {
        const searchableText = [
            job.title,
            job.company,
            job.description,
            job.role
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        const matchesSearch =
            searchableText.includes(query);

        const matchesCity =
            !selectedCity ||
            normalizeCity(job.city).toLowerCase() === selectedCity;

        return matchesSearch && matchesCity;
    });

    renderJobs(filteredJobs);
}

// Load job data from the supplied JSON file.
async function loadJobs() {
    try {
        errorMessage.hidden = true;

        const response = await fetch("./data/jobs.json");

        if (!response.ok) {
            throw new Error("Unable to load job data");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid job data format");
        }

        // Keep fresher-friendly jobs, remove duplicates
        // and sort by posting date (newest first).
        allJobs = getUniqueJobs(data.filter(isFresher))
            .sort((a, b) => {
                return (
                    (Date.parse(b.posted_on || "") || 0) -
                    (Date.parse(a.posted_on || "") || 0)
                );
            });

        populateCities(allJobs);

        filterJobs();

    } catch (error) {
        console.error("Job loading error:", error);

        jobsContainer.replaceChildren();
        resultCount.textContent = "Jobs unavailable";
        emptyMessage.hidden = true;
        errorMessage.hidden = false;
    }
}

// Listen for search and city filter changes.
searchInput.addEventListener("input", filterJobs);

cityFilter.addEventListener("change", filterJobs);

// Start loading the jobs.
loadJobs();
