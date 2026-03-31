import { useState, useEffect } from 'react';
import './FormulaireEtudiant.css';

function FormulaireEtudiant({ onSoumettre, etudiantAModifier, onAnnuler }) {
  const [nom, setNom] = useState('');
  const [age, setAge] = useState('');
  const [filiere, setFiliere] = useState('');

  useEffect(() => {
    if (etudiantAModifier) {
      setNom(etudiantAModifier.nom);
      setAge(etudiantAModifier.age);
      setFiliere(etudiantAModifier.filiere);
    } else {
      setNom(''); setAge(''); setFiliere('');
    }
  }, [etudiantAModifier]);

  const handleSoumettre = (e) => {
    e.preventDefault();
    if (!nom || !age || !filiere) return alert('Remplissez tous les champs !');

    const etudiant = etudiantAModifier
      ? { id: etudiantAModifier.id, nom, age: Number(age), filiere }
      : { nom, age: Number(age), filiere };

    onSoumettre(etudiant);
    setNom(''); setAge(''); setFiliere('');
  };

  return (
    <div className="formulaire-container">
      <h2 className="formulaire-titre">
        <i className={`fas ${etudiantAModifier ? 'fa-pen' : 'fa-user-plus'}`}></i>
        {etudiantAModifier ? ' Modifier' : ' Ajouter un étudiant'}
      </h2>

      <form onSubmit={handleSoumettre}>
        <div className="champ">
          <label><i className="fas fa-user"></i> Nom</label>
          <input
            type="text"
            placeholder="Ex: Alice Martin"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </div>

        <div className="champ">
          <label><i className="fas fa-cake-candles"></i> Âge</label>
          <input
            type="number"
            placeholder="Ex: 21"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="champ">
          <label><i className="fas fa-book"></i> Filière</label>
          <input
            type="text"
            placeholder="Ex: Informatique"
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
          />
        </div>

        <div className="formulaire-actions">
          <button type="submit" className="btn-submit">
            <i className={`fas ${etudiantAModifier ? 'fa-floppy-disk' : 'fa-plus'}`}></i>
            {etudiantAModifier ? ' Enregistrer' : ' Ajouter'}
          </button>
          {etudiantAModifier && (
            <button type="button" className="btn-annuler" onClick={onAnnuler}>
              <i className="fas fa-xmark"></i> Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormulaireEtudiant;