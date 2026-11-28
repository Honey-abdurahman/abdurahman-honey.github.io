document.documentElement.classList.add("js");

/* Scroll reveal as items fade in as they enter user view */
document.addEventListener("DOMContentLoaded", () => {
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;

    const revealTargets = $$(".timeline-item, .reference, .project");
    revealTargets.forEach(t => t.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("is-visible");
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    revealTargets.forEach(t => revealObserver.observe(t));

    const timelines = $$(".timeline");
    function updateProgress() {
        const mid = innerHeight * 0.6;
        timelines.forEach(t1 => {
            const r = t1.getBoundingClientRect();
            const pct = Math.min(100, Math.max(0, ((mid - r.top) / r.height) * 100));
            t1.style.setProperty("--progress", pct + "%");
        });
    }


    /* Opening one work entry closes the others */
    const workDetails = $$("#work details");
    workDetails.forEach(d => d.addEventListener("toggle", () => {
        if (d.open && !toggleAll.pressedAll) workDetails.forEach(o => { if (o !== d) o.open = false; });
        syncToggleAll();
    }));


    /* Expand or collapse all work entries */
    const toggleAll = $("#toggle-all");
    toggleAll.pressedAll = false;
    toggleAll.addEventListener("click", () => {
        toggleAll.pressedAll = toggleAll.getAttribute("aria-pressed") !== "true";
        workDetails.forEach(d => (d.open = toggleAll.pressedAll));
        syncToggleAll();
        toggleAll.pressedAll = toggleAll.getAttribute("aria-pressed") === "true";
    });
    function syncToggleAll() {
        const allOpen = workDetails.every(d => d.open);
        toggleAll.setAttribute("aria-pressed", String(allOpen));
        toggleAll.textContent = allOpen ? "Collapse all" : "Expand all"
    }

    /* 5. Project filter chips */
    const chips = $$(".chip");
    const projects = $$(".project");
    const emptyNote = $("#no-projects");
    chips.forEach(chip => chip.addEventListener("click", () => {
        const tag = chip.dataset.filter;
        chips.forEach(c => c.classList.toggle("is-active", c === chip));
        let shown = 0;
        projects.forEach(p => {
            const match = tag === "all" || p.dataset.tags.split(" ").includes(tag);
            p.hidden = !match;
            if (match) shown++;
        });
        emptyNote.hidden = shown > 0;
    }));

    /* 6. Image lightbox */
    const lightbox = $("#lightbox");
    const lbImg = $("img", lightbox);
    const lbCaption = $(".lightbox-caption", lightbox);
    $$(".project-thumb").forEach(btn => btn.addEventListener("click", () => {
        lbImg.src = btn.dataset.full;
        lbImg.alt = btn.dataset.caption;
        lbCaption.textContent = btn.dataset.caption;
        lightbox.showModal();
    }));
    $(".lightbox-close", lightbox).addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });


    /* Copy Email reference */
    const toast = $("#toast");
    let toastTimer;
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add("is-shown");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2000);
    }

    $$(".copy-btn").forEach(btn => btn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.copy);
            showToast("Email copied");
        }
        catch {
            showToast("Could not copy email. Select the email and copy it manually");
        }
    }))

    /* Error Pop up as link cannot be viewed*/
    const errorDialog = document.createElement("dialog");
    errorDialog.className = "lightbox error-dialog";
    errorDialog.setAttribute("aria-labelledby", "error-title");
    errorDialog.innerHTML = `
  <h3 id="error-title">Link unavailable</h3>
  <p class="error-message"></p>
  <button type="button" class="ghost-btn">Close</button>
`;
    document.body.append(errorDialog);

    errorDialog.querySelector("button").addEventListener("click", () => errorDialog.close());
    errorDialog.addEventListener("click", e => { if (e.target === errorDialog) errorDialog.close(); });

    $$(".project-link").forEach(link => link.addEventListener("click", e => {
        e.preventDefault(); // stop the browser from navigating
        const name = link.closest(".project").querySelector("h3").textContent;
        errorDialog.querySelector(".error-message").textContent =
            `Sorry, "${name}" can't be viewed right now. Please check back later.`;
        errorDialog.showModal();
    }));
});