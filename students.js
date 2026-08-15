// On récupère le formulaire et le tableau une seule fois
const formEtudiant = document.getElementById("form-etudiant");
const listeEtudiants = document.getElementById("liste-etudiants");

formEtudiant.addEventListener("submit", function (e) {
  e.preventDefault();

  // Récupération des valeurs saisies
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const sexe = document.getElementById("sexe").value;
  const classe = document.getElementById("classe").value.trim();

  // Vérification simple : tous les champs doivent être remplis
  if (!nom || !prenom || !sexe || !classe) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  // Ajout de l'étudiant dans le tableau
  ajouterEtudiantDansTableau({ nom, prenom, sexe, classe });

  // Réinitialisation du formulaire après ajout
  formEtudiant.reset();
});

function ajouterEtudiantDansTableau(etudiant) {
  const ligne = document.createElement("tr");

  ligne.innerHTML = `
    <td>${etudiant.nom}</td>
    <td>${etudiant.prenom}</td>
    <td>${etudiant.sexe === "M" ? "Masculin" : "Féminin"}</td>
    <td>${etudiant.classe}</td>
  `;

  listeEtudiants.appendChild(ligne);
}