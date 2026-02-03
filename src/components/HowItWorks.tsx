import { CheckCircle2 } from "lucide-react"

const steps = [
    {
        title: "1. Choose Your Scenario",
        description: "Select from our library of 50+ industry-specific scenarios or create your own custom roleplay.",
    },
    {
        title: "2. Practice with AI",
        description: "Engage in a voice-based conversation with our AI. It listens, responds, and adapts to your tactics.",
    },
    {
        title: "3. Get Instant Feedback",
        description: "Receive a detailed scorecard highlighting what you did well and where you can improve.",
    },
]

export default function HowItWorks() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                        How it works
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Three simple steps to sales mastery.
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border -z-10" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center bg-background">
                                <div className="flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 border-4 border-background text-primary mb-6 shadow-sm">
                                    <span className="text-3xl font-bold">{index + 1}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed max-w-sm">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-20 rounded-2xl bg-muted/30 border border-border/50 p-8 md:p-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-2xl font-bold">Ready to see it in action?</h3>
                            <ul className="space-y-3">
                                {["No credit card required", "5 free scenarios included", "Full access to analytics"].map((item, i) => (
                                    <li key={i} className="flex items-center text-muted-foreground">
                                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 w-full relative aspect-video rounded-xl overflow-hidden shadow-2xl border border-border">
                            {/* Placeholder for a video or demo GIF */}
                            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center text-white/50">
                                <span className="font-medium">Interactive Demo Preview</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
