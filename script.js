
const revealElements = document.querySelectorAll(".reveal");

document.body.classList.add("js-ready");

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)) {
    revealElements.forEach(function(element) {
        element.classList.add("active");
    });
} else {
    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
    });

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });
}
