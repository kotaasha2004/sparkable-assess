import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
    return (
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
            {/* Decorative patterns */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl -translate-y-1/2" />
                <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl -translate-y-1/2" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                    Ready to transform your sales team?
                </h2>
                <p className="text-primary-foreground/90 text-xl max-w-2xl mx-auto mb-10">
                    Join thousands of sales professionals who are closing more deals with AI-powered training.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold w-full sm:w-auto">
                        Get Started for Free
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto">
                        Schedule a Demo
                    </Button>
                </div>
                <p className="mt-6 text-sm text-primary-foreground/70">
                    No credit card required · Cancel anytime
                </p>
            </div>
        </section>
    )
}
