import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Abstract Zen Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-foreground/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-foreground/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-screen bg-foreground/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] w-screen bg-foreground/20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-3 py-1 border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              ZK-Powered Credit Protocol
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] text-balance">
              Financial <span className="text-primary italic font-serif">Sovereignty</span> Through Zero-Knowledge.
            </h1>

            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              RYO is a chain-interoperable DeFi credit protocol designed for privacy-first borrowing and reputation
              management.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-background px-8 h-14 text-base font-bold uppercase tracking-widest"
              >
                Enter Protocol <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground hover:bg-foreground hover:text-background px-8 h-14 text-base font-bold uppercase tracking-widest bg-transparent"
              >
                Whitepaper
              </Button>
            </div>
          </div>

          <div className="hidden lg:flex justify-center relative">
            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
              <div className="w-80 h-80 bg-foreground flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary opacity-0  transition-opacity duration-700" />
                 <img src="/ryo1.png" alt="" /> 
                {/* <span className="text-background text-9xl font-black relative z-10 transition-transform group-hover:scale-110 duration-700">
                  領
                </span>  */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary flex items-center justify-center">
                  <div className="w-4 h-4 bg-background rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
