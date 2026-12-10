import { useState } from 'react';

const NewBoardForm = ({ createNewBoard }) => {
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    createNewBoard(title, owner);

    // Clear form fields
    setTitle('');
    setOwner('');
  };

  return (
    <form className="board-form" onSubmit={handleSubmit}>
      <h2>Create New Board</h2>

      <label htmlFor="board-title">Title</label>
      <input
        id="board-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter board title"
      />

      <label htmlFor="board-owner">Owner</label>
      <input
        id="board-owner"
        type="text"
        value={owner}
        onChange={(event) => setOwner(event.target.value)}
        placeholder="Enter your name"
      />

      <button type="submit">Create Board</button>
    </form>
  );
};

export default NewBoardForm;