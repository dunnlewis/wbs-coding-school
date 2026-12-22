/* -----------------------------------------
 * Text that visually adapts to theme
 * ---------------------------------------*/
const ThemedQuote = ({ theme }) => {
  return (
    <blockquote
      className={`italic border-l-4 pl-4 ${
        theme === 'dark'
          ? 'border-yellow-400 text-yellow-100'
          : 'border-yellow-500 text-yellow-800'
      }`}
    >
      “Design is intelligence made visible.”
    </blockquote>
  );
};

export default ThemedQuote;
