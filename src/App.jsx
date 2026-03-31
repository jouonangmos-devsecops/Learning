import { useState } from 'react';
import FormulaireEtudiant from './components/FormulaireEtudiant';
import ListeEtudiants from './components/ListeEtudiants';
import './App.css';

const etudiantsInitiaux = [
  { id: 1, nom: 'Alice', age: 22, filiere: 'Informatique' },
  { id: 2, nom: 'Bob', age: 19, filiere: 'Mathématiques' },
  { id: 3, nom: 'Clara', age: 25, filiere: 'Physique' },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [recherche, setRecherche] = useState('');

  const ajouterEtudiant = (nouvelEtudiant) => {
    setEtudiants([...etudiants, { id: Date.now(), ...nouvelEtudiant }]);
  };

  const modifierEtudiant = (etudiantModifie) => {
    setEtudiants(
      etudiants.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e))
    );
    setEtudiantAModifier(null);
  };

  const supprimerEtudiant = (id) => {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  };

  const etudiantsFiltres = etudiants.filter(
    (e) =>
      e.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1 className="app-titre">
        <i className="fas fa-graduation-cap"></i> Gestion des Étudiants
      </h1>

      <div className="layout">
        {/* Colonne gauche : Formulaire */}
        <div className="colonne-gauche">
          <FormulaireEtudiant
            onSoumettre={etudiantAModifier ? modifierEtudiant : ajouterEtudiant}
            etudiantAModifier={etudiantAModifier}
            onAnnuler={() => setEtudiantAModifier(null)}
          />
        </div>

        {/* Colonne droite : Recherche + Liste */}
        <div className="colonne-droite">
          <div className="barre-recherche">
            <i className="fas fa-search icone-recherche"></i>
            <input
              type="text"
              placeholder="Rechercher par nom ou filière..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
            {recherche && (
              <button className="btn-clear" onClick={() => setRecherche('')}>
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          <ListeEtudiants
            etudiants={etudiantsFiltres}
            recherche={recherche}
            onSupprimer={supprimerEtudiant}
            onModifier={setEtudiantAModifier}
          />
        </div>
      </div>
    </div>
  );
}

export default App;