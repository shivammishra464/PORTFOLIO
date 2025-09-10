// Add this in a <script> tag before </body> in your HTML
document.querySelectorAll('.section').forEach(section => {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    observer.observe(section);