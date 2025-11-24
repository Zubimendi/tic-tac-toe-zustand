function Square({ value, onClick }) {
  const occupied = value === 'X' || value === 'O';
  return (
    <button className={`square ${value?.toLowerCase()}`} 
            disabled={occupied} 
            onClick={onClick}>
      {occupied ? value : ''}   {/* show X or O, or blank */}
    </button>
  );
}

export default Square