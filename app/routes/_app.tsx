import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { AppBar } from "~/components/AppBar";
import { ProgressBar } from "~/components/ProgressBar";
import { ToastProvider } from "~/components/Toast";

export default function AppLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // The page eases in on every navigation, except while moving around inside the kitab (selecting a line is not a new page).
  const viewKey = pathname.startsWith("/kitab") ? "/kitab" : pathname;

  // Press "/" anywhere on desktop to focus the search input or jump to /cari
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.closest("input, textarea, select") || target.isContentEditable)) return;
      e.preventDefault();
      const input = document.getElementById("global-search-input") as HTMLInputElement | null;
      if (input) {
        input.focus();
        input.select();
      } else {
        navigate("/cari");
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [navigate]);

  return (
    <ToastProvider>
      <ProgressBar />
      <AppBar />
      <main>
        <div className="view" key={viewKey}>
          <Outlet />
        </div>
      </main>
      <footer>Ketuk, pilih, bagikan. Setiap halaman punya tautannya sendiri.</footer>
    </ToastProvider>
  );
}
