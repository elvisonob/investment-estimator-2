type LabelProps = {
  children: React.ReactNode;
  htmlFor: string;
};

export default function Label({ children, htmlFor }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="block mb-2 font-roboto text-xs font-bold uppercase"
    >
      {children}
    </label>
  );
}
