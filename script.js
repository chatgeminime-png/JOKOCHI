document.addEventListener('DOMContentLoaded', () => {
    const domainInput = document.getElementById('domain-input');
    const searchBtn = document.getElementById('search-btn');
    const searchResult = document.getElementById('search-result');

    // Simulate domain search
    searchBtn.addEventListener('click', () => {
        const domain = domainInput.value.trim();
        
        if (!domain) {
            showResult('Por favor, ingresa un nombre de dominio.', 'error');
            return;
        }

        // Basic domain validation regex
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
        
        // Add loading state
        searchBtn.textContent = 'Buscando...';
        searchBtn.disabled = true;
        searchResult.classList.add('hidden');

        // Simulate network request
        setTimeout(() => {
            searchBtn.textContent = 'Buscar';
            searchBtn.disabled = false;

            if (!domainRegex.test(domain) && !domain.includes('.')) {
                // Auto append .com if no TLD is provided for the simulation
                simulateAvailability(`${domain}.com`);
            } else if (!domainRegex.test(domain)) {
                showResult('Formato de dominio inválido. Intenta con algo como "mi-idea.com".', 'error');
            } else {
                simulateAvailability(domain);
            }
        }, 1500);
    });

    function simulateAvailability(domain) {
        // Randomly decide if domain is available (for demo purposes)
        const isAvailable = Math.random() > 0.4;

        if (isAvailable) {
            showResult(`¡Felicidades! <strong>${domain}</strong> está disponible.`, 'success');
        } else {
            showResult(`Lo sentimos, <strong>${domain}</strong> ya está registrado.`, 'error');
        }
    }

    function showResult(message, type) {
        searchResult.innerHTML = message;
        searchResult.className = `search-result glass ${type}`;
    }

    // Add enter key support for search
    domainInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    // Intersection Observer for fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial state for animated elements
    const animateElements = document.querySelectorAll('.price-card, .feature-box');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
