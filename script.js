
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
      img: "./images/inventory.png",

      overview: "Managing inventory manually can make it difficult to keep track of product availability, supplier information, and stock movements. This project aims to simplify inventory operations through a centralized web-based system that organizes product data, records incoming and outgoing transactions, and provides clearer stock monitoring.",

      features: [
        {
          name: "Authentication",
          description: "Provide secure access to the inventory management system."
        },
        {
          name: "Product & Supplier Management",
          description: "Manage product information, categories, and stock details. Organize and maintain supplier information."
        },
        {
          name: "Stock Transactions",
          description: "Record incoming and outgoing stock transactions."
        },
        {
          name: "Dashboard Analytics",
          description: "Monitor inventory information and stock activities through dashboard summaries."
        },
        {
          name: "Reporting",
          description: "Generate printable dashboards and transaction logs."
        }
      ],

      links: [
        {
          name: "Documentation (PDF)",
          description: "Explore the project documentation, system design, database structure, and development process.",
          url: "./documentation/inventory.pdf"
        },
        {
          name: "Source Code Repository",
          description: "Explore the source code and implementation on GitHub.",
          url: "https://github.com/carolsndra/UTS-Hosting"
        }
      ]
    },
    {
      title: "Interactive Exploration Game\n(Ucup Menjelajah Nusantara)",
      desc: "An interactive exploration game built with ReactJS where players navigate across five locations: beaches, mountains, lakes, temples, and homes. Players manage character conditions, inventory, and time-based events while completing activities and collecting items to achieve optimal daily scores.",
      tags: ["ReactJS", "JavaScript", "CSS", "Game Logic"],
      img: "./images/ucup.png",

      overview: "Ucup Menjelajah Nusantara is an educational exploration game developed using ReactJS. Players explore different locations, complete activities, and manage their character's conditions and resources. The game combines interactive exploration with resource management and a daily scoring system.",

      features: [
        {
          name: "Multi-Location Exploration",
          description: "5 different locations: beaches, mountains, lakes, temples, and homes, each offering unique areas and activities."
        },
        {
          name: "Character Status Management",
          description: "Maintain hunger, energy, happiness, and cleanliness while managing the character's money throughout the game."
        },
        {
          name: "Interactive Activities",
          description: "Complete 36 activities across different locations, each with unique durations and effects on character status."
        },
        {
          name: "Inventory System",
          description: "Collect, store, and use various items to unlock or perform specific activities during exploration."
        },
        {
          name: "Fast Forward",
          description: "Speed up ongoing activities to reduce their duration while advancing the in-game time."
        },
        {
          name: "Daily Scoring System",
          description: "Earn daily scores based on character status, collected items, explored locations, and completed activities."
        }
      ],

      links: [
        {
          name: "Documentation (PDF)",
          url: "./documentation/ucup.pdf"
        }
      ]
    },
    {
      title: "UMN ECO 2026",
      desc: "A collaborative event website developed for UMN ECO 2026, combining frontend development with an initial UI/UX concept. I contributed to the website's visual direction, created supporting visual assets, and collaborated with the visual team to refine the final design.",
      tags: ["Frontend", "Next.js", "UI/UX", "Tailwind CSS", "Team Collaboration"],
      img: "./images/eco.png",

      overview: "An event website developed to present and communicate a series of environmental-themed events organized by UMN ECO 2026. The website provides visitors with information about event activities, schedules, and upcoming programs through an engaging visual interface.",

      features: [
        {
          name: "Event Showcase",
          description: "Present UMN ECO 2026 event series through visual sections featuring event names, themes, and supporting images."
        },
        {
          name: "Event Information Detail & Galery",
          description: "Provide visitors with essential event details, including descriptions, schedules, dates, locations and documentations."
        },
        {
          name: "Upcoming Events",
          description: "Display upcoming event announcements to keep visitors informed about the next UMN ECO 2026 activities."
        }
      ],

      links: [
        {
          name: "Live Website",
          url: "https://umneco-2026.vercel.app/events",
        },
        {
          name: "Source Code Repository",
          url: "https://github.com/codezeros18/UMNECO2026",
        }
      ]
    },

    {
      title: "ReVamp RealBudget Application",
      desc: "RealBudget is a personal finance application redesigned around the envelope budgeting method. It helps users allocate monthly income into different spending categories, track expenses, monitor remaining budgets, and analyze spending patterns. Initially developed as a UI/UX redesign and Android application project, it was further enhanced after the midterm phase with Supabase integration for database management.",
      tags: ["Kotlin", "Jetpack Compose", "Supabase", "UI/UX"],
      img: "./images/realBudget.png",

      overview: "RealBudget is a personal finance application designed to help users manage their money through an envelope budgeting approach. The project began as a UI/UX redesign and Android application development project, then continued with Supabase integration to support database management.",

      features: [
        {
          name: "Envelope Budgeting",
          description: "Allocate monthly income into different spending categories, such as Food, Transportation, Entertainment, Education, Housing, Health, Pets, and Emergency Funds."
        },
        {
          name: "Transaction Management & History",
          description: "Record and review expenses made from individual budget envelopes and through All Transaction list."
        },
        {
          name: "Spending Analytics",
          description: "Visualize budget distribution and monitor spending progress across different categories through analytics."
        },
        {
          name: "Account Center",
          description: "Access account-related information, frequently asked questions, and personal reminder management."
        },
        {
          name: "Budget Notifications",
          description: "Receive Android push notifications for budget alerts and saved reminders."
        },
        {
          name: "Database Integration",
          description: "Integrate Supabase in the post-midterm development phase to support application data management."
        }
      ],

      links: [
        {
          name: "Application Demo Video",
          url: "https://youtu.be/pugg9FAijO4"
        },
        {
          name: "UI/UX Design (Figma)",
          url: "https://www.figma.com/proto/DoEd6UxL548DoAvxa7zEiH/HCI?node-id=37-12&t=nt8Ys2c6QaOiBJkd-1"
        }
      ]
    },
    {
      title: "HabitTrack",
      desc: "Designed a gamified habit-tracking application that helps users build consistent daily routines through activity tracking, challenges, rewards, and social interaction. The project focuses on combining habit management with motivational features such as achievement badges, streaks, points, and leaderboards to encourage users to maintain positive habits.",
      tags: ["UI/UX", "Figma", "Prototyping"],
      img: "./images/habitrack.png",

      overview: "HabitTrack is a habit-tracking application concept designed to help users develop and maintain positive daily routines. By combining daily habit tracking, gamified challenges, progress analytics, and social features, the application aims to make personal habit development more engaging and motivating.",

      features: [
        {
          name: "Daily Habit Tracking",
          description: "Track daily routines through interactive checklists, including Sleep, Drink Water, Study, Exercise, and Eat Healthy."
        },
        {
          name: "Habit Challenges",
          description: "Participate in activities such as No Phone Challenge, Walk Challenge, Journaling Challenge, and Best Runners to encourage healthy routines."
        },
        {
          name: "Points & Rewards System",
          description: "Earn points by completing habits and challenges, providing additional motivation to maintain consistent daily activities."
        },
        {
          name: "Friends & Social Interaction",
          description: "Connect with other users by entering their friend ID or sharing invitation links."
        },
        {
          name: "Leaderboard",
          description: "Compare weekly points with friends through a leaderboard that displays user rankings and achievements."
        },
        {
          name: "Progress Monitoring",
          description: "Review habit consistency through daily, weekly, and monthly progress views, including activity calendars and habit reports."
        }
      ],

      links: [
        {
          name: "Figma Prototype",
          url: "https://www.figma.com/proto/ySvoyP5Mbpv4KyIO4s6UXs/HCI-W5?t=WRGjq8tvufSBGXby-1"
        }
      ]
    },
    {
      title: "Mobile Banking UI/UX Design Re-Vamp\n(NFC-Based Interaction)",
      desc: "Designed a mobile banking UI/UX concept inspired by the OCTO app, focusing on seamless user flows and NFC-based interactions. The project includes key features such as login, balance checking, top-up, transfer simulation, and transaction summaries. Emphasis was placed on intuitive navigation, clean interface design, and consistent visual hierarchy to enhance usability and user experience.",
      tags: ["UI/UX", "Figma", "Prototyping"],
      img: "./images/softeng.png",

      overview: "A mobile banking UI/UX redesign concept inspired by the OCTO application, exploring how NFC-based interactions can support a more seamless digital banking experience. The design focuses on intuitive navigation, clear information hierarchy, and user-friendly financial workflows.",

      features: [
        {
          name: "User Authentication",
          description: "Design login screens and user flows to provide a clear and accessible entry point to the mobile banking application."
        },
        {
          name: "Top-Up",
          description: "Design a top-up flow that allows users to simulate adding funds to their account."
        },
        {
          name: "NFC-Based Interaction",
          description: "Explore NFC-based interactions as an alternative approach to simplifying mobile banking activities."
        },
        {
          name: "Transaction Summary",
          description: "Display transaction information in an organized summary to help users review their financial activities."
        }
      ],
      links: [
        {
          name: "Figma Prototype",
          url: "https://www.figma.com/proto/YcPMh1N79WUmCt6t0Xh5bR/SoftEng-NFC?node-id=0-1&t=XckxCnLCX2CNx0fK-1",
          icon: "figma"
        }
      ]
    },
    {
      title: "Seekin' Trails - 3D Game",
      desc: "A 3D adventure and exploration game developed using Unity. Players explore different environments, interact with objects and characters, collect resources, manage inventory, and make decisions related to budgeting and savings. The game features multiple levels with interactive gameplay mechanics, resource management systems, and a storyline centered around family.",
      tags: ["Unity", "C#", "Game Development"],
      img: "./images/gameDev.png",

      overview: "Seekin' Trails is a 3D adventure and exploration game that follows a journey to reunite with family members. Through interactive environments and gameplay challenges, players learn about budgeting, saving resources, and recognizing potential scams while progressing through the story.",

      features: [
        {
          name: "Multi-Level Exploration",
          description: "Explore different environments, including a house, market, forest, and village, each featuring unique objectives and interactive elements."
        },
        {
          name: "Interactive Objects & NPCs",
          description: "Interact with environmental objects and non-playable characters to discover clues, complete objectives, and progress through the storyline."
        },
        {
          name: "Survival & Resource Management",
          description: "Manage resources such as food while exploring different environments and completing level objectives."
        },
        {
          name: "Budgeting & Savings",
          description: "Make resource and spending decisions throughout the adventure, introducing basic concepts of budgeting and saving."
        },
        {
          name: "Story-Driven Adventure",
          description: "Follow a family-centered storyline that connects the different levels and gives players an overarching objective to complete."
        }
      ],

      links: [
        {
          name: "Gameplay Demo Video",
          url: "https://youtu.be/Eh67pnFe0qM?si=bVVpxGOwaaSeyr7o"
        }
      ]
    },
    {
      title: "Birthday Interactive Web",
      desc: "A self-initiated interactive website created as a personalized birthday experience. I developed the project independently from concept to implementation and deployment, exploring how web development can be used to turn a simple idea into a more personal and interactive digital experience.",
      tags: ["HTML", "CSS", "JavaScript", "Interactive Web"],
      img: "./images/bday.png",

      overview: "A self-initiated web development project that transforms a simple birthday greeting into a personalized and interactive digital experience. Developed independently from concept to deployment, the project explores the use of frontend technologies to create engaging web interactions.",

      features: [
        {
          name: "Interactive Birthday Experience",
          description: "Create a personalized digital birthday experience through interactive website elements."
        },
        {
          name: "Personalized Content",
          description: "Present customized birthday messages and content to make the experience more personal."
        },
        {
          name: "Responsive Web Design",
          description: "Design the website to provide an accessible browsing experience across different screen sizes."
        }
      ],

      links: [
        {
          name: "Live Website",
          url: "https://bday-nine-xi.vercel.app/",
        },
        {
          name: "Source Code Repository",
          url: "https://github.com/clstalys/bday",
        }
      ]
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
