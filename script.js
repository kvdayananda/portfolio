"use strict";

// Progressive enhancement: all project descriptions and links are accessible
// without JavaScript; filters only appear when they can actually operate.
const filters = document.getElementById("project-filters");
const projects = Array.from(document.querySelectorAll("#project-grid .project-card"));
const status = document.getElementById("filter-status");

if (filters && projects.length && status) {
  const buttons = Array.from(filters.querySelectorAll("button[data-filter]"));
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button || !filters.contains(button)) return;
    const category = button.dataset.filter;
    let count = 0;
    for (const project of projects) {
      const visible = category === "all" || project.dataset.categories.split(" ").includes(category);
      project.hidden = !visible;
      if (visible) count += 1;
    }
    for (const control of buttons) {
      control.setAttribute("aria-pressed", String(control === button));
    }
    status.textContent = `Showing ${count} of ${projects.length} projects.`;
  });
}
