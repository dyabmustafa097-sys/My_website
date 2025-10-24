// ==============================
// events.html
// ==============================
function renderEvents(eventsToRender) {
  const eventsContainer = document.getElementById("allEvents");

  if (eventsContainer) {
    if (eventsToRender.length === 0) {
      eventsContainer.innerHTML = `<p class="text-center">لا توجد فعاليات مطابقة لبحثك.</p>`;
      return;
    }

    let html = "";
    eventsToRender.forEach((event) => {
      html += `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="card h-100">
            <img src="${event.image}" class="card-img-top" alt="${event.title}">
            <div class="card-body d-flex flex-column">
              <span class="badge bg-primary mb-2">${event.category}</span>
              <h5 class="card-title">${event.title}</h5>
              <p class="card-text"><small class="text-muted">${formatDate(
                event.date
              )} - ${event.location}</small></p>
              <p class="card-text flex-grow-1">${event.description}</p>
              <a href="event.html?id=${
                event.id
              }" class="btn btn-primary mt-auto">التفاصيل</a>
            </div>
          </div>
        </div>
      `;
    });

    eventsContainer.innerHTML = html;
  }
}

// ==============================
// التصفية حسب التصنيف
// ==============================
function filterByCategory(category) {
  if (!category || category === "الكل") {
    renderEvents(events);
  } else {
    const filteredEvents = events.filter(
      (event) => event.category === category
    );
    renderEvents(filteredEvents);
  }
}

// ==============================
// البحث في الفعاليات
// ==============================
function searchEvents(query) {
  const filteredEvents = events.filter(
    (event) =>
      event.title.includes(query) ||
      event.description.includes(query) ||
      event.location.includes(query)
  );
  renderEvents(filteredEvents);
}

// ==============================
// ترتيب الفعاليات
// ==============================
function sortEvents(criteria) {
  let sortedEvents = [...events];

  if (criteria === "date") {
    sortedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (criteria === "title") {
    sortedEvents.sort((a, b) => a.title.localeCompare(b.title, "ar"));
  }

  renderEvents(sortedEvents);
}

// ==============================
// تهيئة صفحة الفعاليات
// ==============================
document.addEventListener("DOMContentLoaded", function () {
  const eventsContainer = document.getElementById("allEvents");
  if (eventsContainer) {
    renderEvents(events);

    // عناصر التحكم
    const categorySelect = document.getElementById("categoryFilter");
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortEvents");

    if (categorySelect) {
      categorySelect.addEventListener("change", () => {
        filterByCategory(categorySelect.value);
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchEvents(searchInput.value.trim());
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        sortEvents(sortSelect.value);
      });
    }
  }
});
