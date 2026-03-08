import { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosData() {

  // Stocke la liste des utilisateurs récupérés depuis l'API
  const [users, setUsers] = useState([]);

  // Indique si les données sont encore en train de charger
  const [loading, setLoading] = useState(true);

  // Contient le message d'erreur si la requête échoue
  const [error, setError] = useState(null);

  useEffect(() => {

    // Envoi d'une requête HTTP avec axios pour récupérer les utilisateurs
    axios
      .get('https://jsonplaceholder.typicode.com/users')

      // Si la requête réussit, on enregistre les données reçues
      .then((response) => setUsers(response.data))

      // Si une erreur apparaît, on la sauvegarde dans le state
      .catch((err) => setError(err.message))

      // Cette partie s'exécute à la fin de la requête (succès ou erreur)
      .finally(() => setLoading(false));

  }, []); // L'effet s'exécute une seule fois quand le composant est affiché


  // Affichage temporaire pendant le chargement des données
  if (loading) return <p>Chargement en cours...</p>;

  // Affichage du message d'erreur si la requête échoue
  if (error) return <p>Erreur : {error}</p>;


  return (
    <div>

      {/* Titre de la section */}
      <h2>Utilisateurs chargés avec axios</h2>

      <ul>

        {/* Parcours du tableau users pour afficher chaque utilisateur */}
        {users.map((user) => (

          // key permet à React d'identifier chaque élément de la liste
          <li key={user.id}>
            {user.name} – {user.email}
          </li>

        ))}

      </ul>

    </div>
  );
}

export default AxiosData;