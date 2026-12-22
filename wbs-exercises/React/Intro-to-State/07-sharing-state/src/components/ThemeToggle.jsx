/* -----------------------------------------
 * Toggle theme state in the parent
 * ---------------------------------------*/
const ThemeToggle = ({ theme, setTheme }) => {
  const handleToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      onClick={handleToggle}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      Switch to {theme === 'light' ? 'dark' : 'light'} mode
    </button>
  );
};

export default ThemeToggle;
