import React, { useState, useEffect } from "react";

const CharacterCounter = () => {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const length = input.length;

    if (length === 0) {
      setStatus("");
    } else if (length < 10) {
      setStatus("Too short");
    } else if (length >= 10 && length <= 20) {
      setStatus("Good");
    } else {
      setStatus("Too long");
    }
  }, [input]);

  const handleChange = (e) => {
    if (e.target.value.length <= 30) {
      setInput(e.target.value);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type something..."
      />

      <p>Character Count: {input.length} / 30</p>

      {status && <p style={{ fontWeight: "bold" }}>Status: {status}</p>}
    </div>
  );
};

export default CharacterCounter;
