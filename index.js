const events = [
    { title: "Football Tournament", date: "2026-02-06", category: "Sports", description: "Inter-college football match" },
    { title: "AI Workshop", date: "2026-02-08", category: "Workshop", description: "Hands-on AI training" },
    { title: "Guest Lecture on Cybersecurity", date: "2026-02-10", category: "Lecture", description: "Industry expert talk" },
    { title: "Basketball League", date: "2026-02-12", category: "Sports", description: "Annual basketball event" },
    { title: "Web Dev Workshop", date: "2026-02-14", category: "Workshop", description: "HTML, CSS, JS basics" },
    { title: "Cloud Computing Seminar", date: "2026-02-15", category: "Lecture", description: "Cloud trends discussion" }
];

let currentPage = 1;
const eventsPerPage = 5;

const eventContainer = document.getElementById("events");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");

searchInput.addEventListener("input", renderEvents);
categoryFilter.addEventListener("change", renderEvents);
dateFilter.addEventListener("change", renderEvents);

function filterEvents() {
    let filtered = [...events];


    const search = searchInput.value.toLowerCase();
    if (search) {
        filtered = filtered.filter(e =>
            e.title.toLowerCase().includes(search) ||
            e.date.includes(search)
        );
    }
    if (categoryFilter.value !== "All") {
        filtered = filtered.filter(e => e.category === categoryFilter.value);
    }
    const today = new Date().toISOString().split("T")[0];
    if (dateFilter.value === "Today") {
        filtered = filtered.filter(e => e.date === today);
    }
    if (dateFilter.value === "Week") {
        filtered = filtered.filter(e => e.date >= today);
    }

    return filtered;
}

function renderEvents() {
    const filteredEvents = filterEvents();
    const start = (currentPage - 1) * eventsPerPage;
    const paginatedEvents = filteredEvents.slice(start, start + eventsPerPage);

    eventContainer.innerHTML = "";

    paginatedEvents.forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";
        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button>View Details</button>
        `;
        eventContainer.appendChild(card);
    });

    document.getElementById("pageInfo").innerText =
        `Page ${currentPage} of ${Math.ceil(filteredEvents.length / eventsPerPage)}`;
}

function nextPage() {
    currentPage++;
    renderEvents();
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderEvents();
    }
}

renderEvents();
