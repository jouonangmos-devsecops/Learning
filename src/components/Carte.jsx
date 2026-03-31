// Carte.jsx
import Badge from './Badge';

function Carte({ nom, age, role }) {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
      <h2>{nom} <Badge role={role} /></h2>
      <p>Âge : {age} ans</p>
    </div>
  );
}

export default Carte;