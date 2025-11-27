import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  // --- helpers ----------------------------------------------------
  const getWordCount = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const toSentenceCase = (str) => {
    const lower = str.toLowerCase();
    // Capitalize first letter of string and after . ! ?
    return lower.replace(/(^\s*[a-z])|([.!?]\s*[a-z])/g, (match) =>
      match.toUpperCase()
    );
  };

  const toCapitalizedCase = (str) =>
    str
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  // Simple title case (same as capitalized for now)
  const toTitleCase = (str) => toCapitalizedCase(str);

  const toAlternatingCase = (str) => {
    let result = "";
    let makeUpper = true;

    for (const ch of str.toLowerCase()) {
      if (/[a-z]/i.test(ch)) {
        result += makeUpper ? ch.toUpperCase() : ch.toLowerCase();
        makeUpper = !makeUpper;
      } else {
        result += ch;
      }
    }
    return result;
  };

  const toInverseCase = (str) =>
    str
      .split("")
      .map((ch) => {
        if (ch === ch.toLowerCase()) return ch.toUpperCase();
        return ch.toLowerCase();
      })
      .join("");

  // --- handlers ---------------------------------------------------
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleUpperClick = () => {
    setText((t) => t.toUpperCase());
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleLowClick = () => {
    setText((t) => t.toLowerCase());
    props.showAlert("Converted to Lowercase!", "success"); 
  };

  const handleCapClick = () => {
    setText((t) => toCapitalizedCase(t));
    props.showAlert("Converted to Capitalized Case!", "success");
  };

  const handleSentenceClick = () => {
    setText((t) => toSentenceCase(t));
    props.showAlert("Converted to Sentence case!", "success");
  };

  const handleTitleClick = () => {
    setText((t) => toTitleCase(t));
    props.showAlert("Converted to Title Case!", "success");
  };

  const handleAlternatingClick = () => {
    setText((t) => toAlternatingCase(t));
    props.showAlert("Converted to Alternating Case!", "success");
  };

  const handleInverseClick = () => {
    setText((t) => toInverseCase(t));
    props.showAlert("Converted to Inverse Case!", "success");
  };

  const handleClearClick = () => {
    setText("");
    props.showAlert("Text cleared!", "success");
  };

  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      // alert("Text copied to clipboard!");
      props.showAlert("Text copied to clipboard!", "success");
    } catch (err) {
      console.error("Failed to copy: ", err);
      // alert("Could not copy text (clipboard not available).");
      props.showAlert("Could not copy text (clipboard not available).", "danger");
    }
  };

  // --- derived values ---------------------------------------------
  const wordCount = getWordCount(text);
  const charCount = text.length;
  const minutesRead = 0.008 * wordCount;

  // --- render -----------------------------------------------------
  return (
    <>
      <div className="container my-3" style={{color:props.mode==='dark'?'white':'black'}}>
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea 
            style={{backgroundColor:props.mode==='dark'?'#636566ff':'white', color:props.mode==='dark'?'white':'black'}}
            value={text}
            onChange={handleOnChange}
            className="form-control"
            id="myBox"
            rows="8"
            placeholder=""
          ></textarea>
        </div>

        <button onClick={handleUpperClick} className="btn btn-primary mx-2 my-1">
          UPPER CASE
        </button>
        <button onClick={handleLowClick} className="btn btn-primary mx-2 my-1">
          lower case
        </button>
        <button onClick={handleCapClick} className="btn btn-primary mx-2 my-1">
          Capitalized Case
        </button>
        <button onClick={handleSentenceClick} className="btn btn-primary mx-2 my-1">
          Sentence case
        </button>
        <button onClick={handleTitleClick} className="btn btn-primary mx-2 my-1">
          Title Case
        </button>
        <button
          onClick={handleAlternatingClick}
          className="btn btn-primary mx-2 my-1"
        >
          aLtErNaTiNg cAsE
        </button>
        <button onClick={handleInverseClick} className="btn btn-primary mx-2 my-1">
          InVeRsE cAsE
        </button>
        <button onClick={handleCopyClick} className="btn btn-secondary mx-2 my-1">
          Copy
        </button>
        <button onClick={handleClearClick} className="btn btn-danger mx-2 my-1">
          Clear
        </button>
      </div>

      <div className="container my-3" style={{color:props.mode==='dark'?'white':'black'}}>
        <h2>Your Text Summary</h2>
        <p>
          {wordCount} words and {charCount} characters
        </p>
        <p>{minutesRead.toFixed(3)} Minutes read</p>

        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Enter something to preview it here"}</p>
      </div>
    </>
  );
}
