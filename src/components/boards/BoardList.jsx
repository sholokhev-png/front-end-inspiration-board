import Board from './Board.jsx';

const BoardList = ({ boardsData }) => {
  return (
    <div className="board-list">
      {boardsData.map((board) => (
        <Board
          key={board.board_id}
          board={board}
        />
      ))}
    </div>
  );
};

export default BoardList;