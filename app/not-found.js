import Link from "next/link"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function NotFound() {
  return (
    <div className="min-h-screen comic-page-bg text-white flex flex-col justify-between">
      <style>{`
        @keyframes cat-tilt {
          0%, 100% { transform: rotate(-4deg) translateY(0px); }
          50% { transform: rotate(4deg) translateY(-3px); }
        }
        @keyframes qmark-float-1 {
          0%, 100% { transform: translateY(0px) rotate(12deg); opacity: 1; }
          50% { transform: translateY(-5px) rotate(18deg); opacity: 0.75; }
        }
        @keyframes qmark-float-2 {
          0%, 100% { transform: translateY(0px) rotate(-14deg); opacity: 0.85; }
          50% { transform: translateY(-4px) rotate(-20deg); opacity: 1; }
        }
        .comic-cat-bob {
          transform-origin: 65px 85px;
          animation: cat-tilt 3.2s ease-in-out infinite;
        }
        .comic-q-1 {
          transform-origin: 112px 28px;
          animation: qmark-float-1 2.2s ease-in-out infinite;
        }
        .comic-q-2 {
          transform-origin: 20px 32px;
          animation: qmark-float-2 2.6s ease-in-out infinite;
        }
      `}</style>

      <Header />

      <main className="flex-grow flex items-center justify-center px-3.5 sm:px-6 pt-24 sm:pt-28 pb-10">
        <div className="comic-panel w-full max-w-xl overflow-hidden">
          {/* Top Comic Caption Bar */}
          <div className="bg-white text-black px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase tracking-wider">
            <span>PANEL 404 // ERROR</span>
            <span>? ? ?</span>
          </div>

          {/* Main Comic Panel Body */}
          <div className="p-5 sm:p-8 comic-halftone-panel bg-black text-white text-center">
            {/* 404 + Confused Cat Side-by-Side */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <div className="text-center sm:text-left">
                <span
                  className="inline-block bg-white text-black comic-font-mono text-xs font-bold uppercase px-2.5 py-0.5 mb-2"
                  style={{ border: "2px solid #ffffff" }}
                >
                  PAGE NOT FOUND
                </span>
                <h1
                  className="comic-font-display text-7xl sm:text-8xl text-white leading-none tracking-wider"
                  style={{ textShadow: "4px 4px 0px #3f3f46" }}
                >
                  404
                </h1>
              </div>

              {/* Confused Comic Cat + Question Marks */}
              <div
                className="relative flex-shrink-0 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center bg-black"
                style={{
                  border: "2.5px dashed #ffffff",
                  boxShadow: "4px 4px 0px #ffffff",
                }}
              >
                <svg
                  viewBox="0 0 140 135"
                  className="w-full h-full"
                  role="img"
                  aria-label="Kucing bingung dengan tanda tanya"
                >
                  {/* Floating Question Marks */}
                  <g className="comic-q-1">
                    <text
                      x="105"
                      y="36"
                      fill="#ffffff"
                      fontSize="30"
                      fontWeight="bold"
                      fontFamily="Bangers, cursive"
                    >
                      ?
                    </text>
                    <text
                      x="121"
                      y="54"
                      fill="#d4d4d8"
                      fontSize="19"
                      fontWeight="bold"
                      fontFamily="Bangers, cursive"
                    >
                      ?
                    </text>
                  </g>

                  <g className="comic-q-2">
                    <text
                      x="13"
                      y="38"
                      fill="#ffffff"
                      fontSize="24"
                      fontWeight="bold"
                      fontFamily="Bangers, cursive"
                    >
                      ?
                    </text>
                  </g>

                  {/* Confused Cat Illustration */}
                  <g className="comic-cat-bob">
                    {/* Body / Shoulders */}
                    <path
                      d="M 38 128 C 38 104, 92 104, 92 128 Z"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />

                    {/* Ears */}
                    <path
                      d="M 37 64 L 31 28 L 57 49 Z"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 39 58 L 36 37 L 51 49 Z"
                      fill="#000000"
                    />

                    <path
                      d="M 73 49 L 99 31 L 94 65 Z"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 79 49 L 94 39 L 91 58 Z"
                      fill="#000000"
                    />

                    {/* Head */}
                    <ellipse
                      cx="65"
                      cy="77"
                      rx="33"
                      ry="27"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="3.2"
                    />

                    {/* Forehead Stripes */}
                    <path
                      d="M 65 51 L 65 58 M 58 52 L 60 58 M 72 52 L 70 58"
                      stroke="#000000"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />

                    {/* Confused Eyebrows (o_O) */}
                    <path
                      d="M 44 63 Q 51 58 57 63"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 74 65 L 86 62"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Left Eye (Wide) */}
                    <circle
                      cx="51"
                      cy="74"
                      r="6.2"
                      fill="#000000"
                    />
                    <circle cx="53" cy="72" r="2.2" fill="#ffffff" />

                    {/* Right Eye (Smaller / Squint) */}
                    <circle
                      cx="79"
                      cy="75"
                      r="4.5"
                      fill="#000000"
                    />
                    <circle cx="80.5" cy="73.5" r="1.6" fill="#ffffff" />

                    {/* Nose */}
                    <polygon
                      points="62,81 68,81 65,85"
                      fill="#000000"
                    />

                    {/* Confused Wavy Mouth */}
                    <path
                      d="M 55 91 Q 60 87 65 91 Q 70 95 75 90"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Whiskers */}
                    <path
                      d="M 27 76 L 41 79 M 26 84 L 41 84 M 89 79 L 103 76 M 89 84 L 104 84"
                      stroke="#000000"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />

                    {/* Thinking Paw */}
                    <ellipse
                      cx="88"
                      cy="104"
                      rx="9"
                      ry="8"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="3"
                    />
                    <path
                      d="M 85 101 L 85 106 M 89 100 L 89 106"
                      stroke="#000000"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* Speech Bubble */}
            <div className="comic-speech-bubble mt-6 px-4 py-3 mx-auto max-w-md">
              <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                Meow...? Halaman yang kamu cari tidak ditemukan atau belum
                tersedia!
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="comic-btn-white w-full sm:w-auto px-6 py-3 comic-font-mono text-xs font-bold uppercase tracking-wider text-center"
              >
                ← Kembali ke Home
              </Link>
              <Link
                href="/testimonial"
                className="comic-btn-icon w-full sm:w-auto px-5 py-3 comic-font-mono text-xs font-bold uppercase tracking-wider text-center"
              >
                Testimoni →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
