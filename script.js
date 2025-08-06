document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('header nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 60, // Ajuste para a altura do cabeçalho fixo (se houver)
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simulação básica de validação do formulário (apenas logs no console)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            console.log('Formulário enviado!');
            console.log('Nome:', name);
            console.log('Email:', email);
            console.log('Mensagem:', message);
            //  Limpar o formulário após a "submissão"
            contactForm.reset();
        });
    }
});