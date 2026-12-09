/* =========================================
   INTERACTIVE SIDEBAR NAVIGATION
   ========================================= */

(function () {
    "use strict";

    const expandedSections = new Map();

    function initializeSidebar() {
        const sidebar = document.querySelector(".sidebar-nav");

        if (!sidebar) return;
           const sidebarPanel = document.querySelector(".sidebar");
    const profileLinks = document.querySelector(".top-nav-actions");

    if (sidebarPanel && profileLinks) {
      const searchBox = sidebarPanel.querySelector(".search");

      if (searchBox) {
        sidebarPanel.insertBefore(profileLinks, searchBox);
      } else {
        sidebarPanel.prepend(profileLinks);
      }

      profileLinks.classList.add("sidebar-profile-links");
    }
        const sections = sidebar.querySelectorAll(".sidebar-section");

        sections.forEach(function (section, index) {

            if (section.dataset.initialized) return;

            const parent = section.closest("li");
            if (!parent) return;

            const submenu = parent.querySelector(":scope > ul");
            if (!submenu) return;

            const title = section.textContent.trim();

            section.dataset.initialized = "true";
            section.classList.add("collapsible-section");

            const chevron = document.createElement("i");
            chevron.className =
                "fa-solid fa-chevron-right section-chevron";

            chevron.setAttribute("aria-hidden", "true");

            section.appendChild(chevron);

            section.setAttribute("role", "button");
            section.setAttribute("tabindex", "0");

            const containsActivePage =
                submenu.querySelector("li.active");

            let isExpanded = containsActivePage
                ? true
                : expandedSections.has(title)
                    ? expandedSections.get(title)
                    : index === 0;

            function updateSection() {
                parent.classList.toggle(
                    "section-expanded", isExpanded
                );

                submenu.hidden = !isExpanded;

                section.setAttribute(
                    "aria-expanded", String(isExpanded)
                );

                expandedSections.set(title, isExpanded);
            }

            function toggleSection(event) {
                event.preventDefault();
                event.stopPropagation();

                isExpanded = !isExpanded;
                updateSection();
            }

            section.addEventListener("click", toggleSection);

            section.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    toggleSection(event);
                }
            });

            updateSection();
        });
    }

    window.$docsify = window.$docsify || {};

    window.$docsify.plugins = (
        window.$docsify.plugins || []
    ).concat(function (hook) {
        hook.doneEach(initializeSidebar);
    });

})();

