import { useState } from 'react';
import BoardList from './BoardList.jsx';
import './Boards.css';

const BoardsSection = () => {
  // Temporary mock data
  const [boardsData] = useState([
    {
      board_id: 1,
      title: 'Daily Inspiration',
      owner: 'Emma',
    },
    {
      board_id: 2,
      title: 'Programming Jokes',
      owner: 'Anna',
    },
    {
      board_id: 3,
      title: 'Positive Thoughts',
      owner: 'Sarah',
    },
  ]);

  return (
    <section className="boards-section">
      <h2>Boards</h2>

      <BoardList boardsData={boardsData} />
    </section>
  );
};

export default BoardsSection;