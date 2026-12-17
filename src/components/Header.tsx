export default function Header() {
  return (
    <header className="flex items-center justify-center gap-3 my-6">
      <svg
        viewBox="0 0 64 64"
        className="w-14 h-14 md:w-20 md:h-20 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M23 14 L17 5 Q22 1 28 5 Q32 0 37 5 Q43 1 47 5 L41 14 Z"
          fill="#34d399"
        />
        <path
          d="M23 17 Q5 31 5 46 Q5 61 32 61 Q59 61 59 46 Q59 31 41 17 Z"
          fill="#34d399"
        />
        <text
          x="32"
          y="51"
          textAnchor="middle"
          fontSize="38"
          fontWeight="bold"
          fill="#10251d"
        >
          £
        </text>
      </svg>

      <h1 className="font-bold text-2xl md:text-4xl">Investment Calculator</h1>
    </header>
  );
}
