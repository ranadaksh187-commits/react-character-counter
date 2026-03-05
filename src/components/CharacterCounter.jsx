import { useState, useEffect } from "react";

const MAX_LIMIT = 200;

function CharacterCounter() {

  const [text, setText] = useState(
    localStorage.getItem("draft") || ""
  );

  const charCount = text.length;

  const wordCount =
    text.trim() === ""
      ? 0
      : text.trim().split(/\s+/).length;

  const remaining = MAX_LIMIT - charCount;

  const percentage = Math.min(
    (charCount / MAX_LIMIT) * 100,
    100
  );

  useEffect(() => {
    localStorage.setItem("draft", text);
  }, [text]);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const clearText = () => {
    setText("");
    localStorage.removeItem("draft");
  };

  return (
    <div className="container">

      <h1>Live Character Counter</h1>

      <textarea
        placeholder="Start typing here..."
        value={text}
        onChange={handleChange}
      />

      <div className="stats">

        <p>Characters: {charCount}</p>

        <p>Words: {wordCount}</p>

        <p>Remaining: {remaining}</p>

      </div>

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      {charCount > MAX_LIMIT && (
        <p className="error">
          Character limit exceeded!
        </p>
      )}

      <button
        className="clear-btn"
        onClick={clearText}
      >
        Reset Text
      </button>

    </div>
  );
}

export default CharacterCounter;