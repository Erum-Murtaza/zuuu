// Greeting button action
document.getElementById("greetBtn").addEventListener("click", () => {
  alert("Hello there! Thanks for visiting my portfolio 🚀");
});

// Smooth scrolling for nav links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 20,
      behavior: "smooth"
    });
  });
});
