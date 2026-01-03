import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Button } from "@/components/ui/button"
import { ArrowRight, RefreshCw, Wallet, CreditCard, Repeat, Zap } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-background">
      <Navbar />
      <Hero />

      {/* What is RYO Section */}
      <section id="about" className="py-24 border-b border-foreground/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-primary text-xs font-bold uppercase tracking-[0.3em]">The Protocol</span>
                <h2 className="text-5xl font-black leading-[0.9]">PRECISION DEFI LENDING</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                RYO introduces a new paradigm of credit-based lending. By leveraging Zero-Knowledge proofs, users can
                establish a credit reputation without exposing sensitive wallet history or identity data.
              </p>

              <div className="p-6 border-l-2 border-primary bg-primary/5 space-y-4">
                <h4 className="font-black text-sm tracking-widest">PRIVATE CREDIT REPUTATION</h4>
                <p className="text-sm text-muted-foreground">
                  Your "RYO Score" is generated locally and proven via ZK-circuits. Lenders see your reliability, not
                  your transactions.
                </p>
              </div>

              <div className="pt-4">
                <Button
                  variant="link"
                  className="p-0 h-auto text-foreground font-bold uppercase tracking-widest hover:text-primary transition-all group"
                >
                  Learn about ZK-Credit{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="aspect-[4/5] bg-muted flex items-center justify-center border border-foreground/5 relative overflow-hidden">
                  <div className="absolute top-4 left-4 text-[10px] font-mono opacity-40">STEP // 01</div>
                  <div className="text-center p-8 space-y-6">
                    <div className="w-16 h-16 bg-foreground flex items-center justify-center mx-auto">
                      <Wallet className="w-8 h-8 text-background" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-black text-sm tracking-widest">COLLATERALIZE</h4>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Deposit assets securely
                      </p>
                    </div>
                  </div>
                </div>
                <div className="aspect-[4/5] bg-primary flex items-center justify-center border border-foreground/5 relative overflow-hidden">
                  <div className="absolute top-4 left-4 text-[10px] font-mono text-background/40">STEP // 02</div>
                  <div className="text-center p-8 space-y-6 text-background">
                    <div className="w-16 h-16 bg-background flex items-center justify-center mx-auto">
                      <CreditCard className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-black text-sm tracking-widest">MINT CREDIT</h4>
                      <p className="text-[10px] uppercase tracking-widest text-background/60">
                        Borrow against reputation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background overflow-hidden border-b border-foreground/5">
        <div className="container mx-auto px-6 text-center space-y-16">
          <div className="space-y-4">
            <span className="text-primary text-xs font-bold uppercase tracking-[0.3em]">Operational Flow</span>
            <h2 className="text-5xl font-black">THE RYO LIFECYCLE</h2>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-foreground/10 hidden lg:block -translate-y-1/2 z-0" />

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {[
                { icon: Wallet, label: "Collateral", sub: "Deposit" },
                { icon: ArrowRight, label: "Borrow", sub: "Reputation-based" },
                { icon: RefreshCw, label: "Spend", sub: "Any Chain" },
                { icon: Repeat, label: "Repay", sub: "Build Score" },
                { icon: Zap, label: "Earn XP", sub: "Unlock Rewards" },
              ].map((step, i) => (
                <div key={i} className="space-y-4 group">
                  <div className="w-20 h-20 bg-background border border-foreground/10 mx-auto flex items-center justify-center group-hover:border-primary transition-colors duration-500">
                    <step.icon className="w-8 h-8 text-foreground group-hover:text-primary transition-colors duration-500" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-black text-xs tracking-widest uppercase">{step.label}</h5>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">{step.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Features />

      {/* Trust Section */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-foreground h-full" />
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-6xl md:text-7xl font-black tracking-tighter">DISCIPLINED INNOVATION</h2>
            <p className="text-xl text-muted-foreground italic font-serif">
              "True power comes not from the volume of data, but the precision of the proof."
            </p>
          </div>

          <div className="flex justify-center gap-8">
            <div className="w-1 bg-primary h-24" />
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-left pt-12">
            <div>
              <h4 className="font-black mb-2 tracking-widest text-primary">01 // TRUST</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Immutable protocols audited by industry leaders in ZK-cryptography.
              </p>
            </div>
            <div>
              <h4 className="font-black mb-2 tracking-widest text-primary">02 // SOVEREIGNTY</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Maintain full control of your assets with non-custodial debt positions.
              </p>
            </div>
            <div>
              <h4 className="font-black mb-2 tracking-widest text-primary">03 // PRIVACY</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Anonymized credit scoring using the RYO ZK-Reputation engine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-12 pb-20 border-b border-background/10">
            <div className="space-y-6 max-w-sm">
              <div className="text-3xl font-black tracking-tighter flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full" />
                RYO
              </div>
              <p className="text-sm text-muted-foreground/60 leading-relaxed uppercase tracking-widest">
                The institution-grade privacy protocol for the next billion DeFi users. Built with discipline, powered
                by math.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h5 className="font-black text-xs tracking-[0.2em] text-primary">ECOSYSTEM</h5>
                <ul className="text-sm space-y-2 text-muted-foreground/80 font-medium">
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      Brand Assets
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      Governance
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-black text-xs tracking-[0.2em] text-primary">SOCIAL</h5>
                <ul className="text-sm space-y-2 text-muted-foreground/80 font-medium">
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      X / Twitter
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      Discord
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-background transition-colors">
                      Telegram
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground/40">
            <p>© 2026 RYO PROTOCOL FOUNDATION. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
