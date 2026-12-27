import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import NavLinks from "./NavLinks";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="text-3xl text-zinc-400 ri-menu-line"
      ></button>

      {open && (
        <div className="fixed inset-0 z-[200]">
          <div
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70"
          ></div>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute right-0 top-0 h-full w-[75%] max-w-[320px] bg-[#1F1E24] p-6 overflow-y-auto"
          >
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 text-3xl text-zinc-400 ri-close-line"
            ></button>
            {/* Also closes when tapping the link for the page you are on */}
            <div onClick={(e) => e.target.closest("a") && setOpen(false)}>
              <NavLinks />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
