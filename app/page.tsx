"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PenTool, MessageSquare, Package, BookOpen, Shield, Sparkles, Users, TrendingUp, Download } from "lucide-react"
import Link from "next/link"

const downloadPoster = (imagePath: string, fileName: string) => {
  const link = document.createElement("a")
  link.href = imagePath
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <PenTool className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-xl font-bold text-foreground">AI Copywriter's Toolkit</h1>
                <p className="text-sm text-muted-foreground">Professional Content Generation for Students</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-4">
                <Link href="/templates" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Templates
                </Link>
                <Link href="/ethics" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Ethics
                </Link>
              </nav>
              <Badge className="bg-primary text-primary-foreground border-primary">Educational Version</Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <img
                src="/modern-ai-copywriting-workspace-with-laptop--creat.jpg"
                alt="AI Copywriter's Toolkit - Professional Content Creation"
                className="w-full max-w-2xl mx-auto rounded-xl shadow-lg"
              />
            </div>
            <h2 className="font-heading text-4xl font-bold text-foreground mb-4 text-balance">
              Transform Your Writing with AI-Powered Copywriting Tools
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Master the art of persuasive writing with our comprehensive toolkit. Create high-converting marketing
              copy, viral social media content, and compelling product descriptions that drive results.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>10,000+ Students Trained</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Ethical AI Practices</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>95% Success Rate</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Tools Grid */}
        <section className="mb-12">
          <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Content Generation Tools</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Marketing Copy Tool */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <PenTool className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">Marketing Copy</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  Generate compelling headlines, email campaigns, and advertising copy that converts.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Headlines & Taglines</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Email Campaigns</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Ad Copy</span>
                  </div>
                </div>
                <Link href="/marketing">
                  <Button className="w-full" size="sm">
                    Start Creating
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Social Media Tool */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">Social Media Posts</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  Create engaging content for Instagram, Twitter, LinkedIn, and other platforms.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Instagram Captions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Twitter Threads</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>LinkedIn Posts</span>
                  </div>
                </div>
                <Link href="/social">
                  <Button className="w-full" size="sm">
                    Start Creating
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Product Descriptions Tool */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">Product Descriptions</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  Write persuasive product descriptions that highlight features and benefits.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>E-commerce Listings</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Feature Highlights</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Benefit-Focused Copy</span>
                  </div>
                </div>
                <Link href="/product">
                  <Button variant="outline" className="w-full bg-transparent" size="sm">
                    Start Creating
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Marketing Poster Templates Section */}
        <section className="mb-12">
          <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Marketing Poster Templates</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Download these professionally designed marketing posters for your copywriting projects. Perfect for
            presentations, social media, and portfolio showcases.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Poster 1 - Email Marketing */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/professional-email-marketing-poster-with-modern-ty.jpg"
                    alt="Email Marketing Mastery Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">Email Marketing Mastery</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Professional poster showcasing email campaign strategies and conversion tips.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/professional-email-marketing-poster-with-modern-ty.jpg",
                        "email-marketing-mastery-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Poster 2 - Social Media */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/vibrant-social-media-marketing-poster-with-instagr.jpg"
                    alt="Social Media Content Strategy Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">Social Media Content Strategy</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Eye-catching poster with platform-specific content creation guidelines.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/vibrant-social-media-marketing-poster-with-instagr.jpg",
                        "social-media-strategy-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Poster 3 - Product Copy */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/sleek-product-description-poster-with-e-commerce-e.jpg"
                    alt="Product Description Excellence Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">Product Description Excellence</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Comprehensive guide to writing compelling product descriptions that sell.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/sleek-product-description-poster-with-e-commerce-e.jpg",
                        "product-description-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Poster 4 - AI Ethics */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/professional-ai-ethics-poster-with-shield-icons--t.jpg"
                    alt="AI Ethics in Copywriting Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">AI Ethics in Copywriting</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Essential guidelines for responsible AI usage in content creation.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/professional-ai-ethics-poster-with-shield-icons--t.jpg",
                        "ai-ethics-copywriting-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Poster 5 - Conversion Optimization */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/dynamic-conversion-optimization-poster-with-charts.jpg"
                    alt="Conversion Copywriting Secrets Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">Conversion Copywriting Secrets</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Proven techniques to boost conversion rates through strategic copywriting.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/dynamic-conversion-optimization-poster-with-charts.jpg",
                        "conversion-copywriting-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Poster 6 - Brand Voice */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src="/elegant-brand-voice-poster-with-typography-samples.jpg"
                    alt="Brand Voice Development Poster"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-2">Brand Voice Development</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Master the art of creating consistent, memorable brand personalities.
                  </p>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      downloadPoster(
                        "/elegant-brand-voice-poster-with-typography-samples.jpg",
                        "brand-voice-development-poster.jpg",
                      )
                    }
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Poster
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Learning Resources */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-2xl font-semibold text-foreground">Learning Resources</h3>
            <Link href="/templates">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/10">
                View All Resources
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-lg">Template Library</CardTitle>
                    <CardDescription>Pre-built templates for common copywriting scenarios</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Access professionally crafted templates for emails, ads, social posts, and more. Each template
                  includes guidance on customization and best practices.
                </p>
                <Link href="/templates">
                  <Button variant="outline" size="sm">
                    Browse Templates
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-lg">Ethical AI Guidelines</CardTitle>
                    <CardDescription>Learn responsible AI usage in content creation</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Understand the ethical implications of AI-generated content, including transparency, authenticity, and
                  responsible usage in professional contexts.
                </p>
                <Link href="/ethics">
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Quick Start Section */}
        <section className="bg-card/30 rounded-xl p-8 border border-border/50">
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
              Start Creating Professional Copy Today
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Join thousands of students who have transformed their writing skills with our AI-powered toolkit. Create
              compelling content that converts, engages, and drives real business results.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/marketing">
                <Button size="lg" className="px-8">
                  Create Your First Campaign
                </Button>
              </Link>
              <Link href="/templates">
                <Button variant="outline" size="lg" className="px-8 bg-transparent">
                  Download Free Templates
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/30 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">AI Copywriter's Toolkit - Educational Version</p>
            <p>Designed for students learning professional content creation with ethical AI practices.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
