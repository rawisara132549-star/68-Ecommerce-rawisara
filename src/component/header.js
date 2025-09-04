function Header() {
  const headerStyle = {
    backgroundColor: 'transparent', // ไม่มีพื้นหลังที่ Header
    color: '#d81b60',
    fontSize: '28px',
    fontWeight: 'bold',
    padding: '12px 20px',
    textAlign: 'center',
    marginBottom: '12px',
    fontFamily: "'Comic Sans MS', cursive, sans-serif",
    boxShadow: '0 3px 8px rgba(0, 0, 0, 0.1)',
    borderRadius: '10px',
  };

  return (
    <h1 style={headerStyle}>Digital Business Technology</h1>
  );
}

export default Header;
