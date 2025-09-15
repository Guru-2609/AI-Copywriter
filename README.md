# 🚀 AI Copywriter's Toolkit

A professional AI-powered copywriting toolkit designed for students to learn and master marketing content creation. This educational platform provides structured templates, ethical AI guidelines, and hands-on tools for generating marketing copy, social media posts, and product descriptions.

![AI Copywriter's Toolkit](public/modern-ai-copywriting-workspace-with-laptop--creat.jpg)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Module Descriptions](#module-descriptions)
- [Usage Guide](#usage-guide)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Functionality
- **Marketing Copy Generator** - Create compelling marketing content with AI assistance
- **Social Media Post Creator** - Generate engaging posts for various platforms
- **Product Description Writer** - Craft persuasive product descriptions
- **Template Library** - Access 50+ professional copywriting templates
- **Ethics Guidelines** - Learn responsible AI usage in content creation
- **Downloadable Posters** - Get marketing materials for offline use

### Educational Focus
- **Structured Learning** - Step-by-step guidance for beginners
- **Professional Tips** - Industry best practices and insights
- **Real-world Examples** - Practical applications and case studies
- **Interactive Tools** - Hands-on experience with AI copywriting

## 🛠 Tech Stack

- **Frontend Framework**: Next.js 14.2.25 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Component Library**: Radix UI + shadcn/ui
- **Language**: TypeScript
- **Icons**: Lucide React
- **Fonts**: Space Grotesk, Inter
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher) or **yarn** (version 1.22 or higher)
- **Git** (for cloning the repository)

### Check Your Versions
\`\`\`bash
node --version
npm --version
git --version
\`\`\`

## 🚀 Installation

### Step 1: Clone the Repository
\`\`\`bash
git clone https://github.com/yourusername/ai-copywriter-toolkit.git
cd ai-copywriter-toolkit
\`\`\`

### Step 2: Install Dependencies
\`\`\`bash
# Using npm
npm install

# Or using yarn
yarn install
\`\`\`

### Step 3: Environment Setup (Optional)
If you plan to integrate with AI services, create a `.env.local` file:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Add your environment variables:
\`\`\`env
# AI Service API Keys (optional for basic functionality)
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

## 🏃‍♂️ Running the Project

### Development Mode
\`\`\`bash
# Start the development server
npm run dev

# Or with yarn
yarn dev
\`\`\`

The application will be available at `http://localhost:3000`

### Production Build
\`\`\`bash
# Build the application
npm run build

# Start the production server
npm start

# Or with yarn
yarn build
yarn start
\`\`\`

### Other Useful Commands
\`\`\`bash
# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
\`\`\`

## 📁 Project Structure

\`\`\`
ai-copywriter-toolkit/
├── app/                          # Next.js App Router pages
│   ├── ethics/                   # AI Ethics guidelines page
│   ├── marketing/                # Marketing copy generator
│   ├── product/                  # Product description tool
│   ├── social/                   # Social media post creator
│   ├── templates/                # Template library
│   ├── globals.css              # Global styles and design tokens
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Homepage
├── components/                   # Reusable UI components
│   ├── ui/                      # shadcn/ui components
│   ├── copy-generator.tsx       # Main copy generation component
│   ├── ethics-guide.tsx         # Ethics education component
│   └── template-library.tsx     # Template management component
├── hooks/                       # Custom React hooks
│   ├── use-mobile.tsx          # Mobile detection hook
│   └── use-toast.ts            # Toast notification hook
├── lib/                         # Utility functions
│   └── utils.ts                # Common utilities (cn function, etc.)
├── public/                      # Static assets
│   ├── *.jpg                   # Marketing poster images
│   └── favicon.ico             # Site favicon
├── package.json                # Project dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # Project documentation
\`\`\`

## 🔧 Module Descriptions

### Core Modules

#### `/app/page.tsx`
- **Purpose**: Main landing page and dashboard
- **Features**: Hero section, feature overview, downloadable posters
- **Components**: Statistics display, feature cards, poster gallery

#### `/components/copy-generator.tsx`
- **Purpose**: Universal copy generation interface
- **Features**: Template selection, AI-powered generation, export options
- **Props**: `type` (marketing/social/product), `templates`, `onGenerate`

#### `/components/template-library.tsx`
- **Purpose**: Template browsing and management
- **Features**: Category filtering, template preview, customization
- **Data**: 50+ professional copywriting templates

#### `/components/ethics-guide.tsx`
- **Purpose**: AI ethics education component
- **Features**: Interactive guidelines, best practices, case studies
- **Topics**: Transparency, bias prevention, content authenticity

### Page Modules

#### `/app/marketing/page.tsx`
- **Purpose**: Marketing copy generation tool
- **Templates**: Email campaigns, ad copy, landing pages
- **Features**: A/B testing suggestions, conversion optimization tips

#### `/app/social/page.tsx`
- **Purpose**: Social media content creator
- **Platforms**: Instagram, Twitter, LinkedIn, Facebook
- **Features**: Platform-specific optimization, hashtag suggestions

#### `/app/product/page.tsx`
- **Purpose**: Product description generator
- **Types**: E-commerce, SaaS, physical products
- **Features**: SEO optimization, benefit highlighting

#### `/app/templates/page.tsx`
- **Purpose**: Template library interface
- **Categories**: Marketing, Social, Product, Email
- **Features**: Search, filter, favorite templates

#### `/app/ethics/page.tsx`
- **Purpose**: AI ethics education center
- **Content**: Guidelines, best practices, case studies
- **Interactive**: Quizzes, scenarios, certification

### Utility Modules

#### `/lib/utils.ts`
- **Purpose**: Common utility functions
- **Functions**: `cn()` for className merging, formatting helpers
- **Dependencies**: clsx, tailwind-merge

#### `/hooks/use-mobile.tsx`
- **Purpose**: Responsive design hook
- **Returns**: Boolean indicating mobile viewport
- **Usage**: Conditional rendering for mobile/desktop

#### `/hooks/use-toast.ts`
- **Purpose**: Toast notification system
- **Features**: Success, error, warning, info toasts
- **Integration**: Radix UI Toast primitive

## 📖 Usage Guide

### For Students

1. **Start with Templates**: Browse the template library to understand different copywriting formats
2. **Use Generators**: Try the marketing, social, and product description tools
3. **Learn Ethics**: Review the AI ethics guidelines before creating content
4. **Practice**: Use the interactive tools to generate and refine your copy
5. **Download Resources**: Get the marketing posters for offline reference

### For Educators

1. **Classroom Integration**: Use the toolkit as a hands-on learning platform
2. **Assignment Creation**: Assign specific copywriting challenges using the tools
3. **Ethics Discussion**: Use the ethics module for responsible AI discussions
4. **Progress Tracking**: Monitor student engagement with different modules

### For Developers

1. **Customization**: Modify templates and add new copywriting categories
2. **Integration**: Connect with AI services for enhanced generation
3. **Extension**: Add new tools and educational modules
4. **Deployment**: Deploy to Vercel or your preferred platform

## 🤝 Contributing

We welcome contributions to improve the AI Copywriter's Toolkit! Here's how you can help:

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

### Contribution Guidelines
- Follow the existing code style and conventions
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting
- Write clear, descriptive commit messages

### Areas for Contribution
- New copywriting templates
- Additional AI integrations
- Enhanced educational content
- Accessibility improvements
- Performance optimizations
- Bug fixes and improvements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Radix UI** for accessible UI primitives
- **Tailwind CSS** for the utility-first styling approach
- **Next.js** team for the amazing React framework
- **Vercel** for seamless deployment and hosting

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/ai-copywriter-toolkit/issues) page
2. Create a new issue with detailed information
3. Join our community discussions
4. Contact the maintainers

---

**Made with ❤️ for students learning the art of copywriting**

*Happy Writing! 🚀*
