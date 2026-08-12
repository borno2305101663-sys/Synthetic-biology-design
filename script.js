/* =====================================================
   SCREEN NAVIGATION
===================================================== */

function goTo(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo(0, 0);
}


/* =====================================================
   DNA PUZZLE
===================================================== */

let selectedGene = "";

function selectGene(gene) {

    selectedGene = gene;

    const slot = document.getElementById("slot-gfp");
    const message = document.getElementById("dna-message");

    if (gene === "GFP") {

        slot.innerHTML = "<small>02</small> GFP GENE";

        slot.style.color = "#00ff9d";
        slot.style.borderColor = "#00ff9d";

        message.innerText =
            "✓ GFP GENE selected — this protein can glow!";

        message.style.color = "#00ff9d";

    } else {

        slot.innerHTML = "<small>02</small> " + gene;

        slot.style.color = "#ff6b7a";
        slot.style.borderColor = "#ff4d5e";

        message.innerText =
            "Try again. The GFP gene creates the glow.";

        message.style.color = "#ff6b7a";
    }
}


/* =====================================================
   CHECK DNA
===================================================== */

function checkDNA() {

    if (selectedGene === "GFP") {

        document.getElementById("dna-message").innerText =
            "✓ DNA sequence correct!";

        document.getElementById("dna-message").style.color =
            "#00ff9d";

        setTimeout(() => {
            goTo("crispr");
        }, 900);

    } else {

        goTo("error");
    }
}


/* =====================================================
   AUTO SIMULATION
===================================================== */

let simulationStarted = false;

function startSimulation() {

    if (simulationStarted) return;

    simulationStarted = true;

    setTimeout(() => {
        goTo("success");
    }, 3500);
}


/* =====================================================
   WHEN SIMULATION SCREEN OPENS
===================================================== */

const observer = new MutationObserver(() => {

    const simulation = document.getElementById("simulation");

    if (
        simulation &&
        simulation.classList.contains("active")
    ) {
        startSimulation();
    }

});

observer.observe(document.body, {
    attributes: true,
    subtree: true,
    attributeFilter: ["class"]
});