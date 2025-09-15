"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Copy, Sparkles, BookOpen, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react"

interface CopyGeneratorProps {
  type: "marketing" | "social" | "product"
}

export function CopyGenerator({ type }: CopyGeneratorProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [generatedCopy, setGeneratedCopy] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState("input")

  const copyTypes = {
    marketing: {
      title: "Marketing Copy Generator",
      description: "Create compelling headlines, email campaigns, and advertising copy",
      icon: "📝",
      color: "primary",
    },
    social: {
      title: "Social Media Post Generator",
      description: "Generate engaging content for social media platforms",
      icon: "📱",
      color: "secondary",
    },
    product: {
      title: "Product Description Generator",
      description: "Write persuasive product descriptions that convert",
      icon: "📦",
      color: "accent",
    },
  }

  const templates = {
    marketing: [
      {
        name: "Email Subject Line",
        fields: [
          {
            key: "product",
            label: "Product/Service",
            type: "input",
            placeholder: "e.g., Online Course, Software Tool",
          },
          { key: "benefit", label: "Main Benefit", type: "input", placeholder: "e.g., Save 10 hours per week" },
          {
            key: "urgency",
            label: "Urgency Factor",
            type: "select",
            options: ["Limited Time", "Last Chance", "New Launch", "Exclusive Offer"],
          },
          { key: "tone", label: "Tone", type: "select", options: ["Professional", "Friendly", "Urgent", "Casual"] },
        ],
        prompt:
          "Create 5 compelling email subject lines for {product} that emphasizes {benefit}. Use a {urgency} approach with a {tone} tone. Make them attention-grabbing but not spammy.",
      },
      {
        name: "Ad Headline",
        fields: [
          { key: "product", label: "Product/Service", type: "input", placeholder: "What are you advertising?" },
          {
            key: "target",
            label: "Target Audience",
            type: "input",
            placeholder: "e.g., Small business owners, Students",
          },
          {
            key: "problem",
            label: "Problem Solved",
            type: "textarea",
            placeholder: "What problem does your product solve?",
          },
          { key: "cta", label: "Call to Action", type: "input", placeholder: "e.g., Sign Up, Learn More, Buy Now" },
        ],
        prompt:
          "Write 3 powerful ad headlines for {product} targeting {target}. Focus on solving {problem}. Include a clear {cta}. Make each headline under 60 characters.",
      },
    ],
    social: [
      {
        name: "Instagram Caption",
        fields: [
          { key: "topic", label: "Post Topic", type: "input", placeholder: "What's your post about?" },
          {
            key: "platform",
            label: "Platform",
            type: "select",
            options: ["Instagram", "LinkedIn", "Twitter", "Facebook"],
          },
          {
            key: "mood",
            label: "Mood/Tone",
            type: "select",
            options: ["Inspirational", "Educational", "Entertaining", "Professional"],
          },
          { key: "hashtags", label: "Include Hashtags", type: "select", options: ["Yes", "No"] },
        ],
        prompt:
          "Create an engaging {platform} post about {topic} with a {mood} tone. {hashtags === 'Yes' ? 'Include relevant hashtags.' : 'No hashtags needed.'} Make it authentic and engaging for the audience.",
      },
      {
        name: "LinkedIn Post",
        fields: [
          {
            key: "insight",
            label: "Key Insight",
            type: "textarea",
            placeholder: "What valuable insight are you sharing?",
          },
          { key: "industry", label: "Industry", type: "input", placeholder: "e.g., Marketing, Tech, Finance" },
          {
            key: "format",
            label: "Post Format",
            type: "select",
            options: ["Story", "Tips", "Question", "Achievement"],
          },
          {
            key: "engagement",
            label: "Engagement Goal",
            type: "select",
            options: ["Comments", "Shares", "Connections", "Likes"],
          },
        ],
        prompt:
          "Write a professional LinkedIn post sharing {insight} relevant to {industry}. Use a {format} format to encourage {engagement}. Keep it professional but engaging.",
      },
    ],
    product: [
      {
        name: "E-commerce Description",
        fields: [
          { key: "product", label: "Product Name", type: "input", placeholder: "What's the product called?" },
          { key: "features", label: "Key Features", type: "textarea", placeholder: "List 3-5 main features" },
          { key: "benefits", label: "Main Benefits", type: "textarea", placeholder: "How does it help the customer?" },
          { key: "audience", label: "Target Customer", type: "input", placeholder: "Who is this for?" },
        ],
        prompt:
          "Write a compelling product description for {product} targeting {audience}. Highlight these features: {features}. Focus on these benefits: {benefits}. Make it scannable and persuasive.",
      },
      {
        name: "Feature Highlight",
        fields: [
          { key: "feature", label: "Feature Name", type: "input", placeholder: "What feature are you highlighting?" },
          {
            key: "problem",
            label: "Problem It Solves",
            type: "textarea",
            placeholder: "What customer pain point does this address?",
          },
          {
            key: "outcome",
            label: "Desired Outcome",
            type: "input",
            placeholder: "What result does the customer get?",
          },
          {
            key: "proof",
            label: "Social Proof",
            type: "input",
            placeholder: "Any stats, testimonials, or credibility?",
          },
        ],
        prompt:
          "Create a feature highlight for {feature} that solves {problem} and delivers {outcome}. Include this social proof: {proof}. Make it benefit-focused and credible.",
      },
    ],
  }

  const [selectedTemplate, setSelectedTemplate] = useState(templates[type][0])

  const handleInputChange = (key: string, value: string) => {
    setInputs((prev) => ({ ...prev, [key]: value }))
  }

  const generateCopy = async () => {
    setIsGenerating(true)
    setActiveTab("output")

    // Simulate AI generation with educational content
    setTimeout(() => {
      let prompt = selectedTemplate.prompt
      Object.entries(inputs).forEach(([key, value]) => {
        prompt = prompt.replace(new RegExp(`{${key}}`, "g"), value || `[${key}]`)
      })

      // Educational mock responses based on template type
      const mockResponses = {
        "Email Subject Line": [
          "🚀 Transform Your Workflow: Save 10+ Hours Weekly with [Product]",
          "Last Chance: Unlock [Benefit] Before Midnight",
          "[Product] Users Are Saving [Benefit] - Join Them Today",
          "Breaking: New Way to [Benefit] (Limited Time)",
          "Your [Benefit] Solution is Here - Don't Miss Out",
        ].join("\n\n"),
        "Ad Headline": [
          "Stop Wasting Time - [Product] Solves [Problem] in Minutes",
          "[Target]: Finally, a Solution That Actually Works",
          "Join 10,000+ [Target] Who've Solved [Problem] with [Product]",
        ].join("\n\n"),
        "Instagram Caption": `🌟 Here's something that changed my perspective on ${inputs.topic || "[topic]"}...

${inputs.mood === "Educational" ? "Did you know that..." : inputs.mood === "Inspirational" ? "Sometimes the biggest breakthroughs come from..." : "Let me tell you about..."}

✨ Key takeaway: [Your main insight here]

What's your experience with this? Drop a comment below! 👇

${inputs.hashtags === "Yes" ? "#inspiration #growth #mindset #success" : ""}`,
        "LinkedIn Post": `I recently discovered something fascinating about ${inputs.industry || "[industry]"} that I had to share.

${inputs.insight || "[Your key insight here]"}

Here's what I learned:
• Point 1: [Specific detail]
• Point 2: [Supporting evidence] 
• Point 3: [Actionable takeaway]

This completely changed how I approach [relevant area].

What's been your experience with this? I'd love to hear your thoughts in the comments.

#${inputs.industry?.toLowerCase() || "industry"} #professionalinsights #growth`,
        "E-commerce Description": `**${inputs.product || "[Product Name]"}** - The Perfect Solution for ${inputs.audience || "[Target Customer]"}

🎯 **Why You'll Love It:**
${inputs.benefits || "[List your key benefits here]"}

✨ **What Makes It Special:**
${inputs.features || "[Highlight your key features]"}

Perfect for anyone who wants to [solve specific problem]. Join thousands of satisfied customers who've already transformed their [relevant area].

**Ready to get started?** Order now and see the difference for yourself!`,
        "Feature Highlight": `**Introducing: ${inputs.feature || "[Feature Name]"}**

Tired of ${inputs.problem || "[customer pain point]"}? 

Our ${inputs.feature || "[feature]"} is designed specifically to help you ${inputs.outcome || "[achieve desired result]"}.

${inputs.proof ? `✅ **Proven Results:** ${inputs.proof}` : "✅ **Proven Results:** [Add your social proof here]"}

**How it works:**
1. [Step 1]
2. [Step 2] 
3. [Step 3]

Ready to ${inputs.outcome || "[achieve your goal]"}? Try ${inputs.feature || "[feature]"} today.`,
      }

      setGeneratedCopy(
        mockResponses[selectedTemplate.name as keyof typeof mockResponses] ||
          "Generated copy will appear here based on your inputs...",
      )
      setIsGenerating(false)
    }, 2000)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCopy)
  }

  const currentType = copyTypes[type]

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 bg-${currentType.color}/10 rounded-lg flex items-center justify-center text-2xl`}>
            {currentType.icon}
          </div>
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">{currentType.title}</h1>
            <p className="text-muted-foreground">{currentType.description}</p>
          </div>
        </div>

        <Alert className="border-primary/20 bg-primary/5">
          <Lightbulb className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary">
            <strong>Learning Tip:</strong> Each template includes structured prompts to help you understand what makes
            effective copy. Pay attention to the elements that drive engagement and conversions.
          </AlertDescription>
        </Alert>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">Input & Templates</TabsTrigger>
          <TabsTrigger value="output">Generated Copy</TabsTrigger>
          <TabsTrigger value="learn">Learning Guide</TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Choose a Template</CardTitle>
              <CardDescription>Select a template that matches your copywriting goal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {templates[type].map((template, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedTemplate.name === template.name
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{template.name}</h3>
                      {selectedTemplate.name === template.name && <CheckCircle2 className="w-5 h-5 text-primary" />}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Template: {selectedTemplate.name}</CardTitle>
              <CardDescription>Fill in the details below to generate your copy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedTemplate.fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  {field.type === "input" && (
                    <Input
                      id={field.key}
                      placeholder={field.placeholder}
                      value={inputs[field.key] || ""}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                    />
                  )}
                  {field.type === "textarea" && (
                    <Textarea
                      id={field.key}
                      placeholder={field.placeholder}
                      value={inputs[field.key] || ""}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      rows={3}
                    />
                  )}
                  {field.type === "select" && (
                    <Select
                      value={inputs[field.key] || ""}
                      onValueChange={(value) => handleInputChange(field.key, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              ))}

              <Separator className="my-6" />

              <Button onClick={generateCopy} disabled={isGenerating} className="w-full" size="lg">
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Generating Copy...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Copy
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="output" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-heading">Generated Copy</CardTitle>
                  <CardDescription>
                    Your AI-generated copy based on the template: {selectedTemplate.name}
                  </CardDescription>
                </div>
                {generatedCopy && (
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {generatedCopy ? (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-lg border">
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{generatedCopy}</pre>
                  </div>

                  <Alert className="border-accent/20 bg-accent/5">
                    <AlertCircle className="h-4 w-4 text-accent" />
                    <AlertDescription className="text-accent">
                      <strong>Remember:</strong> This is AI-generated content. Always review, edit, and ensure it aligns
                      with your brand voice and ethical standards before publishing.
                    </AlertDescription>
                  </Alert>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Your generated copy will appear here</p>
                  <p className="text-sm">Fill in the template fields and click "Generate Copy" to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="learn" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Learning Guide: {selectedTemplate.name}
              </CardTitle>
              <CardDescription>Understand the principles behind effective copywriting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Key Principles:</h4>
                <div className="grid gap-4">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <h5 className="font-medium">Know Your Audience</h5>
                      <p className="text-sm text-muted-foreground">
                        Effective copy speaks directly to your target audience's needs, pain points, and desires.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <h5 className="font-medium">Focus on Benefits</h5>
                      <p className="text-sm text-muted-foreground">
                        Features tell, but benefits sell. Always explain how your product improves the customer's life.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">3</span>
                    </div>
                    <div>
                      <h5 className="font-medium">Create Urgency</h5>
                      <p className="text-sm text-muted-foreground">
                        Give people a reason to act now rather than later through limited-time offers or scarcity.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">4</span>
                    </div>
                    <div>
                      <h5 className="font-medium">Use Social Proof</h5>
                      <p className="text-sm text-muted-foreground">
                        Include testimonials, reviews, or statistics to build credibility and trust.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Ethical Considerations:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm">
                        <strong>Be Truthful:</strong> Never make false claims or exaggerate benefits
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm">
                        <strong>Respect Privacy:</strong> Be transparent about data collection and usage
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm">
                        <strong>Avoid Manipulation:</strong> Persuade ethically without exploiting vulnerabilities
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
