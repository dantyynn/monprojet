const API = "http://localhost:3000/api/medecins";

// AJOUTER
function ajouterMedecin() {
 console.log("Bouton ajouter cliqué");
  const body = {
    nom: document.getElementById("nom").value,
    prenom: document.getElementById("prenom").value,
    specialite: document.getElementById("specialite").value,
    telephone: document.getElementById("telephone").value,
    email: document.getElementById("email").value,
  };

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })
  .then(res => res.json())
  .then(data =>{
     alert("Médecin ajouté avec ID " + data.id);

     document.getElementById("nom").value = "";
     document.getElementById("prenom").value = "";
     document.getElementById("specialite").value = "";
     document.getElementById("telephone").value = "";
     document.getElementById("email").value = "";
     document.getElementById("motdepasse").value = "";
    })
  .catch(err => console.error(err));
}

// MODIFIER
function modifierMedecin() {
  const id = document.getElementById("modId").value;
  const body = {
    nom: document.getElementById("modNom").value,
    prenom: document.getElementById("modPrenom").value,
    specialite: document.getElementById("modSpecialite").value,
    telephone: document.getElementById("modTelephone").value,
    email: document.getElementById("modEmail").value,
  };

  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })
  .then(res => res.json())
  .then(data =>{
    alert(data.message);

     document.getElementById("modId").value = "";
     document.getElementById("modNom").value = "";
     document.getElementById("modPrenom").value = "";
     document.getElementById("modSpecialite").value = "";
     document.getElementById("modTelephone").value = "";
     document.getElementById("modEmail").value = "";
    
    })
  .catch(err => console.error(err));
 }

// RECHERCHER PAR ID
function chercherMedecin() {
  const id = document.getElementById("searchId").value;
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(med => {
      const resultatDiv = document.getElementById("resultat");
      if (med.message) {
        resultatDiv.innerHTML = `<p style="color:red;">${med.message}</p>`;
      } else {
        // Tableau pour un seul médecin
        resultatDiv.innerHTML = `<table>
                                    <thead>
                                      <tr>
                                        <th>ID</th>
                                        <th>Nom</th>
                                        <th>Prénom</th>
                                        <th>Spécialité</th>
                                        <th>Téléphone</th>
                                        <th>Email</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>${med.id_medecin}</td>
                                        <td>${med.nom}</td>
                                        <td>${med.prenom}</td>
                                        <td>${med.specialite}</td>
                                        <td>${med.telephone}</td>
                                        <td>${med.email}</td>
                                      </tr>
                                    </tbody>
                                  </table>`;
      }
    })
    .catch(err => console.error(err));
}


// LISTER
function listerMedecins() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const listeDiv = document.getElementById("liste");
      // Créer un tableau HTML
      let html = `<table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Spécialité</th>
                        <th>Téléphone</th>
                        <th>Email</th>
                      </tr>
                    </thead>
                    <tbody>`;
      data.forEach(med => {
        html += `<tr>
                   <td>${med.id_medecin}</td>
                   <td>${med.nom}</td>
                   <td>${med.prenom}</td>
                   <td>${med.specialite}</td>
                   <td>${med.telephone}</td>
                   <td>${med.email}</td>
                 </tr>`;
      });
      html += `</tbody></table>`;
      listeDiv.innerHTML = html;
    })
    .catch(err => console.error(err));
}

