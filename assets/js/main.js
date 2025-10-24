const events = [
  {
    id: 1,
    title: "مهرجان الموسيقى السنوي",
    date: "2025-09-15",
    location: "الحديقة العامة",
    category: "موسيقى",
    image: "assets/img/event1.jpg",
    description: "مهرجان موسيقي يضم فرق محلية وعالمية في أجواء احتفالية رائعة.",
  },
  {
    id: 2,
    title: "معرض الفنون التشكيلية",
    date: "2025-09-18",
    location: "مركز الفنون",
    category: "ثقافة",
    image: "assets/img/event2.jpg",
    description:
      "معرض يضم أعمال فنانين محليين في مجالات الرسم والنحت والتصوير.",
  },
  {
    id: 3,
    title: "ماراثون المدينة الخيري",
    date: "2025-09-22",
    location: "شوارع المدينة الرئيسية",
    category: "رياضة",
    image: "assets/img/event3.jpg",
    description: "ماراثون خيري لمسافة 10 كم لدعم جمعيات خيرية محلية.",
  },
  {
    id: 4,
    title: "ندوة التكنولوجيا والابتكار",
    date: "2025-09-25",
    location: "قاعة المؤتمرات",
    category: "تعليم",
    image: "assets/img/event4.jpg",
    description:
      "ندوة تناقش أحدث التطورات التكنولوجية وآفاق الابتكار في المنطقة.",
  },
];

/* ==============================
   عرض أحدث الفعاليات (الصفحة الرئيسية)
   ============================== */
function displayLatestEvents() {
  const eventsGrid = document.getElementById("latestEventsGrid");

  if (eventsGrid) {
    const sortedEvents = [...events].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    const latestEvents = sortedEvents.slice(0, 4);

    let html = "";
    latestEvents.forEach((event) => {
      html += `
        <div class="col-md-6 col-lg-3">
          <div class="card">
            <img src="${event.image}" class="card-img-top" alt="${event.title}">
            <div class="card-body">
              <span class="badge bg-primary mb-2">${event.category}</span>
              <h5 class="card-title">${event.title}</h5>
              <p class="card-text"><small class="text-muted">${formatDate(
                event.date
              )} - ${event.location}</small></p>
              <p class="card-text">${event.description}</p>
              <a href="event.html?id=${
                event.id
              }" class="btn btn-primary">التفاصيل</a>
            </div>
          </div>
        </div>
      `;
    });

    eventsGrid.innerHTML = html;
  }
}

/* ==============================
   تحويل التاريخ إلى عربي
   ============================== */
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString("ar-EG", options);
}

/* ==============================
   عرض جميع الفعاليات (صفحة الفعاليات)
   ============================== */
function displayAllEvents() {
  const eventsContainer = document.getElementById("allEvents");

  if (eventsContainer) {
    let html = "";
    events.forEach((event) => {
      html += `
        <div class="col-md-6 col-lg-4">
          <div class="card">
            <img src="${event.image}" class="card-img-top" alt="${event.title}">
            <div class="card-body">
              <span class="badge bg-primary mb-2">${event.category}</span>
              <h5 class="card-title">${event.title}</h5>
              <p class="card-text"><small class="text-muted">${formatDate(
                event.date
              )} - ${event.location}</small></p>
              <p class="card-text">${event.description}</p>
              <a href="event.html?id=${
                event.id
              }" class="btn btn-primary">التفاصيل</a>
            </div>
          </div>
        </div>
      `;
    });

    eventsContainer.innerHTML = html;
  }
}

/* ==============================
   عرض تفاصيل الفعالية (event.html)
   ============================== */
function displayEventDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = parseInt(urlParams.get("id"));

  if (eventId) {
    const event = events.find((e) => e.id === eventId);
    const eventDetails = document.getElementById("eventDetails");

    if (event && eventDetails) {
      eventDetails.innerHTML = `
        <div class="row">
          <div class="col-md-6">
            <img src="${event.image}" class="img-fluid rounded" alt="${
        event.title
      }">
          </div>
          <div class="col-md-6">
            <span class="badge bg-primary mb-2">${event.category}</span>
            <h1>${event.title}</h1>
            <p class="lead">${formatDate(event.date)} - ${event.location}</p>
            <p>${event.description}</p>
            <div class="mt-4">
              <button class="btn btn-primary me-2" id="addToCalendar">أضف للتقويم</button>
              <button class="btn btn-outline-primary" id="shareEvent">شارك الفعالية</button>
            </div>
          </div>
        </div>
      `;

      // فعاليات ذات صلة
      displayRelatedEvents(event.id, event.category);

      // أزرار التفاعل
      document
        .getElementById("addToCalendar")
        .addEventListener("click", function () {
          alert("تمت إضافة الفعالية إلى تقويمك");
        });

      document
        .getElementById("shareEvent")
        .addEventListener("click", function () {
          if (navigator.share) {
            navigator.share({
              title: event.title,
              text: event.description,
              url: window.location.href,
            });
          } else {
            alert("شارك الرابط: " + window.location.href);
          }
        });
    }
  }
}

/* ==============================
   عرض فعاليات ذات صلة
   ============================== */
function displayRelatedEvents(currentEventId, category) {
  const relatedEventsContainer = document.getElementById("relatedEvents");

  if (relatedEventsContainer) {
    const relatedEvents = events
      .filter(
        (event) => event.id !== currentEventId && event.category === category
      )
      .slice(0, 3);

    if (relatedEvents.length > 0) {
      let html = '<h3 class="mt-5">فعاليات ذات صلة</h3><div class="row">';

      relatedEvents.forEach((event) => {
        html += `
          <div class="col-md-4">
            <div class="card">
              <img src="${event.image}" class="card-img-top" alt="${
          event.title
        }">
              <div class="card-body">
                <h5 class="card-title">${event.title}</h5>
                <p class="card-text"><small class="text-muted">${formatDate(
                  event.date
                )}</small></p>
                <a href="event.html?id=${
                  event.id
                }" class="btn btn-primary">التفاصيل</a>
              </div>
            </div>
          </div>
        `;
      });

      html += "</div>";
      relatedEventsContainer.innerHTML = html;
    }
  }
}

/* ==============================
   تحقق من نموذج الاتصال
   ============================== */
function validateContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      let isValid = true;
      let errorMessage = "";

      if (!name) {
        isValid = false;
        errorMessage += "يرجى إدخال الاسم.<br>";
      }

      if (!email) {
        isValid = false;
        errorMessage += "يرجى إدخال البريد الإلكتروني.<br>";
      } else if (!isValidEmail(email)) {
        isValid = false;
        errorMessage += "يرجى إدخال بريد إلكتروني صحيح.<br>";
      }

      if (!message) {
        isValid = false;
        errorMessage += "يرجى إدخال الرسالة.<br>";
      }

      if (isValid) {
        showAlert(
          "تم إرسال رسالتك بنجاح! سنقوم بالرد عليك في أقرب وقت ممكن.",
          "success"
        );
        contactForm.reset();
      } else {
        showAlert(errorMessage, "danger");
      }
    });
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showAlert(message, type) {
  const alertContainer = document.getElementById("alertContainer");

  if (alertContainer) {
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    alertContainer.appendChild(alertDiv);

    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }
}

/* ==============================
   زر العودة للأعلى
   ============================== */
function addScrollToTopButton() {
  const scrollToTopBtn = document.createElement("button");
  scrollToTopBtn.id = "scrollToTopBtn";
  scrollToTopBtn.className = "btn btn-primary";
  scrollToTopBtn.innerHTML = "↑";
  scrollToTopBtn.style.position = "fixed";
  scrollToTopBtn.style.bottom = "20px";
  scrollToTopBtn.style.left = "20px";
  scrollToTopBtn.style.zIndex = "1000";
  scrollToTopBtn.style.display = "none";
  scrollToTopBtn.style.borderRadius = "50%";
  scrollToTopBtn.style.width = "50px";
  scrollToTopBtn.style.height = "50px";
  scrollToTopBtn.style.fontSize = "20px";

  document.body.appendChild(scrollToTopBtn);

  window.addEventListener("scroll", function () {
    scrollToTopBtn.style.display = window.pageYOffset > 300 ? "block" : "none";
  });

  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==============================
   تهيئة الموقع عند التحميل
   ============================== */
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("latestEventsGrid")) displayLatestEvents();
  if (document.getElementById("allEvents")) displayAllEvents();
  if (document.getElementById("eventDetails")) displayEventDetails();

  validateContactForm();
  addScrollToTopButton();
});
