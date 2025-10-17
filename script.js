document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, {threshold:0.2});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Typing effect
  const text = "Hi — I'm Wisa.";
  const typingEl = document.getElementById("typing");
  let i = 0;
  function type(){
    if(i < text.length){
      typingEl.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }
  type();

  // Smooth scroll for nav links
  document.querySelectorAll(".nav a").forEach(link=>{
    link.addEventListener("click", e=>{
      e.preventDefault();
      document.querySelector(link.getAttribute("href"))
        .scrollIntoView({behavior:"smooth"});
    });
  });

  // Contact form mailto
  const RECEIVER_EMAIL = "youremail@example.com"; // replace with your email
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const name = encodeURIComponent(form.name.value);
    const email = encodeURIComponent(form.email.value);
    const msg = encodeURIComponent(form.message.value);
    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:${RECEIVER_EMAIL}?subject=${subject}&body=${body}`;
  });
});
