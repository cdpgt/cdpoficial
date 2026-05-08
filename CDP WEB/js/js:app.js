// ===============================
// CDP WEBSITE - JAVASCRIPT
// ===============================

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    navbar.style.background = "#021d3d";
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";

  }else{

    navbar.style.background = "#032b5b";
    navbar.style.boxShadow = "none";

  }

});

// ANIMACIÓN DE CARDS

const cards = document.querySelectorAll(
  ".about-card, .value-card, .stat-card, .course-card, .history-card, .mission-card, .contact-card"
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0px)";

    }

  });

}, {
  threshold:0.2
});

// ESTADO INICIAL

cards.forEach((card) => {

  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.8s ease";

  observer.observe(card);

});

// BOTÓN VOLVER ARRIBA

const backToTop = document.createElement("a");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.href = "#";

backToTop.classList.add("back-top");

document.body.appendChild(backToTop);

// ESTILOS

backToTop.style.position = "fixed";
backToTop.style.left = "20px";
backToTop.style.bottom = "20px";
backToTop.style.width = "55px";
backToTop.style.height = "55px";
backToTop.style.background = "#032b5b";
backToTop.style.color = "white";
backToTop.style.display = "flex";
backToTop.style.alignItems = "center";
backToTop.style.justifyContent = "center";
backToTop.style.borderRadius = "50%";
backToTop.style.textDecoration = "none";
backToTop.style.fontSize = "1.3rem";
backToTop.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
backToTop.style.zIndex = "999";
backToTop.style.opacity = "0";
backToTop.style.pointerEvents = "none";
backToTop.style.transition = "0.3s";

// MOSTRAR BOTÓN

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    backToTop.style.opacity = "1";
    backToTop.style.pointerEvents = "auto";

  }else{

    backToTop.style.opacity = "0";
    backToTop.style.pointerEvents = "none";

  }

});

// SCROLL SUAVE

backToTop.addEventListener("click", (e) => {

  e.preventDefault();

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});

console.log("CDP Website Loaded");