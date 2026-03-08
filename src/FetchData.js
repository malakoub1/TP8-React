import { useState, useEffect } from 'react';

function FetchData() {

  // Tableau qui va stocker les articles récupérés depuis l'API
  const [posts, setPosts] = useState([]);

  // Permet de savoir si les données sont encore en train d'être récupérées
  const [loading, setLoading] = useState(true);

  // Sert à afficher un message si une erreur apparaît
  const [error, setError] = useState(null);

  useEffect(() => {

    // Requête vers l'API pour récupérer les articles
    fetch('https://jsonplaceholder.typicode.com/posts')

      .then((response) => {

        // Vérifie si la réponse du serveur est valide
        if (!response.ok) {
          throw new Error('Erreur réseau');
        }

        // Transformation de la réponse en objet JavaScript
        return response.json();
      })

      // On sauvegarde les données reçues dans le state
      .then((data) => setPosts(data))

      // Capture les erreurs possibles
      .catch((err) => setError(err.message))

      // Une fois la requête terminée on arrête l'état de chargement
      .finally(() => setLoading(false));

  }, []); // L'effet s'exécute uniquement au premier affichage du composant


  // Affichage pendant le chargement des données
  if (loading) return <p>Chargement en cours...</p>;

  // Affichage si une erreur se produit
  if (error) return <p>Erreur : {error}</p>;


  return (
    <div>

      {/* Titre de la liste */}
      <h2>Articles chargés avec fetch()</h2>

      <ul>

        {/* On affiche seulement les 5 premiers articles */}
        {posts.slice(0, 5).map((post) => (

          // Chaque élément doit avoir une clé unique
          <li key={post.id}>{post.title}</li>

        ))}

      </ul>

    </div>
  );
}

export default FetchData;