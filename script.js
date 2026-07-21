const darkModeBtn = document.getElementById("dark-mode-btn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  darkModeBtn.textContent = isLight ? "☀️" : "🌙";
});

const fetchBtn      = document.getElementById("fetch-btn");
const jokeSetup     = document.getElementById("joke-setup");
const jokePunchline = document.getElementById("joke-punchline");

fetchBtn.addEventListener("click", () => {
  jokeSetup.textContent     = "Loading...";
  jokePunchline.textContent = "";
  fetchBtn.disabled         = true;

  fetch("https://official-joke-api.appspot.com/random_joke")
    .then((res) => {
      if (!res.ok) throw new Error("Network response was not OK");
      return res.json();
    })
    .then((data) => {
      jokeSetup.textContent     = data.setup;
      jokePunchline.textContent = data.punchline;
    })
    .catch(() => {
      jokeSetup.textContent     = "Couldn't load a joke right now. Check your connection and try again!";
      jokePunchline.textContent = "";
    })
    .finally(() => {
      fetchBtn.disabled = false;
    });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".skill-card, .project-card").forEach((el) => {
  el.style.opacity    = "0";
  el.style.transform  = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});