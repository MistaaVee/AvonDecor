import Link from "next/link";
import { Menu, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-primary">
            AVON DECOR
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/interiors" className="hover:text-accent transition-colors">Interiors</Link>
            <Link href="/laser-fabrication" className="hover:text-accent transition-colors">Laser & Fab</Link>
            <Link href="/3d-printing" className="hover:text-accent transition-colors">3D Printing</Link>
            <Link href="/custom-projects" className="hover:text-accent transition-colors">Custom Projects</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-primary/5 rounded-full transition-colors" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="md:hidden p-2 hover:bg-primary/5 rounded-full transition-colors" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/custom-projects" className="hidden md:inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
