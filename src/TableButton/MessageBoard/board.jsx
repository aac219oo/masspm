import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

function Board() {
  const [text, setText] = useState('');
  const handleChange = (value) => setText(value);

  return (
    <div className="App">
      <ReactQuill value={text} onChange={handleChange} />
      <div>{text}</div>
    </div>
  );
}
export default Board;