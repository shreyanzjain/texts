import { Link, NavLink, Outlet } from "react-router-dom";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/about", label: "about" },
  { to: "/blog", label: "blog" },
];

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    "inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium lowercase transition-colors hover:bg-muted hover:text-foreground",
    isActive ? "bg-muted text-foreground" : "text-muted-foreground",
  );
}

export function AppShell() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/70">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link to="/about" className="font-semibold tracking-tight">
            texts
          </Link>

          <nav className="flex items-center gap-1">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
        <Outlet />
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>learning</p>
          <p>shreyans jain</p>
        </div>
      </footer>
    </div>
  );
}
