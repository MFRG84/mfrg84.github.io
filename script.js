const cards = document.querySelectorAll(".card");

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        { opacity: 0, transform: "translateY(25px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    {
                        duration: 700,
                        easing: "ease-out"
                    }
                );

                observer.unobserve(entry.target);
            }
        });
    });

    cards.forEach(card => observer.observe(card));
}