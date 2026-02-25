export default function Navbar() {
  return (
    <nav className="border-b border-[#203153] bg-[#081736]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 h-[96px] flex justify-between items-center">
        <h1 className="text-lg md:text-xl leading-none font-bold tracking-tight text-[#37dd78]">
          Smart Food Analyzer
        </h1>

        <div className="flex gap-4 md:gap-6 text-base leading-none text-[#c9d5e8]">
          <button className="hover:text-white transition-colors">Upload</button>
          <button className="hover:text-white transition-colors">History</button>
          <button className="hover:text-white transition-colors">About</button>
        </div>
      </div>
    </nav>
  );
}
