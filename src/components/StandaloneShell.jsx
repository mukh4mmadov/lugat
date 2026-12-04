import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function StandaloneShell() {
  const theme = useSelector((state) => state.progress.theme);
  return (
    <main className={theme === "dark" ? "dark" : undefined}>
      <Outlet />
    </main>
  );
}
