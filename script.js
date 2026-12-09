
/* =========================
   PORTFOLIO DATA
   ========================= */

const DATA = {
  tools: [
    { icon: "./images/tools/html.png", hoverIcon: "./images/tools/html-hover.png", name: "HTML - CSS" },
    { icon: "./images/tools/nodejs.png", hoverIcon: "./images/tools/nodejs-hover.png", name: "NodeJS" },
    { icon: "./images/tools/react.png", hoverIcon: "./images/tools/react-hover.png", name: "React" },
    { icon: "./images/tools/electron.png", hoverIcon: "./images/tools/electron-hover.png", name: "Electron" },
    { icon: "./images/tools/mysql.png", hoverIcon: "./images/tools/mysql-hover.png", name: "MySQL" },
    { icon: "./images/tools/figma.png", hoverIcon: "./images/tools/figma-hover.png", name: "Figma" },
    { icon: "./images/tools/git.png", hoverIcon: "./images/tools/git-hover.png", name: "Git" },
    { icon: "./images/tools/linux.png", hoverIcon: "./images/tools/linux-hover.png", name: "Linux" },
    { icon: "./images/tools/communication.png", hoverIcon: "./images/tools/communication-hover.png", name: "Communications" },
    { icon: "./images/tools/leadership.png", hoverIcon: "./images/tools/leadership-hover.png", name: "Leadership" },
    { icon: "./images/tools/public-speaking.png", hoverIcon: "./images/tools/public-speaking-hover.png", name: "Public Speaking" },
    { icon: "./images/tools/teamwork.png", hoverIcon: "./images/tools/teamwork-hover.png", name: "Teamwork" }
  ],

  projects: [
    {
      title: "What's Now?",
      desc: "A self-initiated desktop application designed to help turn free time into meaningful activities. 'What's Now?' recommends activities based on the time available, connects them to personal goals, and provides a focused timer to help users get started.",
      tags: ["Electron", "Desktop Apps", "Personal"],
      img: "./images/whatsNow.png",

      overview: "Many people struggle to decide how to spend their free time productively, often falling into unintentional scrolling or wasting available time. What's Now? aims to help users make more intentional choices by recommending activities based on their available time and personal goals.",

      features: [
        {
          name: "Today's Tasks",
          description: "Organize and track daily tasks."
        },
        {
          name: "Free Time Activities",
          description: "Discover activities based on available free time."
        },
        {
          name: "Personal Goals",
          description: "Connect daily activities with long-term goals."
        },
        {
          name: "Focus Timer",
          description: "Stay focused while completing an activity."
        },
        {
          name: "Progress Tracking",
          description: "Monitor completed activities and personal progress."
        }
      ],

      links: [
        {
          name: "Documentation (PDF)",
          description: "Explore the project overview, features, and development process.",
          url: "./documentation/WhatsNow_Portfolio.pdf"
        },
        {
          name: "Download Application",
          description: "Windows desktop application — currently in development.",
          url: ""
        },
        {
          name: "Source Code Repository",
          description: "Explore the source code on GitHub.",
          url: "https://github.com/clstalys/whatsNow"
        }
      ]
    },

    {
      title: "Inventory Management System",
      desc: "A web-based inventory management system developed using Node.js and MySQL to manage products, suppliers, and transactions efficiently. The system includes features such as authentication, product management, transaction tracking (stock in/out), and real-time dashboard analytics. It also integrates Cloudinary for media handling and provides reporting features such as printable dashboards and transaction logs.",
      tags: ["NodeJS", "MYSQL", "Express.js", "Cloudinary"],
      img: "./images/inventory.png"
    },

    {
      title: "Interactive Exploration Game\n(Ucup Menjelajah Nusantara)",
      desc: "An interactive exploration game built with ReactJS where players navigate across multiple locations such as beaches, mountains, lakes, temples, and homes. The game integrates dynamic mechanics including character status management (hunger, energy, happiness, cleanliness), inventory systems, and time-based events. Players must balance resources while completing activities, exploring areas, and collecting items to achieve optimal daily scores.",
      tags: ["ReactJS", "JavaScript", "CSS", "Game Logic"],
      img: "./images/ucup.png"
    },

    {
      title: "UMN ECO 2026",
      desc: "A collaborative event website developed for UMN ECO 2026, combining frontend development with an initial UI/UX concept. I worked on the website's visual direction, created supporting visual assets, and collaborated with the visual team to refine the final design.",
      tags: ["Frontend", "Team Collaboration", "UI/UX"],
      img: "./images/eco.png"
    },

    {
      title: "ReVamp RealBudget Application",
      desc: "RealBudget is a personal finance application redesigned to improve usability through an envelope budgeting approach. It helps users manage their monthly income by allocating funds into different spending categories, tracking transactions, monitoring remaining budgets, and viewing spending analytics. Initially developed as a UI/UX redesign project, RealBudget was further developed into an Android application using Kotlin and Jetpack Compose, with Supabase integration for database management. Cr: RealBudget on PlayStore.",
      tags: ["UI/UX", "Kotlin", "Supabase"],
      img: "./images/realBudget.png"
    },

    {
      title: "Mobile Banking UI/UX Design Re-Vamp\n(NFC-Based Interaction)",
      desc: "Designed a mobile banking UI/UX concept inspired by the OCTO app, focusing on seamless user flows and NFC-based interactions. The project includes key features such as login, balance checking, top-up, transfer simulation, and transaction summaries. Emphasis was placed on intuitive navigation, clean interface design, and consistent visual hierarchy to enhance usability and user experience.",
      tags: ["UI/UX", "Figma", "Prototyping"],
      img: "./images/softeng.png"
    },

    {
      title: "Seekin' Trails - 3D Game",
      desc: "A 3D adventure and exploration game developed using Unity. Players explore different environments, interact with objects and characters, collect resources, manage inventory, and make decisions related to budgeting and savings. The game features multiple levels with interactive gameplay mechanics, resource management systems, and a storyline centered around family.",
      tags: ["Unity", "C#", "Game Development"],
      img: "./images/gameDev.png"
    },

    {
      title: "Birthday Interactive Web",
      desc: "A self-initiated interactive website created as a personalized birthday experience. I developed the project independently from concept to implementation and deployment, exploring how web development can be used to turn a simple idea into a more personal and interactive digital experience.",
      tags: ["Interactive", "Personal", "Web"],
      img: "./images/bday.png"
    }
  ],

  experiences: [
    {
      org: "Database Systems Laboratory Assistant",
      year: "2026",
      date: "Ags 26 – Present",
      role: "Laboratory Assistant",
      left: "Teach and guide 29 students through weekly database laboratory sessions, explaining database fundamentals and helping students apply database concepts to laboratory tasks and design.",
      right: "Strengthened my teaching, communication, and problem-solving skills by creating interactive learning materials, preparing quizzes, assessing assignments, and reporting grades to the lecturer."
    },
    {
      org: "UMN ECO",
      year: "2026",
      date: "Mar 26 – Present",
      role: "Website Team Member",
      left: "Designed the UI/UX and developed the frontend for UMN ECO 2026’s event website. Worked on the main landing page and four event pages while maintaining a consistent visual style and user flow.",
      right: "Strengthened my skills in UI/UX design and frontend development through a real-world event website. Gained experience in translating designs into responsive pages and collaborating with the visual team."
    },
    {
      org: "STUKM (Serah Terima Tahunan UKM)",
      year: "2026",
      date: "Mar 26 – Nov 26",
      role: "Event Coordinator",
      left: "Coordinating the annual handover event for STUKM, overseeing the planning and preparation of the program while coordinating the event team.",
      right: "Strengthening my leadership, communication, and coordination skills by managing the team and ensuring the event is well-prepared through collaboration and problem-solving."
    },
    {
      org: "Data Structures & Algorithms Laboratory Assistant",
      year: "2026",
      date: "Feb 26 – June 2026",
      role: "Laboratory Assistant",
      left: "Assisted 40 students through weekly Data Structures and Algorithms laboratory sessions, guiding them through programming and data structure exercises and helping troubleshoot implementation errors.",
      right: "Strengthened my teaching, communication, and problem-solving skills by preparing and grading quizzes and assignments and compiling laboratory grades for the lecturer."
    },
    {
      org: "OMB UMN (Orientasi Mahasiswa Baru)",
      year: "2025",
      date: "Mar 25 – Aug 25",
      role: "Person In Charge",
      left: "Led the orientation program for 20+ new students, overseeing program planning, team coordination, and overall event execution.",
      right: "Strengthened my leadership, communication, and problem-solving skills by coordinating teams and ensuring the program ran smoothly under pressure."
    },
    {
      org: "Carrer Development Center UMN",
      year: "2024-2025",
      date: "Mar 25 – Nov 25",
      role: "Event Operator",
      left: "Responsible for preparing and managing logistical needs for participants and committee members, ensuring all facilities and resources were properly arranged before and during the event.",
      right: "Strong coordination, problem-solving skills, gained experience in teamwork, time management, and ensuring operational readiness throughout the event."
    }
  ],

  certificates: [
    {
      title: "HCIA-AI V4.0",
      issuer: "Issued by Huawei",
      img: "./images/certificates/HCIA-AI.png",
      link: ""
    },
    {
      title: "HCIA-Open Gauss V1.0",
      issuer: "Issued by Huawei",
      img: "./images/certificates/HCIA-openGauss.png",
      link: ""
    },
    {
      title: "RevoU Mini Course-Intro to Data Analitycs",
      issuer: "Issued by RevoU",
      img: "./images/certificates/revouDatAnal.jpeg",
      link: ""
    }
  ],

  contact: {
    github: "clstalys",
    linkedin: "lysia-callysta/",
    instagram: "@clstalys_",
    email: "lysterine3@gmail.com",
    phone: "081327858552"
  }
};


/* =========================
   TOOLS SECTION
   ========================= */

const toolsGrid = document.getElementById("tools-grid");

DATA.tools.forEach(tool => {
  toolsGrid.innerHTML += `
    <div class="tool-cell">
      <img
        class="icon"
        src="${tool.icon}"
        data-hover="${tool.hoverIcon}"
        alt="${tool.name}"
      >
      <span>${tool.name}</span>
    </div>
  `;
});

document.querySelectorAll(".tool-cell").forEach(cell => {
  const img = cell.querySelector(".icon");
  const normal = img.src;
  const hover = img.dataset.hover;

  cell.addEventListener("mouseenter", () => {
    img.src = hover;
  });

  cell.addEventListener("mouseleave", () => {
    img.src = normal;
  });
});

document.querySelectorAll("#tools .tool-cell").forEach((element, index) => {
  element.style.transitionDelay = `${index * 0.05}s`;
});


/* =========================
   EXPERIENCES SECTION
   ========================= */

const timeline = document.getElementById("exp-timeline");

DATA.experiences.forEach(experience => {
  const div = document.createElement("div");
  div.className = "exp-item";

  div.innerHTML = `
    <div>
      <span class="exp-org">${experience.org}</span>
      <span class="exp-year">${experience.year}</span>
    </div>

    <div class="exp-meta">
      <span class="exp-role">${experience.role}</span>
      <span class="exp-date">${experience.date}</span>
    </div>

    <div class="exp-grid">
      <span class="exp-col-label">${experience.left}</span>
      <span class="exp-col-label">${experience.right}</span>
    </div>
  `;

  timeline.appendChild(div);
});


/* =========================
   CONTACT SECTION
   ========================= */

const c = DATA.contact;

document.getElementById("connect-grid").innerHTML = `
  <a href="https://github.com/${c.github}" target="_blank" rel="noopener noreferrer" class="connect-icon-btn">
    <img src="images/github.png" alt="GitHub">
  </a>

  <a href="https://linkedin.com/in/${c.linkedin}" target="_blank" rel="noopener noreferrer" class="connect-icon-btn">
    <img src="images/linkedin.png" alt="LinkedIn">
  </a>

  <a href="https://instagram.com/${c.instagram.replace("@", "")}" target="_blank" rel="noopener noreferrer" class="connect-icon-btn">
    <img src="images/instagram.png" alt="Instagram">
  </a>

  <a href="mailto:${c.email}" class="connect-icon-btn">
    <img src="images/email.png" alt="Email">
  </a>

  <a href="https://wa.me/${c.phone.replace(/[^0-9]/g, "")}" target="_blank" rel="noopener noreferrer" class="connect-icon-btn">
    <img src="images/whatsapp.png" alt="WhatsApp">
  </a>
`;


/* =========================
   PROJECT CAROUSEL + MODAL
   ========================= */

(function () {
  const track = document.getElementById("proj-track");
  const dotsEl = document.getElementById("proj-dots");
  const prevBtn = document.getElementById("proj-prev");
  const nextBtn = document.getElementById("proj-next");

  // Modal elements
  const exploreBtn = document.getElementById("proj-explore-btn");
  const projectModal = document.getElementById("project-modal");
  const modalClose = document.getElementById("project-modal-close");
  const modalTitle = document.getElementById("modal-project-title");
  const resourceList = document.getElementById("project-resource-list");

  const modalOverview = document.getElementById("modal-project-overview");
  const featuresContainer = document.getElementById("modal-project-features");

  // Render project cards
  DATA.projects.forEach((project, index) => {
    track.innerHTML += `
      <div class="proj-card" data-card="${index}" data-pos="0">
        <div class="proj-img">
          ${project.img ? `<img src="${project.img}" alt="${project.title}">` : ""}
        </div>
      </div>
    `;
  });

  // Render project dots
  DATA.projects.forEach((_, index) => {
    dotsEl.innerHTML += `
      <div class="dot" data-i="${index}"></div>
    `;
  });

  const dots = dotsEl.querySelectorAll(".dot");
  const cards = track.querySelectorAll("[data-card]");

  let current = Math.floor(DATA.projects.length / 2);


  // ===== OPEN PROJECT MODAL =====

  function openProjectModal() {
    const project = DATA.projects[current];

    // Project title
    modalTitle.textContent = project.title;

    // Overview
    modalOverview.textContent =
      project.overview || "Project overview coming soon.";

    // Features
    featuresContainer.innerHTML = "";

    if (project.features && project.features.length > 0) {
      project.features.forEach(feature => {
        const item = document.createElement("div");
        item.className = "modal-feature-item";

        const name = document.createElement("strong");
        name.className = "feature-name";
        name.textContent = feature.name;

        const description = document.createElement("p");
        description.className = "feature-description";
        description.textContent = feature.description;

        item.appendChild(name);
        item.appendChild(description);

        featuresContainer.appendChild(item);
      });
    } else {
      featuresContainer.textContent = "Project features coming soon.";
    }


    // Project links / resources
    resourceList.innerHTML = "";

    if (project.links && project.links.length > 0) {

      project.links.forEach(link => {
        const isAvailable = Boolean(link.url);

        // Use anchor for available links
        // Use div for Coming Soon resources
        const item = document.createElement(
          isAvailable ? "a" : "div"
        );

        item.className = "project-resource-item";

        if (isAvailable) {
          item.href = link.url;
          item.target = "_blank";
          item.rel = "noopener noreferrer";
        } else {
          item.classList.add("coming-soon");
        }

        // Resource content
        const content = document.createElement("div");

        const name = document.createElement("div");
        name.className = "resource-name";
        name.textContent = link.name;

        const description = document.createElement("div");
        description.className = "resource-description";
        description.textContent = link.description;

        content.appendChild(name);
        content.appendChild(description);

        item.appendChild(content);

        // Available link: show arrow
        if (isAvailable) {
          const arrow = document.createElement("span");
          arrow.className = "resource-arrow";
          arrow.textContent = "↗";

          item.appendChild(arrow);

        } else {
          // Unavailable link: show Coming Soon
          const status = document.createElement("span");
          status.className = "resource-status";
          status.textContent = "Coming Soon";

          item.appendChild(status);
        }

        resourceList.appendChild(item);
      });

    } else {
      resourceList.textContent = "Project resources coming soon.";
    }

    projectModal.hidden = false;
  }


  // ===== CLOSE PROJECT MODAL =====

  function closeProjectModal() {
    projectModal.hidden = true;
  }

  exploreBtn.addEventListener("click", openProjectModal);
  modalClose.addEventListener("click", closeProjectModal);

  // Close when clicking outside modal content
  projectModal.addEventListener("click", event => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !projectModal.hidden) {
      closeProjectModal();
    }
  });


  // ===== UPDATE PROJECT INFORMATION =====

  function updateInfo() {
    const panel = document.querySelector(".proj-info-panel");

    const title = document.getElementById("proj-title-display");
    const tags = document.getElementById("proj-tags-display");
    const desc = document.getElementById("proj-desc-display");

    const project = DATA.projects[current];

    panel.classList.add("changing");

    setTimeout(() => {
      title.textContent = project.title;

      tags.innerHTML = project.tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join("");

      desc.textContent = project.desc;

      panel.classList.remove("changing");
    }, 200);
  }


  // ===== NAVIGATE PROJECT CAROUSEL =====

  function go(index) {
    const total = DATA.projects.length;

    current = ((index % total) + total) % total;

    const half = Math.floor(total / 2);

    cards.forEach((card, i) => {
      let pos = i - current;

      if (pos > half) pos -= total;
      if (pos < -half) pos += total;

      pos = Math.max(-2, Math.min(2, pos));

      card.dataset.pos = pos;
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });

    updateInfo();
  }


  // Previous and next buttons
  prevBtn.addEventListener("click", () => {
    go(current - 1);
  });

  nextBtn.addEventListener("click", () => {
    go(current + 1);
  });

  // Click dots
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      go(Number(dot.dataset.i));
    });
  });

  // Click project card
  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      go(index);
    });
  });


  // ===== MOUSE SWIPE =====

  let startX = 0;

  track.addEventListener("mousedown", event => {
    startX = event.clientX;
  });

  track.addEventListener("mouseup", event => {
    const dx = event.clientX - startX;

    if (dx < -40) go(current + 1);
    if (dx > 40) go(current - 1);
  });


  // ===== TOUCH SWIPE =====

  track.addEventListener("touchstart", event => {
    startX = event.touches[0].clientX;
  }, { passive: true });

  track.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - startX;

    if (dx < -40) go(current + 1);
    if (dx > 40) go(current - 1);
  });

  // Initial project
  go(current);

})();


/* =========================
   GENERIC CAROUSEL
   CERTIFICATES
   ========================= */

function makeCarousel({
  trackId,
  prevId,
  nextId,
  items,
  renderCard
}) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);

  // Render cards
  items.forEach((item, index) => {
    track.innerHTML += renderCard(item, index);
  });

  const cards = track.querySelectorAll("[data-card]");

  // Create dots container
  const dotsContainer = document.createElement("div");
  dotsContainer.className = "cert-dots";

  track.closest("section")
    .querySelector(".carousel-btns")
    .before(dotsContainer);

  items.forEach((_, index) => {
    dotsContainer.innerHTML += `
      <div class="dot${index === 0 ? " active" : ""}" data-i="${index}"></div>
    `;
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  const total = items.length;
  let current = 0;


  // Navigate carousel
  function go(index) {
    current = ((index % total) + total) % total;

    cards.forEach((card, i) => {
      let pos = i - current;

      if (pos > Math.floor(total / 2)) pos -= total;
      if (pos < -Math.floor(total / 2)) pos += total;

      if (pos > 1) pos = 2;
      if (pos < -1) pos = -2;

      card.dataset.pos = pos;
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }


  // Certificate card click
  cards.forEach((card, index) => {
    card.addEventListener("click", event => {

      // Do not open the image when clicking the certificate link
      if (event.target.closest("a")) return;

      if (items[index].img) {
        window.open(items[index].img, "_blank");
      }
    });

    card.addEventListener("click", () => {
      go(index);
    });
  });


  // Navigation buttons
  prevBtn.addEventListener("click", () => {
    go(current - 1);
  });

  nextBtn.addEventListener("click", () => {
    go(current + 1);
  });

  // Navigation dots
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      go(Number(dot.dataset.i));
    });
  });


  // Mouse swipe
  let startX = 0;

  track.addEventListener("mousedown", event => {
    startX = event.clientX;
  });

  track.addEventListener("mouseup", event => {
    const dx = event.clientX - startX;

    if (dx < -40) go(current + 1);
    else if (dx > 40) go(current - 1);
  });


  // Touch swipe
  track.addEventListener("touchstart", event => {
    startX = event.touches[0].clientX;
  }, { passive: true });

  track.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - startX;

    if (dx < -40) go(current + 1);
    else if (dx > 40) go(current - 1);
  });

  go(0);
}


// Initialize certificates carousel
makeCarousel({
  trackId: "cert-track",
  prevId: "cert-prev",
  nextId: "cert-next",
  items: DATA.certificates,

  renderCard: (cert, index) => `
    <div class="cert-card" data-card="${index}">
      <div class="cert-img">
        ${
          cert.img
            ? `<img src="${cert.img}" alt="${cert.title}" />`
            : "certificate image"
        }
      </div>

      <div class="cert-info">
        <div class="cert-title">${cert.title}</div>
        <div class="cert-issuer">${cert.issuer}</div>

        ${
          cert.link
            ? `<a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-link-btn">View Certificate ↗</a>`
            : ""
        }
      </div>
    </div>
  `
});


/* =========================
   SCROLL REVEAL
   ========================= */

const revealElements = document.querySelectorAll(
  "section:not(#about) .section-title, " +
  "#about .about-heading, " +
  ".about-section, " +
  "#tools .tool-cell, " +
  ".projects-container, " +
  "#experiences .exp-item, " +
  "#certificates .carousel-wrap, " +
  "#certificates .carousel-btns, " +
  "#contact"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});


// Contact appears immediately
const contactSection = document.querySelector("#contact");

contactSection.classList.add("show");


const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.target === contactSection) return;

      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});


/* =========================
   LOADING + HERO ANIMATION
   ========================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
    document.body.classList.add("hero-loaded");
  }, 900);
});
