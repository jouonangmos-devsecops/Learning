function CarteEtudiant({ etudiant, onSupprimer, onModifier }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '10px',
      background: 'white',
    }}>
      <div>
        <strong style={{ fontSize: '1.1rem' }}>{etudiant.nom}</strong>
        <p style={{ margin: '4px 0', color: '#555' }}>
          🎂 {etudiant.age} ans &nbsp;|&nbsp; 📚 {etudiant.filiere}
        </p>
      </div>
      <div>
        <button
          onClick={() => onModifier(etudiant)}
          style={{ background: '#2196F3', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '5px', cursor: 'pointer', marginRight: '8px' }}
        >
          ✏️ Modifier
        </button>
        <button
          onClick={() => onSupprimer(etudiant.id)}
          style={{ background: '#f44336', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '5px', cursor: 'pointer' }}
        >
          🗑️ Supprimer
        </button>
      </div>
    </div>
  );
}

export default CarteEtudiant;