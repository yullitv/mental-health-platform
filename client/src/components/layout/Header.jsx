import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useCurrentUser } from "../../context/CurrentUserContext";

const ROLE_LABELS = {
  CLIENT: "Клієнт",
  SPECIALIST: "Спеціаліст",
  ADMIN: "Адміністратор",
};

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();
  const { dbUser } = useCurrentUser();

  const fullName =
    [dbUser?.firstName, dbUser?.lastName].filter(Boolean).join(" ") ||
    user?.fullName ||
    user?.primaryEmailAddress?.emailAddress ||
    "";
  const roleLabel = ROLE_LABELS[dbUser?.role];

  return (
    <header className="p-4 w-full flex justify-between items-center bg-surface border-b border-border absolute top-0">
      <Link to="/" className="flex items-center gap-2">
        <svg width="26" height="29" viewBox="0 0 100 112" fill="none">
          <ellipse cx="50" cy="88" rx="34" ry="17" transform="rotate(-6 50 88)" fill="#5A4CC0" />
          <ellipse cx="48" cy="64" rx="26" ry="14" transform="rotate(8 48 64)" fill="#6C5DD3" stroke="white" strokeWidth="3.5" />
          <ellipse cx="51" cy="44" rx="18" ry="10" transform="rotate(-8 51 44)" fill="#8B7EDB" stroke="white" strokeWidth="3.5" />
          <ellipse cx="49" cy="27" rx="13" ry="10" transform="rotate(10 49 27)" fill="#E2A24C" stroke="white" strokeWidth="3.5" />
        </svg>
        <span className="font-extrabold text-xl text-ink tracking-tight">Опора</span>
      </Link>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Увімкнути світлу тему" : "Увімкнути темну тему"
          }
          title={
            theme === "dark" ? "Увімкнути світлу тему" : "Увімкнути темну тему"
          }
          className="w-9 h-9 flex items-center justify-center rounded-full border border-border bg-canvas text-ink hover:bg-primary-soft hover:text-primary transition"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <SignedOut>
          <Link
            to="/login"
            className="text-sm font-semibold text-ink px-4 py-2 rounded-xl border border-border hover:border-primary hover:text-primary transition"
          >
            Увійти
          </Link>
        </SignedOut>
        <SignedIn>
          {fullName && (
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-semibold text-ink max-w-[200px] truncate">
                {fullName}
              </span>
              {roleLabel && (
                <span className="text-xs text-muted">{roleLabel}</span>
              )}
            </div>
          )}
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </header>
  );
};

export default Header;
