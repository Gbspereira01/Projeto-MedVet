let navBar = document.querySelector('#header');

// Aplica efeito no header ao rolar
document.addEventListener("scroll", () => {
    let scrollTop = window.scrollY;

    if (scrollTop > 0) {
        navBar.classList.add('rolar');
    } else {
        navBar.classList.remove('rolar');
    }
});

// Rolagem suave melhorada com easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            const targetPosition = target.offsetTop - 80; // ajusta conforme altura do header
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 600; // tempo da animação em ms
            let start = null;

            function step(timestamp) {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const easing = progress / duration;
                const easeInOut = easing < 0.5
                    ? 2 * easing * easing
                    : -1 + (4 - 2 * easing) * easing; // easing suave
                window.scrollTo(0, startPosition + distance * easeInOut);

                if (progress < duration) {
                    requestAnimationFrame(step);
                }
            }

            requestAnimationFrame(step);
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const alvo = document.querySelector(this.getAttribute("href"));
    const headerAltura = document.querySelector("header").offsetHeight;

    window.scrollTo({
      top: alvo.offsetTop - headerAltura - 10, // -10 dá um espacinho extra
      behavior: "smooth"
    });
  });
});