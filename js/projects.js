document.addEventListener("DOMContentLoaded", () => {
    /* 1. Project data */
    // Add or edit projects here; the page builds itself from this array.
    const projects = [
        {
            id: "aquawood",
            title: "Aquawood Uganda",
            description: "Built a cross platform application using Flutter, Firebase and the Google Maps API that helps local authorities monitor vegetation conservation efforts in Uganda.",
            tags: ["mobile", "cloud"],
            year: 2025,
            image: "images/project1.png",
            alt: "Aquawood Uganda screenshot"
        },
        {
            id: "todo-list",
            title: "Todo List Application",
            description: "Built a website using HTML, JavaScript and CSS, with a Python and Django backend. One of the first projects I worked on while starting my software engineering journey.",
            tags: ["web"],
            year: 2023,
            image: "images/project4.jpg",
            alt: "Todo List Application screenshot"
        },
        {
            id: "stencil-art",
            title: "Stencil Art",
            description: "Created a stencil painting on cloth during high school by cutting stencils and painting through them. The piece features a banana flower bud with its bracts and florets.",
            tags: ["art"],
            year: 2019,
            image: "images/project2.png",
            alt: "Stencil art piece"
        },
        {
            id: "mosaic-art",
            title: "Mosaic Art",
            description: "Made a mosaic during high school from my own sketches, building a pattern on paper. Created alongside my stencil art.",
            tags: ["art"],
            year: 2019,
            image: "images/project3.jpg",
            alt: "Mosaic art piece"
        },
        {
            id: "canva-website",
            title: "Canva Website",
            description: "Built a website in Canva without any template to showcase my design skills. It built my foundation for tools like Figma and for UI design in web development.",
            tags: ["web", "art"],
            year: 2022,
            image: "images/project6.png",
            alt: "Canva website screenshot"
        },
        {
            id: "moveall",
            title: "MoveAll",
            description: "Built a cross platform app with my team using Flutter, Python, FastAPI and PostgreSQL that lets people moving house find labourers and truckers.",
            tags: ["mobile", "cloud"],
            year: 2025,
            image: "images/moving-image.png",
            alt: "MoveAll screenshot"
        }
    ];

    /*  Element references */
    const projectList = document.getElementById("projectList");
    const emptyNote = document.getElementById("no-projects");
    const searchField = document.getElementById("search-field");
    const chips = document.querySelectorAll(".chip");
    const dialog = document.getElementById("projectDialog");

    let activeTag = "all";

    /*  Dialog  */
    function openDialog(project) {
        document.getElementById("projectTitle").textContent = project.title;
        document.getElementById("projectYear").textContent = "Year: " + project.year;
        document.getElementById("projectDescription").textContent = project.description;
        document.getElementById("projectTech").textContent = "Tags: " + project.tags.join(", ");
        dialog.showModal();
    }

    document.getElementById("closeDialog").addEventListener("click", () => dialog.close());

    // Clicking the dark backdrop also closes the dialog
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });

    /* Build one card  */
    function createCard(project) {
        const li = document.createElement("li");
        li.className = "project";
        li.id = project.id;
        li.dataset.tags = project.tags.join(" ");

        const section = document.createElement("section");
        section.className = "project-dialog";

        // Thumbnail button (opens the dialog)
        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "project-thumb";
        thumb.setAttribute("aria-label", "View details for " + project.title);
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.alt;
        img.loading = "lazy";
        thumb.appendChild(img);
        thumb.addEventListener("click", () => openDialog(project));

        // Text content
        const div = document.createElement("div");
        const h3 = document.createElement("h3");
        h3.textContent = project.title;
        const p = document.createElement("p");
        p.textContent = project.description;
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = "projects.html#" + project.id;
        link.textContent = "View project";
        link.addEventListener("click", (event) => {
            event.preventDefault();
            openDialog(project);
        });

        div.append(h3, p, link);
        section.append(thumb, div);
        li.appendChild(section);
        return li;
    }

    /*  Filtering (tag chip + search text) */
    function applyFilters() {
        const query = searchField.value.trim().toLowerCase();
        let shown = 0;

        projectList.querySelectorAll(".project").forEach((card) => {
            const project = projects.find((proj) => proj.id === card.id);
            const matchesTag = activeTag === "all" || project.tags.includes(activeTag);
            const matchesText = !query ||
                project.title.toLowerCase().includes(query) ||
                project.description.toLowerCase().includes(query);

            card.hidden = !(matchesTag && matchesText);
            if (!card.hidden) shown++;
        });

        emptyNote.hidden = shown > 0;
    }

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            activeTag = chip.dataset.filter;
            chips.forEach((c) => c.classList.toggle("is-active", c === chip));
            applyFilters();
        });
    });

    searchField.addEventListener("input", applyFilters);

    /*  Populate the page */
    projects.forEach((project) => projectList.appendChild(createCard(project)));
    applyFilters();
});