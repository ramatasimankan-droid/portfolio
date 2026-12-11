// MESSAGE DE BIENVENUE
console.log("Bienvenue sur mon portfolio informatique !");

// ANNEE AUTOMATIQUE
const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()} - Mon Portfolio Informatique</p>
`;

// ANIMATION AU CLIC SUR LES SERVICES
const services = document.querySelectorAll("#services p");

services.forEach(function(service) {
    service.addEventListener("click", function() {
        alert("Merci de votre intérêt pour ce service !");
    });
});

// MESSAGE DE BIENVENUE DANS LA CONSOLE
console.log("Mon portfolio fonctionne correctement !");