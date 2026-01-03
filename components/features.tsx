import { ShieldCheck, Network, TrendingUp, Lock } from "lucide-react"

const features = [
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description: "ZK-proofs ensure your financial identity remains private while proving creditworthiness to lenders.",
    label: "01",
  },
  {
    icon: Network,
    title: "Chain Interoperability",
    description: "Seamlessly borrow and lend across major ecosystems without bridging friction or fragmentation.",
    label: "02",
  },
  {
    icon: TrendingUp,
    title: "Credit Incentives",
    description: "Build a persistent on-chain credit reputation that unlocks better rates and higher leverage.",
    label: "03",
  },
  {
    icon: Lock,
    title: "Self-Sovereign",
    description: "Your data, your reputation, your protocol. Non-custodial architecture for the modern age.",
    label: "04",
  },
]

export function Features() {
  return (
    <section className="py-24 border-y border-foreground/5 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <span className="text-primary text-xs font-bold uppercase tracking-[0.3em]">Core Values</span>
            <h2 className="text-4xl md:text-5xl font-black leading-none">THE RYO PHILOSOPHY</h2>
          </div>
          <p className="max-w-md text-muted-foreground/80 leading-relaxed text-sm uppercase tracking-widest italic">
            "Ma" — The space between. We provide the infrastructure for financial breathing room through disciplined
            ZK-mechanics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-background/10">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-foreground p-10 space-y-8 hover:bg-primary transition-colors group">
              <div className="flex justify-between items-start">
                <feature.icon className="w-10 h-10 text-primary group-hover:text-background transition-colors" />
                <span className="font-mono text-xs opacity-40">{feature.label}</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-black">{feature.title}</h3>
                <p className="text-muted-foreground/70 text-sm leading-relaxed group-hover:text-background/80">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
