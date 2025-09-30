// Ceci est un script JavaScript non minifié et non différé.
// Il exécute une boucle 'lourde' au chargement pour simuler un blocage
// du thread principal, ce qui impactera le First Input Delay (FID).

document.addEventListener('DOMContentLoaded', function() {
    console.log("Le DOM est chargé. Début de la 'tâche lourde'.");

    // Simuler une tâche de calcul coûteuse qui bloque le thread principal (mauvaise pratique)
    let startTime = new Date().getTime();
    let delay = 300; // Simule un délai de 300ms, impactant le FID
    
    // Boucle inutilement longue pour bloquer le navigateur
    for (let i = 0; i < 100000000; i++) {
        let x = Math.sin(i) * Math.cos(i);
    }
    
    let endTime = new Date().getTime();
    let executionTime = endTime - startTime;
    console.log(`Tâche lourde terminée en ${executionTime} ms.`);

    // Logique simple pour l'utilisateur
    const button = document.getElementById('actionButton');
    const message = document.getElementById('message');

    button.addEventListener('click', function() {
        message.textContent = 'Action JS exécutée ! La performance, c\'est aussi la réactivité !';
    });
});