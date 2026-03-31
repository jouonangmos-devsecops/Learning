import CarteEtudiant from './CarteEtudiant';

function ListeEtudiants({ etudiants, onSupprimer, onModifier }) {
  if (etudiants.length === 0) {
    return <p style={{ textAlign: 'center', color: '#888' }}>Aucun étudiant enregistré.</p>;
  }

  return (
    <div>
      <h2>📋 Liste des étudiants ({etudiants.length})</h2>
      {etudiants.map((etudiant) => (
        <CarteEtudiant
          key={etudiant.id}
          etudiant={etudiant}
          onSupprimer={onSupprimer}
          onModifier={onModifier}
        />
      ))}
    </div>
  );
}

export default ListeEtudiants;