export default function UploadBox({ onAnalyze }) {
  return (
    <div className="bg-[#182842] rounded-3xl p-6 md:p-8 text-white shadow-[0_16px_28px_rgba(0,0,0,0.28)]">
      <h2 className="text-lg leading-none text-center font-semibold mb-6">
        Upload Label Image
      </h2>

      <div className="border-2 border-dashed border-[#526a8f] rounded-2xl p-6 md:p-8 text-center">
        <p className="text-base leading-tight text-[#ccd8e8] mb-6">
          Drag &amp; drop or click to upload
        </p>
        <button
          onClick={onAnalyze}
          className="px-8 md:px-10 h-12 md:h-14 rounded-xl bg-[#18b457] hover:bg-[#15a64f] transition-colors text-base leading-none font-semibold text-[#e9fff1]"
        >
          Upload Image
        </button>
      </div>

      <p className="text-base leading-none text-[#96aac8] text-center mt-5">
        JPG / PNG supported
      </p>
    </div>
  );
}
