"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Shield,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Users,
  Eye,
  Heart,
  Scale,
  BookOpen,
  Lightbulb,
  Target,
  MessageCircle,
  FileText,
  Globe,
} from "lucide-react"

export function EthicsGuide() {
  const principles = [
    {
      icon: Shield,
      title: "Transparency",
      description: "Be honest about AI assistance in content creation",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Heart,
      title: "Authenticity",
      description: "Maintain genuine brand voice and values",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Users,
      title: "Respect",
      description: "Honor your audience's intelligence and trust",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Scale,
      title: "Fairness",
      description: "Avoid manipulation and deceptive practices",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  const scenarios = [
    {
      category: "Email Marketing",
      situation: "Using AI to write promotional emails",
      ethical: [
        "Clearly identify your brand and purpose",
        "Provide genuine value in every email",
        "Make unsubscribing easy and obvious",
        "Respect frequency preferences",
      ],
      unethical: [
        "Using misleading subject lines",
        "Hiding the unsubscribe option",
        "Making false urgency claims",
        "Buying email lists without consent",
      ],
      bestPractice:
        "Always review AI-generated emails for accuracy and ensure they align with your brand values before sending.",
    },
    {
      category: "Social Media",
      situation: "Creating social media content with AI",
      ethical: [
        "Maintain authentic brand personality",
        "Engage genuinely with comments",
        "Share accurate information only",
        "Credit sources and inspirations",
      ],
      unethical: [
        "Posting without fact-checking",
        "Using fake engagement tactics",
        "Copying others' content exactly",
        "Spreading misinformation",
      ],
      bestPractice:
        "Use AI as a starting point, then add your unique perspective and verify all claims before posting.",
    },
    {
      category: "Product Descriptions",
      situation: "Writing product copy with AI assistance",
      ethical: [
        "Accurately describe features and benefits",
        "Include honest limitations or requirements",
        "Use real customer testimonials",
        "Provide clear return/refund policies",
      ],
      unethical: [
        "Exaggerating product capabilities",
        "Hiding important limitations",
        "Using fake reviews or testimonials",
        "Making unrealistic promises",
      ],
      bestPractice:
        "Always test or verify product claims and ensure descriptions match the actual customer experience.",
    },
  ]

  const guidelines = [
    {
      title: "Before You Start",
      items: [
        "Understand your audience's needs and expectations",
        "Define your brand values and voice guidelines",
        "Research industry standards and regulations",
        "Set clear goals for your content",
      ],
    },
    {
      title: "During Creation",
      items: [
        "Use AI as a tool, not a replacement for thinking",
        "Fact-check all claims and statistics",
        "Ensure content aligns with your brand voice",
        "Consider the emotional impact on readers",
      ],
    },
    {
      title: "Before Publishing",
      items: [
        "Review for accuracy and authenticity",
        "Check for potential misunderstandings",
        "Verify all links and contact information",
        "Consider legal and compliance requirements",
      ],
    },
    {
      title: "After Publishing",
      items: [
        "Monitor audience response and feedback",
        "Be prepared to clarify or correct if needed",
        "Engage authentically with questions",
        "Learn from results to improve future content",
      ],
    },
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-heading text-4xl font-bold text-foreground">Ethical AI Guidelines</h1>
            <p className="text-muted-foreground">Learn responsible practices for AI-assisted copywriting</p>
          </div>
        </div>

        <Alert className="border-primary/20 bg-primary/5">
          <Lightbulb className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary">
            <strong>Why Ethics Matter:</strong> As AI becomes more powerful, it's crucial to use it responsibly. These
            guidelines help you create effective content while maintaining trust and integrity with your audience.
          </AlertDescription>
        </Alert>
      </div>

      <Tabs defaultValue="principles" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="principles">Core Principles</TabsTrigger>
          <TabsTrigger value="scenarios">Real Scenarios</TabsTrigger>
          <TabsTrigger value="checklist">Ethics Checklist</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="principles" className="space-y-8">
          {/* Core Principles */}
          <section>
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-6">
              Four Pillars of Ethical AI Copywriting
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {principles.map((principle, index) => {
                const Icon = principle.icon
                return (
                  <Card key={index} className="border-border/50">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 ${principle.bgColor} rounded-lg flex items-center justify-center`}>
                          <Icon className={`w-5 h-5 ${principle.color}`} />
                        </div>
                        <CardTitle className="font-heading text-xl">{principle.title}</CardTitle>
                      </div>
                      <CardDescription className="text-base leading-relaxed">{principle.description}</CardDescription>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>
          </section>

          <Separator />

          {/* Detailed Explanations */}
          <section>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">Understanding Each Principle</h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="transparency">
                <AccordionTrigger className="font-heading">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Transparency in AI-Assisted Content
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="leading-relaxed">
                    Transparency means being honest about how you create your content. While you don't need to announce
                    "This was written by AI" on every piece, you should be prepared to disclose your process if asked.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-green-700 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Good Practices
                      </h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Be honest if directly asked about your process</li>
                        <li>• Ensure all facts and claims are accurate</li>
                        <li>• Maintain consistent brand voice</li>
                        <li>• Take responsibility for all published content</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-red-700 flex items-center gap-2">
                        <XCircle className="w-4 h-4" />
                        Avoid These
                      </h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Claiming personal experiences you didn't have</li>
                        <li>• Publishing without reviewing for accuracy</li>
                        <li>• Misleading about your expertise or credentials</li>
                        <li>• Using AI to create fake testimonials</li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="authenticity">
                <AccordionTrigger className="font-heading">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-secondary" />
                    Maintaining Authentic Voice
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="leading-relaxed">
                    Authenticity is about staying true to your brand's personality and values, even when using AI
                    assistance. Your content should feel genuinely "you" or genuinely "your brand."
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-semibold">How to Maintain Authenticity:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Define your voice:</strong> Create clear guidelines for tone, personality, and values
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Edit for personality:</strong> Add your unique perspective and experiences
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Stay consistent:</strong> Ensure all content feels like it comes from the same source
                        </span>
                      </li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="respect">
                <AccordionTrigger className="font-heading">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" />
                    Respecting Your Audience
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="leading-relaxed">
                    Respect means treating your audience as intelligent individuals who deserve honest, valuable
                    content. Don't use AI to manipulate or deceive.
                  </p>
                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                    <h4 className="font-semibold text-accent mb-2">Key Questions to Ask:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Would I be comfortable if my audience knew how this was created?</li>
                      <li>• Does this content genuinely help or inform my audience?</li>
                      <li>• Am I being honest about what I'm offering?</li>
                      <li>• Would I want to receive this type of content myself?</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="fairness">
                <AccordionTrigger className="font-heading">
                  <div className="flex items-center gap-2">
                    <Scale className="w-5 h-5 text-orange-600" />
                    Fair and Honest Practices
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="leading-relaxed">
                    Fairness involves avoiding manipulative tactics and ensuring your content serves your audience's
                    interests, not just your own.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        <strong>Fair Persuasion:</strong> Highlighting genuine benefits, using real social proof, and
                        helping customers make informed decisions.
                      </AlertDescription>
                    </Alert>
                    <Alert className="border-red-200 bg-red-50">
                      <XCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-800">
                        <strong>Unfair Manipulation:</strong> Creating false urgency, hiding important information, or
                        exploiting emotional vulnerabilities.
                      </AlertDescription>
                    </Alert>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-6">Real-World Ethical Scenarios</h2>

          {scenarios.map((scenario, index) => (
            <Card key={index} className="border-border/50">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    {scenario.category === "Email Marketing" && <MessageCircle className="w-4 h-4 text-primary" />}
                    {scenario.category === "Social Media" && <Globe className="w-4 h-4 text-primary" />}
                    {scenario.category === "Product Descriptions" && <FileText className="w-4 h-4 text-primary" />}
                  </div>
                  <CardTitle className="font-heading text-xl">{scenario.category}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  <strong>Scenario:</strong> {scenario.situation}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-green-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Ethical Approaches
                    </h4>
                    <ul className="space-y-2">
                      {scenario.ethical.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-red-700 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Unethical Practices
                    </h4>
                    <ul className="space-y-2">
                      {scenario.unethical.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Alert className="border-primary/20 bg-primary/5">
                  <Target className="h-4 w-4 text-primary" />
                  <AlertDescription className="text-primary">
                    <strong>Best Practice:</strong> {scenario.bestPractice}
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="checklist" className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-6">Ethics Checklist</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Use this checklist before publishing any AI-assisted content to ensure you're following ethical practices.
          </p>

          {guidelines.map((section, index) => (
            <Card key={index} className="border-border/50">
              <CardHeader>
                <CardTitle className="font-heading text-lg">{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 border-2 border-muted-foreground/30 rounded mt-0.5 flex-shrink-0"></div>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-6">Additional Resources</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Learning Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Recommended Reading:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• "The Ethics of Influence" by Cialdini</li>
                    <li>• "Made to Stick" by Heath & Heath</li>
                    <li>• "Building a StoryBrand" by Miller</li>
                    <li>• FTC Guidelines on Advertising</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-secondary" />
                  Industry Standards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Key Organizations:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Federal Trade Commission (FTC)</li>
                    <li>• Better Business Bureau (BBB)</li>
                    <li>• Content Marketing Institute</li>
                    <li>• Digital Marketing Association</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Legal Considerations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Important Areas:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Truth in advertising laws</li>
                    <li>• Privacy and data protection</li>
                    <li>• Intellectual property rights</li>
                    <li>• Industry-specific regulations</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  Community Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Platform Policies:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Social media platform rules</li>
                    <li>• Email service provider policies</li>
                    <li>• E-commerce platform guidelines</li>
                    <li>• Search engine quality standards</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <Alert className="border-primary/20 bg-primary/5">
            <Shield className="h-4 w-4 text-primary" />
            <AlertDescription className="text-primary">
              <strong>Remember:</strong> Ethical practices aren't just about avoiding problems—they build trust, improve
              long-term results, and help you create content that genuinely serves your audience.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  )
}
