type LabelProps = {
  children: React.ReactNode;
  htmlFor: string;
};

export default function Label({ children, htmlFor }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="block mb-2 text-sm font-semibold text-emerald-900 dark:text-emerald-100"
    >
      {children}
    </label>
  );
}
