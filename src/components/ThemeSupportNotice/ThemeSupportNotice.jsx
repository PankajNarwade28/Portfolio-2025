import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import "./ThemeSupportNotice.css";

const NOTICE_COOKIE = "portfolio-theme-notice";

export default function ThemeSupportNotice() {
  const dialogRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const hasSeenNotice = document.cookie
      .split("; ")
      .some((cookie) => cookie.startsWith(`${NOTICE_COOKIE}=`));

    if (!hasSeenNotice && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  const chooseTheme = (selectedTheme) => {
    if (theme !== selectedTheme) {
      toggleTheme();
    }

    const secureAttribute =
      window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${NOTICE_COOKIE}=acknowledged; Max-Age=31536000; Path=/; SameSite=Lax${secureAttribute}`;
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="theme-support-notice"
      aria-labelledby="theme-support-title"
      aria-describedby="theme-support-description"
      onCancel={(event) => event.preventDefault()}
    >
      <div className="theme-support-notice__content">
        <span className="theme-support-notice__eyebrow">A quick note</span>
        <h2 id="theme-support-title">Choose your preferred theme</h2>
        <p id="theme-support-description">
          This site supports both light and dark themes. Choose one to apply it
          now; you can switch themes again at any time.
        </p>
        <div className="theme-support-notice__choices">
          <Button
            type="button"
            variant={theme === "light" ? "default" : "outline"}
            onClick={() => chooseTheme("light")}
            autoFocus={theme === "light"}
          >
            <Sun aria-hidden="true" />
            Light
          </Button>
          <Button
            type="button"
            variant={theme === "dark" ? "default" : "outline"}
            onClick={() => chooseTheme("dark")}
            autoFocus={theme === "dark"}
          >
            <Moon aria-hidden="true" />
            Dark
          </Button>
        </div>
      </div>
    </dialog>
  );
}
