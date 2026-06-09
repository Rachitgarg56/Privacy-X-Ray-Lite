import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { ShieldAlert } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-8">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <ShieldAlert className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <span className="font-bold inline-block text-base sm:text-xl whitespace-nowrap">Privacy X-Ray Lite</span>
          </Link>
        </div>
        <nav className="flex items-center space-x-4 sm:space-x-6 text-sm font-medium">
          <Link href="/assessment" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Assessment
          </Link>
          <Link href="/history" className="transition-colors hover:text-foreground/80 text-foreground/60">
            History
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
