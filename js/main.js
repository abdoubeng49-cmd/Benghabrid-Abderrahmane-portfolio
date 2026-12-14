/* JavaScript du portfolio : fonctions simples et manipulation du DOM. */

const projects = [
  {
    title: "Laboratoire Web 2 — Mise en page",
    category: "Laboratoires Web",
    image: "assets/project-web.svg",
    description: "Travail de laboratoire réalisé dans le cours de programmation Web client, à partir des notions de développement Web vues en classe.",
    number: "01"
  },
  {
    title: "Laboratoire Web 3 — Interactivité",
    category: "Laboratoires Web",
    image: "assets/project-web.svg",
    description: "Deuxième travail de laboratoire du cours de programmation Web client, présenté parmi mes travaux de formation.",
    number: "02"
  },
  {
    title: "Exercices et bases de données SQL",
    category: "SQL",
    image: "assets/project-database.svg",
    description: "Exercices de conception de bases de données relationnelles et de requêtes SQL, dont une base de ventes de téléphones.",
    number: "03"
  },
  {
    title: "Programmation mobile avec Kotlin",
    category: "Android",
    image: "assets/project-mobile.svg",
    description: "Travaux de programmation mobile réalisés avec Kotlin et Android Studio dans le cadre de la formation.",
    number: "04"
  },
  {
    title: "Correction d’une condition en C#",
    category: "Qualité logicielle",
    image: "assets/project-terminal.svg",
    description: "Correction d’une condition d’arrêt qui pouvait provoquer une boucle sans fin, puis compilation du programme pour vérifier le correctif.",
    number: "05"
  }
];

const projectList = document.getElementById("project-list");
const filterButtons = document.querySelectorAll(".filter-button");

function renderProjects(category) {
  while (projectList.firstChild) {
    projectList.removeChild(projectList.firstChild);
  }

  for (let i = 0; i < projects.length; i++) {
    if (category === "Tous" || projects[i].category === category) {
      const card = document.createElement("article");
      const projectTop = document.createElement("div");
      const number = document.createElement("span");
      const image = document.createElement("img");
      const title = document.createElement("h3");
      const description = document.createElement("p");
      const tag = document.createElement("span");

      card.className = "project-card";
      projectTop.className = "project-top";
      number.className = "project-number";
      image.className = "project-image";
      image.src = projects[i].image;
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      title.textContent = projects[i].title;
      description.textContent = projects[i].description;
      tag.className = "project-tag";
      tag.textContent = projects[i].category;
      number.textContent = projects[i].number;

      projectTop.appendChild(number);
      projectTop.appendChild(image);
      card.appendChild(projectTop);
      card.appendChild(title);
      card.appendChild(description);
      card.appendChild(tag);
      projectList.appendChild(card);
    }
  }
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    const category = filterButtons[i].getAttribute("data-filter");

    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("is-active");
      filterButtons[j].setAttribute("aria-pressed", "false");
    }

    filterButtons[i].classList.add("is-active");
    filterButtons[i].setAttribute("aria-pressed", "true");
    renderProjects(category);
  });
}

renderProjects("Tous");

/* Les compétences mènent aux projets du domaine correspondant. */
const skillButtons = document.querySelectorAll(".skill-button");

for (let i = 0; i < skillButtons.length; i++) {
  skillButtons[i].addEventListener("click", function () {
    const category = skillButtons[i].getAttribute("data-filter");

    for (let j = 0; j < filterButtons.length; j++) {
      if (filterButtons[j].getAttribute("data-filter") === category) {
        filterButtons[j].click();
      }
    }
  });
}

/* Le menu mobile s'ouvre et se ferme avec une classe CSS. */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");
const navigationLinks = navigation.querySelectorAll("a");

menuButton.addEventListener("click", function () {
  if (navigation.classList.contains("is-open")) {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  } else {
    navigation.classList.add("is-open");
    menuButton.setAttribute("aria-expanded", "true");
  }
});

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
}

/* Le thème change en ajoutant ou en retirant une classe au body. */
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  if (document.body.classList.contains("dark-theme")) {
    document.body.classList.remove("dark-theme");
    themeButton.textContent = "☾";
    themeButton.setAttribute("aria-label", "Passer au mode sombre");
    themeButton.setAttribute("title", "Passer au mode sombre");
    themeButton.setAttribute("aria-pressed", "false");
  } else {
    document.body.classList.add("dark-theme");
    themeButton.textContent = "☀";
    themeButton.setAttribute("aria-label", "Passer au mode clair");
    themeButton.setAttribute("title", "Passer au mode clair");
    themeButton.setAttribute("aria-pressed", "true");
  }
});

/* Le formulaire valide les champs puis ouvre un courriel prérempli. */
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const atPosition = email.indexOf("@");
  const dotPosition = email.lastIndexOf(".");

  feedback.classList.remove("success");
  feedback.classList.remove("error");

  if (name === "" || email === "" || message === "") {
    feedback.textContent = "Veuillez remplir tous les champs.";
    feedback.classList.add("error");
  } else if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition === email.length - 1) {
    feedback.textContent = "Veuillez entrer une adresse courriel valide.";
    feedback.classList.add("error");
  } else {
    const subject = "Message depuis le portfolio de " + name;
    const emailBody = "Nom : " + name + "\nCourriel : " + email + "\n\n" + message;
    const mailtoLink = "mailto:benghabridabderrahmane@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(emailBody);

    feedback.textContent = "Votre application de messagerie va s’ouvrir avec le message prêt à envoyer.";
    feedback.classList.add("success");
    window.location.href = mailtoLink;
  }
});

/* La flèche de retour apparaît après le défilement de la page. */
const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {
  if (window.scrollY > 300) {
    backToTop.classList.add("is-visible");
  } else {
    backToTop.classList.remove("is-visible");
  }
}

window.addEventListener("scroll", updateBackToTop);
updateBackToTop();
