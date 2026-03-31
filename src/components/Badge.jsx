// Badge.jsx
function Badge({ role }) {
  return (
    <span style={{ backgroundColor: 'blue', color: 'white', padding: '3px 8px', borderRadius: '5px' }}>
      {role}
    </span>
  );
}

export default Badge;