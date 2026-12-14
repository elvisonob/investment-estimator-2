type LabelProps = {
  children: React.ReactNode;
  htmlFor: string;
};

export default function Label({ children, htmlFor }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="block mb-1 font-roboto text-[0.5rem] font-bold uppercase"
    >
      {children}
    </label>
  );
}
