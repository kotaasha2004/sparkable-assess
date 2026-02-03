import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, MessageSquare, Zap, Trophy, BarChart3, Users } from "lucide-react"

const features = [
    {
        title: "Realistic AI Roleplay",
        description: "Practice with AI personas that react like real customers. They object, ask tough questions, and have unique personalities.",
        icon: Bot,
    },
    {
        title: "Instant Scoring & Feedback",
        description: "Get immediate actionable feedback on your pitch, objection handling, and tone. Improve 10x faster than traditional training.",
        icon: Zap,
    },
    {
        title: "Custom Scenario Builder",
        description: "Create training scenarios specific to your product and industry. Clone your best sales calls into training modules.",
        icon: MessageSquare,
    },
    {
        title: "Team Leaderboards",
        description: "Gamify sales training. compete with teammates and track progress over time to stay motivated.",
        icon: Trophy,
    },
    {
        title: "Deep Analytics",
        description: "Track skill gaps across your entire team. Identify exactly where your reps are winning and losing.",
        icon: BarChart3,
    },
    {
        title: "Onboarding Automation",
        description: "Ramp up new hires in days, not months. ensure every rep meets the same high standard before talking to prospects.",
        icon: Users,
    },
]

export default function Features() {
    return (
        <section className="py-24 bg-muted/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                        Everything you need to <span className="text-primary">master the sale</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Stop practicing on your prospects. Get the reps you need to become a top performer with our AI-powered platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors duration-300 bg-card hover:shadow-lg">
                            <CardHeader>
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
