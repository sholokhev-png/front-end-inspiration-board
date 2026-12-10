const Board = ({ board }) => {
  return (
    <div className="board-item">
      <h3>{board.title}</h3>
      <p>Created by {board.owner}</p>
    </div>
  );
};

export default Board;