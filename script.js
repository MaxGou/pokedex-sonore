// =========================
// VARIABLES
// =========================

let tousLesPokemon = [];

let pokemonActuel = null;

let sonActuel = null;

let serie = 0;

let record = 0;

let peutRepondre = false;


// =========================
// CHARGEMENT DU JEU
// =========================

fetch("data/pokemon.json")
    .then(response => response.json())
    .then(data => {

        tousLesPokemon = data;

        nouvelleQuestion();

    });

    // =========================
// NOUVELLE QUESTION
// =========================

function nouvelleQuestion() {


    // Autoriser une nouvelle réponse
    peutRepondre = true;

    document.getElementById("btnSon").style.display = "inline-block";


    // Choisir un Pokémon au hasard
    let hasard = Math.floor(Math.random() * tousLesPokemon.length);

    pokemonActuel = tousLesPokemon[hasard];


    console.log("Pokémon actuel :", pokemonActuel.nom);



    // Réinitialiser l'écran du Pokédex

document.getElementById("message").textContent = 
"Quel est ce Pokémon ?";


document.getElementById("solutionEcran").innerHTML = "";


document.querySelector(".screen").classList.remove(
    "correct",
    "incorrect"
);



    // Créer les réponses
    creerReponses(tousLesPokemon, pokemonActuel);



    // Jouer automatiquement le cri
    jouerCri();

}

// =========================
// JOUER LE CRI
// =========================

function jouerCri() {


    // Sécurité : aucun Pokémon chargé
    if (!pokemonActuel) {

        console.log("Aucun Pokémon sélectionné");

        return;

    }



    // Arrêter un ancien son s'il existe
    if (sonActuel) {

        sonActuel.pause();

        sonActuel.currentTime = 0;

    }



    // Créer le nouveau son
    sonActuel = new Audio(pokemonActuel.cri);



    // Jouer le son
    sonActuel.play();

}

// =========================
// CREER LES REPONSES
// =========================

function creerReponses(listePokemon, bonneReponse) {


    let choix = [];


    // Ajouter la vraie réponse
    choix.push(bonneReponse);



    // Ajouter 3 mauvaises réponses
    while (choix.length < 4) {


        let hasard = Math.floor(Math.random() * listePokemon.length);


        let proposition = listePokemon[hasard];



        // Vérifier qu'elle n'est pas déjà dans la liste
        if (!choix.includes(proposition)) {

            choix.push(proposition);

        }

    }



    // Mélanger les réponses
    choix = melanger(choix);



    // Récupérer la zone des boutons
    let zone = document.getElementById("reponses");


    // Effacer les anciens boutons
    zone.innerHTML = "";



    // Créer les nouveaux boutons
    choix.forEach(function(pokemon) {


    let bouton = document.createElement("button");


    let numeroSprite = pokemon.id.padStart(4, "0");


    bouton.innerHTML = `
        <img src="sprites/${numeroSprite}.png">
        <span>${pokemon.nom}</span>
    `;



        bouton.onclick = function() {

            verifierReponse(pokemon, bouton);

        };



        zone.appendChild(bouton);


    });

}

// =========================
// MELANGER UN TABLEAU
// =========================

function melanger(tableau) {


    return tableau.sort(() => Math.random() - 0.5);


}

// =========================
// VERIFIER LA REPONSE
// =========================

function verifierReponse(reponse, boutonClique) {


    // Empêcher plusieurs clics
    if (!peutRepondre) {

        return;

    }


    peutRepondre = false;



    let boutons = document.querySelectorAll("#reponses button");



    // Désactiver tous les boutons
    boutons.forEach(function(bouton) {

        bouton.disabled = true;

    });



    let resultat = document.getElementById("resultat");



    // Bonne réponse
    if (reponse.id === pokemonActuel.id) {



        boutonClique.classList.add("bonne");

        document.querySelector(".screen")
.classList.add("correct");

document.getElementById("btnSon").style.display = "none";


        serie++;



        

        document.getElementById("message").textContent = "✅ Bravo !";

afficherSolution();



        mettreAJourSerie();



    } 
    
    // Mauvaise réponse
    else {



        boutonClique.classList.add("mauvaise");

        document.querySelector(".screen")
.classList.add("incorrect");

document.getElementById("btnSon").style.display = "none";


        serie = 0;



        document.getElementById("message").textContent = "❌ Raté !";

afficherSolution();



        mettreAJourSerie();



        // Montrer la bonne réponse
        boutons.forEach(function(bouton) {


            if (bouton.dataset.id) {

                bouton.classList.add("bonne");

            }


        });


    }

        setTimeout(function() {

        nouvelleQuestion();

    }, 1500);

}

// =========================
// AFFICHAGE DES SERIES
// =========================

function mettreAJourSerie() {


    document.getElementById("serie").textContent = serie;



    if (serie > record) {

        record = serie;

        document.getElementById("record").textContent = record;

    }

}

// =========================
// AFFICHER LE SPRITE
// =========================

function afficherSprite() {


    let image = document.getElementById("imagePokemon");


    let numeroSprite = pokemonActuel.id.padStart(4, "0");


    image.src = "sprites/" + numeroSprite + ".png";


}

// =========================
// AFFICHER LA SOLUTION
// =========================

function afficherSolution() {


    let numeroSprite = pokemonActuel.id.padStart(4, "0");


    let zone = document.getElementById("solutionEcran");


    zone.innerHTML = `

        <div class="solution">

            <p>
            ${pokemonActuel.nom}
            </p>


            <img src="sprites/${numeroSprite}.png">


        </div>

    `;


}