import logo from '../assets/investment-calculator-logo.png';

export default function Header() {
  return (
    <header className="text-center my-12 mx-auto">
      <img
        className="inline w-20 h-20 bg-transparent object-contain "
        src={logo}
        alt="Logo showing a money bag"
      />
      <h1 className="font-bold text-2xl">Investment Calculator</h1>
    </header>
  );
}
