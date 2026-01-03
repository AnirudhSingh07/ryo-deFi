import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-foreground/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full" />
            RYO
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            <Link href="#about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#protocol" className="hover:text-primary transition-colors">
              Protocol
            </Link>
            <Link href="#governance" className="hover:text-primary transition-colors">
              Governance
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] hidden lg:block text-muted-foreground/60">
            ZK-POWERED INTEROP
          </span>
          <Button
            variant="outline"
            className="border-foreground hover:bg-foreground hover:text-background transition-all bg-transparent"
          >
            Enter Protocol
          </Button>
        </div>
      </div>
    </nav>
  )
}
