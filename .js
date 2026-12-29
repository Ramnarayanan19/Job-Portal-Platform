const searchForm = document.querySelector(".search-panel");
const searchInput = document.querySelector("#job-search");
const locationSelect = document.querySelector("#job-location");
const jobList = document.querySelector(".job-list");
const jobs = [...jobList.querySelectorAll(".job-card")];
const resultsMessage = document.createElement("p");

resultsMessage.className = "search-results";
resultsMessage.setAttribute("role", "status");
resultsMessage.setAttribute("aria-live", "polite");
jobList.before(resultsMessage);

function filterJobs() {
  const keyword = searchInput.value.trim().toLowerCase();
  const location = locationSelect.value.trim().toLowerCase();
  let visibleJobs = 0;

  jobs.forEach((job) => {
    const searchableText = [
      job.querySelector("h3").textContent,
      job.querySelector(".job-company").textContent,
      job.querySelector(".job-meta").textContent,
      job.querySelector(".job-type").textContent,
    ].join(" ").toLowerCase();
    const matchesKeyword = !keyword || searchableText.includes(keyword);
    const matchesLocation = !location
      || job.querySelector(".job-meta").textContent.toLowerCase().includes(location)
      || (location === "remote" && job.querySelector(".job-type").textContent.toLowerCase() === "remote");

    job.hidden = !(matchesKeyword && matchesLocation);
    if (!job.hidden) visibleJobs += 1;
  });

  resultsMessage.textContent = visibleJobs === 0
    ? "No jobs found. Try a different search."
    : `Showing ${visibleJobs} ${visibleJobs === 1 ? "job" : "jobs"}.`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterJobs();
  document.querySelector("#jobs").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", filterJobs);
locationSelect.addEventListener("change", filterJobs);

document.querySelectorAll(".popular-searches a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    searchInput.value = link.textContent.trim();
    filterJobs();
    document.querySelector("#jobs").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".save-link").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isSaved));
    button.textContent = isSaved ? "Save job ♡" : "Saved ♥";
  });
});

filterJobs();