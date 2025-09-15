"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Search,
  BookOpen,
  Copy,
  Star,
  TrendingUp,
  Users,
  Mail,
  MessageSquare,
  Package,
  Eye,
  Lightbulb,
} from "lucide-react"

interface Template {
  id: string
  name: string
  category: "marketing" | "social" | "product"
  difficulty: "beginner" | "intermediate" | "advanced"
  description: string
  useCase: string
  template: string
  tips: string[]
  examples: string[]
  tags: string[]
  rating: number
  uses: number
}

const templates: Template[] = [
  {
    id: "email-welcome",
    name: "Welcome Email Series",
    category: "marketing",
    difficulty: "beginner",
    description: "A warm welcome email template for new subscribers or customers",
    useCase: "Perfect for onboarding new users and setting expectations",
    template: `Subject: Welcome to [Company Name] - Here's what happens next

Hi [First Name],

Welcome to [Company Name]! We're thrilled to have you join our community of [number] [target audience].

Here's what you can expect:
✅ [Benefit 1]
✅ [Benefit 2] 
✅ [Benefit 3]

To get started:
1. [Action 1]
2. [Action 2]
3. [Action 3]

Questions? Just reply to this email - we read every message.

Welcome aboard!
[Your Name]
[Company Name]

P.S. [Personal touch or bonus]`,
    tips: [
      "Personalize with the subscriber's name and interests",
      "Set clear expectations about what they'll receive",
      "Include a clear next step or call-to-action",
      "Add a personal touch to build connection",
    ],
    examples: [
      "Software onboarding: 'Welcome to TaskMaster - Your productivity journey starts now'",
      "Course welcome: 'You're in! Here's your roadmap to mastering digital marketing'",
      "Newsletter signup: 'Welcome to the Weekly Insights - Your first issue arrives Monday'",
    ],
    tags: ["email", "onboarding", "welcome", "engagement"],
    rating: 4.8,
    uses: 1247,
  },
  {
    id: "social-announcement",
    name: "Product Launch Announcement",
    category: "social",
    difficulty: "intermediate",
    description: "Announce new products or features across social media platforms",
    useCase: "Generate buzz and drive traffic for product launches",
    template: `🚀 BIG NEWS: [Product Name] is here!

After [time period] of development, we're excited to introduce [product] - designed specifically for [target audience].

✨ What makes it special:
• [Key feature 1]
• [Key feature 2]
• [Key feature 3]

🎯 Perfect for anyone who wants to [main benefit].

[Call to action] - link in bio!

What feature are you most excited about? Drop a comment below! 👇

#[relevant] #[hashtags] #[here]`,
    tips: [
      "Start with an attention-grabbing announcement",
      "Focus on benefits, not just features",
      "Include social proof or development story",
      "End with an engaging question to boost comments",
    ],
    examples: [
      "App launch: '🚀 BIG NEWS: StudyBuddy 2.0 is here!'",
      "Course launch: '✨ FINALLY: The Complete Marketing Masterclass'",
      "Feature update: '🎉 You asked, we delivered: Dark mode is live!'",
    ],
    tags: ["social media", "launch", "announcement", "engagement"],
    rating: 4.6,
    uses: 892,
  },
  {
    id: "product-description",
    name: "E-commerce Product Description",
    category: "product",
    difficulty: "beginner",
    description: "Convert browsers into buyers with compelling product descriptions",
    useCase: "Increase conversion rates on product pages",
    template: `**[Product Name]** - [One-line benefit statement]

🎯 **Perfect for:** [Target customer description]

**Why you'll love it:**
✅ [Benefit 1] - [How it helps]
✅ [Benefit 2] - [Specific outcome]
✅ [Benefit 3] - [Emotional benefit]

**What's included:**
• [Item 1]
• [Item 2]
• [Item 3]

**Specifications:**
- [Spec 1]: [Detail]
- [Spec 2]: [Detail]
- [Spec 3]: [Detail]

⭐ **Customer favorite:** "[Short testimonial quote]" - [Customer name]

**Ready to [achieve desired outcome]?** 
[Call to action button text]

💝 **Bonus:** [Additional value or guarantee]`,
    tips: [
      "Lead with the main benefit, not features",
      "Use bullet points for easy scanning",
      "Include social proof and testimonials",
      "Address common objections or concerns",
    ],
    examples: [
      "Fitness product: 'Transform your home into a professional gym'",
      "Software tool: 'Automate your social media in 10 minutes daily'",
      "Course: 'Master photography with zero experience required'",
    ],
    tags: ["ecommerce", "product", "conversion", "sales"],
    rating: 4.9,
    uses: 2156,
  },
  {
    id: "sales-email",
    name: "Cold Outreach Email",
    category: "marketing",
    difficulty: "advanced",
    description: "Professional cold email template for B2B outreach",
    useCase: "Generate leads and book meetings with prospects",
    template: `Subject: Quick question about [Company's] [specific challenge]

Hi [First Name],

I noticed [Company] recently [specific observation/trigger event]. Congratulations on [relevant achievement]!

I'm reaching out because I help [similar companies] [achieve specific outcome]. For example, we helped [similar company] [specific result with numbers].

I have an idea that might help [Company] [achieve similar result], but I'd need to learn more about your current [relevant process/challenge].

Would you be open to a brief 15-minute call this week to explore if there's a fit?

Best regards,
[Your Name]
[Your Title]
[Company]

P.S. [Relevant insight or resource]`,
    tips: [
      "Research the prospect and personalize the opening",
      "Focus on their potential outcomes, not your product",
      "Include specific social proof with numbers",
      "Keep the ask small and low-pressure",
    ],
    examples: [
      "SaaS outreach: 'Quick question about TechCorp's customer onboarding'",
      "Agency pitch: 'Idea for increasing MegaBrand's social engagement'",
      "Consultant email: 'Thought about StartupXYZ's scaling challenges'",
    ],
    tags: ["cold email", "b2b", "sales", "outreach"],
    rating: 4.4,
    uses: 634,
  },
  {
    id: "instagram-story",
    name: "Instagram Story Series",
    category: "social",
    difficulty: "beginner",
    description: "Engaging story templates for Instagram and other platforms",
    useCase: "Increase engagement and build community",
    template: `Story 1: Hook
"The mistake I see everyone making with [topic]..."
[Eye-catching visual]

Story 2: Problem
"Here's what usually happens:
❌ [Common mistake 1]
❌ [Common mistake 2]
❌ [Common mistake 3]"

Story 3: Solution
"Instead, try this:
✅ [Better approach 1]
✅ [Better approach 2]
✅ [Better approach 3]"

Story 4: Proof
"This simple change helped me [specific result]"
[Screenshot/proof]

Story 5: CTA
"Want to learn more? 
👆 Check out my latest post
💬 DM me 'LEARN' for the full guide"`,
    tips: [
      "Start with a hook that creates curiosity",
      "Use visual elements to break up text",
      "Include interactive elements like polls or questions",
      "Always end with a clear call-to-action",
    ],
    examples: [
      "Fitness tip: 'The workout mistake killing your progress...'",
      "Business advice: 'Why your marketing isn't working...'",
      "Lifestyle content: 'The morning routine that changed everything...'",
    ],
    tags: ["instagram", "stories", "engagement", "series"],
    rating: 4.7,
    uses: 1089,
  },
  {
    id: "feature-benefit",
    name: "Feature-to-Benefit Converter",
    category: "product",
    difficulty: "intermediate",
    description: "Transform technical features into customer benefits",
    useCase: "Make complex products more appealing to customers",
    template: `**[Feature Name]**

🔧 **What it is:** [Technical description]

💡 **What it means for you:** [Customer benefit]

🎯 **Real-world example:** [Specific scenario]

**Before:** [Customer's current struggle]
**After:** [Improved situation with your product]

⏰ **Time saved:** [Specific time benefit]
💰 **Money saved:** [Cost benefit if applicable]
😌 **Stress reduced:** [Emotional benefit]

**Perfect for:**
• [Customer type 1] who need [specific outcome]
• [Customer type 2] who want [specific result]
• [Customer type 3] who struggle with [specific problem]`,
    tips: [
      "Always translate features into customer outcomes",
      "Use specific numbers and timeframes when possible",
      "Address emotional benefits, not just functional ones",
      "Include multiple customer personas",
    ],
    examples: [
      "Cloud storage: '1TB space = Never worry about running out of room again'",
      "CRM feature: 'Auto-follow-up = Never lose a lead due to poor timing'",
      "App integration: 'One-click sync = Eliminate manual data entry forever'",
    ],
    tags: ["features", "benefits", "conversion", "technical"],
    rating: 4.5,
    uses: 756,
  },
]

export function TemplateLibrary() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all")
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || template.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const categoryIcons = {
    marketing: Mail,
    social: MessageSquare,
    product: Package,
  }

  const difficultyColors = {
    beginner: "bg-green-100 text-green-800 border-green-200",
    intermediate: "bg-yellow-100 text-yellow-800 border-yellow-200",
    advanced: "bg-red-100 text-red-800 border-red-200",
  }

  const copyTemplate = (template: string) => {
    navigator.clipboard.writeText(template)
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Template Library</h1>
        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
          Professional copywriting templates with educational insights to help you learn and create effective content.
        </p>

        <Alert className="border-primary/20 bg-primary/5 mb-6">
          <Lightbulb className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary">
            <strong>Learning Approach:</strong> Each template includes tips, examples, and explanations to help you
            understand why certain elements work and how to adapt them for your needs.
          </AlertDescription>
        </Alert>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div className="flex-1 min-w-[300px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search templates, tags, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList>
            <TabsTrigger value="all">All Categories</TabsTrigger>
            <TabsTrigger value="marketing">Marketing</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
            <TabsTrigger value="product">Product</TabsTrigger>
          </TabsList>
        </Tabs>

        <Tabs value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
          <TabsList>
            <TabsTrigger value="all">All Levels</TabsTrigger>
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredTemplates.length} of {templates.length} templates
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const CategoryIcon = categoryIcons[template.category]

          return (
            <Card
              key={template.id}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 bg-${template.category === "marketing" ? "primary" : template.category === "social" ? "secondary" : "accent"}/10 rounded-lg flex items-center justify-center`}
                    >
                      <CategoryIcon
                        className={`w-5 h-5 text-${template.category === "marketing" ? "primary" : template.category === "social" ? "secondary" : "accent"}`}
                      />
                    </div>
                    <Badge className={difficultyColors[template.difficulty]}>{template.difficulty}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{template.rating}</span>
                  </div>
                </div>

                <CardTitle className="font-heading text-lg leading-tight">{template.name}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {template.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{template.uses.toLocaleString()} uses</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{template.category}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {template.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {template.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{template.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground">
                    <strong>Use case:</strong> {template.useCase}
                  </p>

                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-transparent"
                          onClick={() => setSelectedTemplate(template)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="font-heading text-2xl">{template.name}</DialogTitle>
                          <DialogDescription className="text-base">{template.description}</DialogDescription>
                        </DialogHeader>

                        <Tabs defaultValue="template" className="w-full">
                          <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="template">Template</TabsTrigger>
                            <TabsTrigger value="tips">Tips</TabsTrigger>
                            <TabsTrigger value="examples">Examples</TabsTrigger>
                            <TabsTrigger value="customize">Customize</TabsTrigger>
                          </TabsList>

                          <TabsContent value="template" className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold">Template Content</h4>
                              <Button variant="outline" size="sm" onClick={() => copyTemplate(template.template)}>
                                <Copy className="w-4 h-4 mr-2" />
                                Copy Template
                              </Button>
                            </div>
                            <div className="p-4 bg-muted/30 rounded-lg border">
                              <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">
                                {template.template}
                              </pre>
                            </div>
                          </TabsContent>

                          <TabsContent value="tips" className="space-y-4">
                            <h4 className="font-semibold">Professional Tips</h4>
                            <div className="space-y-3">
                              {template.tips.map((tip, index) => (
                                <div key={index} className="flex gap-3">
                                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs font-semibold text-primary">{index + 1}</span>
                                  </div>
                                  <p className="text-sm leading-relaxed">{tip}</p>
                                </div>
                              ))}
                            </div>
                          </TabsContent>

                          <TabsContent value="examples" className="space-y-4">
                            <h4 className="font-semibold">Real-World Examples</h4>
                            <div className="space-y-3">
                              {template.examples.map((example, index) => (
                                <div key={index} className="p-3 bg-muted/30 rounded-lg border-l-4 border-primary">
                                  <p className="text-sm leading-relaxed">{example}</p>
                                </div>
                              ))}
                            </div>
                          </TabsContent>

                          <TabsContent value="customize" className="space-y-4">
                            <h4 className="font-semibold">Customization Guide</h4>
                            <div className="space-y-4">
                              <Alert>
                                <BookOpen className="h-4 w-4" />
                                <AlertDescription>
                                  Replace the bracketed placeholders [like this] with your specific content. Each
                                  placeholder is designed to help you think about what information to include.
                                </AlertDescription>
                              </Alert>

                              <div className="space-y-3">
                                <h5 className="font-medium">Key Placeholders to Replace:</h5>
                                <div className="grid gap-2 text-sm">
                                  {template.template
                                    .match(/\[([^\]]+)\]/g)
                                    ?.slice(0, 8)
                                    .map((placeholder, index) => (
                                      <div key={index} className="flex items-center gap-2">
                                        <code className="px-2 py-1 bg-muted rounded text-xs">{placeholder}</code>
                                        <span className="text-muted-foreground">→ Your specific content here</span>
                                      </div>
                                    ))}
                                </div>
                              </div>
                            </div>
                          </TabsContent>
                        </Tabs>
                      </DialogContent>
                    </Dialog>

                    <Button size="sm" onClick={() => copyTemplate(template.template)} className="px-3">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="font-heading text-xl font-semibold text-foreground mb-2">No templates found</h3>
          <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  )
}
