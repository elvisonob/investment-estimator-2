type ThemeToggleProps = {
  isDarkMode: boolean;
  onToggle: () => void;
};

export default function ThemeToggle({
  isDarkMode,
  onToggle,
}: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center gap-2 rounded-full border border-emerald-400 px-4 py-2 text-sm font-semibold transition-colors hover:bg-emerald-700 hover:text-white"
    >
      <span aria-hidden="true">{isDarkMode ? '☀️' : '🌙'}</span>

      {isDarkMode ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
