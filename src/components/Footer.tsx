"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-6 md:px-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-xs tracking-[0.3em] text-white/20 uppercase">
            TES
          </span>
          <span className="text-[10px] text-white/10">
            © {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com/tesclub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.2em] text-white/20 uppercase hover:text-white/50 transition-colors"
          >
            Instagram
          </a>
          <a
            href="mailto:info@tesclub.ge"
            className="text-[10px] tracking-[0.2em] text-white/20 uppercase hover:text-white/50 transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
