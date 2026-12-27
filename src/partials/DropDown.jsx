// Options can be plain strings, or { value, label } when the two differ.
const DropDown = ({ title, value, options, func }) => {
  return (
    <div className="select">
      <select
        aria-label={title}
        value={value}
        onChange={(e) => func(e.target.value)}
      >
        {options.map((option) => {
          const { value, label } =
            typeof option === "string"
              ? { value: option, label: option.replaceAll("_", " ") }
              : option;
          return (
            <option key={value} value={value}>
              {label.toUpperCase()}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default DropDown;
