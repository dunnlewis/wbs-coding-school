/* -----------------------------------------
 * Applies a theme-specific style
 * ---------------------------------------*/
const ThemeBox = ({ theme }) => {
  const isDark = theme === 'dark';
  const boxStyles = isDark
    ? 'bg-gray-800 text-white'
    : 'bg-gray-100 text-gray-900';

  return (
    <div className={`p-4 rounded shadow ${boxStyles}`}>
      <p>
        This box is in <strong>{theme}</strong> mode.
      </p>
    </div>
  );
};

export default ThemeBox;
