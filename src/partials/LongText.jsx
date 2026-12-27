import { useState } from "react";

const LONG = 400;

// Shows the first few lines of a long text, with a button for the rest.
const LongText = ({ text, clampClass = "line-clamp-4" }) => {
  const [open, setOpen] = useState(false);
  const isLong = text.length > LONG;

  return (
    <>
      <p
        className={`whitespace-pre-line break-words ${
          isLong && !open ? clampClass : ""
        }`}
      >
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-2 text-[#a59bff] hover:text-white"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
};

export default LongText;
