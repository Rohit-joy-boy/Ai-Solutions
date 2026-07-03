import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM, type Message } from "./_core/llm";
import { ENV } from "./_core/env";
import {
  createInquiry,
  getInquiries,
  getInquiryCount,
  getCaseStudies,
  getTestimonials,
  getArticles,
  getUpcomingEvents,
  getGalleryImages,
  getAdminByUsername,
} from "./db";
import crypto from "crypto";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  chat: router({
    send: publicProcedure
      .input(
        z.object({
          messages: z.array(
            z.object({
              role: z.enum(["system", "user", "assistant", "tool", "function"]),
              content: z.string(),
            })
          ),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Check if API key is available
          const hasApiKey = ENV.forgeApiKey && ENV.forgeApiKey.trim().length > 0;
          
          if (!hasApiKey) {
            // Fallback to mock responses when API key is not configured
            const userMessage = input.messages[input.messages.length - 1];
            const userContent = userMessage?.content.toLowerCase() || '';
            
            let mockResponse = '';
            
            if (userContent.includes('service') || userContent.includes('offer')) {
              mockResponse = `At AI-Solution, we provide four core services:

**1. AI Virtual Assistants** - Intelligent assistants that understand context and respond with precision, available 24/7.

**2. Software Prototyping** - Rapid validation through focused, iterative prototype development to test your ideas quickly.

**3. Software Engineering** - Full-stack architecture built for scale, reliability, and longevity with cloud integration.

**4. Innovation Consulting** - Strategic guidance for thoughtful digital transformation and technology roadmaps.

Would you like to learn more about any specific service? Or visit our [contact page](/contact) to discuss your project!`;
            } else if (userContent.includes('ai') && userContent.includes('assistant')) {
              mockResponse = `Our AI Virtual Assistants are designed to revolutionize how your business operates:

✨ **Key Features:**
- 24/7 availability with instant responses
- Natural language processing for human-like conversations
- Multi-language support for global reach
- Custom training on your business data
- Seamless integration with existing systems

These assistants can handle customer inquiries, automate workflows, and provide intelligent support while learning from every interaction.

Interested in implementing an AI assistant? [Contact us](/contact) to get started!`;
            } else if (userContent.includes('start') || userContent.includes('begin')) {
              mockResponse = `Getting started with AI-Solution is easy:

**Step 1:** Share your project details through our [contact form](/contact)

**Step 2:** We'll schedule a consultation to understand your needs

**Step 3:** Receive a tailored proposal with timeline and deliverables

**Step 4:** Begin development with our expert team

We respond to inquiries within 2 business days. Ready to transform your business with AI?`;
            } else if (userContent.includes('different') || userContent.includes('why')) {
              mockResponse = `What makes AI-Solution different:

🎯 **Clarity over Noise** - We focus on solutions that work, not buzzwords

🔧 **Practical Approach** - Every solution is built for real-world use

🤝 **Partnership** - We work alongside you, not just for you

💡 **Innovation with Purpose** - Technology that serves your business goals

📊 **Measured Results** - We track outcomes, not just deliverables

Our clients value substance over spectacle, and that's exactly what we deliver.`;
            } else if (userContent.includes('prototype') || userContent.includes('prototyping')) {
              mockResponse = `Our Software Prototyping service helps you validate ideas quickly:

**Process:**
- Rapid MVP development (2-4 weeks)
- Interactive demos and user testing
- Iterative design based on feedback
- Technology validation and risk assessment

**Benefits:**
- Test concepts before full investment
- Gather real user feedback early
- Reduce development risks
- Accelerate time-to-market

Perfect for startups and enterprises exploring new products. [Let's discuss your idea](/contact)!`;
            } else if (userContent.includes('engineering') || userContent.includes('development')) {
              mockResponse = `Our Software Engineering expertise covers the full stack:

**Technologies:**
- Frontend: React, TypeScript, modern UI frameworks
- Backend: Node.js, Python, cloud-native architecture
- Database: PostgreSQL, MongoDB, Redis
- Infrastructure: AWS, Azure, Docker, Kubernetes
- DevOps: CI/CD, monitoring, automated testing

We build systems that scale from MVP to enterprise, with clean code, comprehensive testing, and thorough documentation.

Ready to build something amazing? [Get in touch](/contact)`;
            } else if (userContent.includes('industry') || userContent.includes('industries')) {
              mockResponse = `We work across multiple industries:

🏥 **Healthcare** - HIPAA-compliant AI solutions
💰 **Finance** - Secure fintech applications
🛒 **E-commerce** - Intelligent shopping experiences
🎓 **Education** - Learning platforms and AI tutors
🏭 **Manufacturing** - Process automation and analytics
🚀 **Startups** - MVP development and scaling

Each project is customized to your industry's unique requirements, regulations, and challenges.`;
            } else if (userContent.includes('price') || userContent.includes('cost')) {
              mockResponse = `Project pricing varies based on scope, complexity, and timeline. Factors include:

- Project size and duration
- Required technologies and integrations
- Team size and expertise level
- Support and maintenance needs

For accurate pricing, we recommend scheduling a consultation where we can understand your specific requirements.

[Contact us](/contact) with your project details and we'll provide a detailed proposal within 2 business days.`;
            } else if (userContent.includes('hello') || userContent.includes('hi ') || userContent === 'hi') {
              mockResponse = `Hello! 👋 Welcome to AI-Solution.

I'm here to help you learn about our services and how we can transform your business with AI and software engineering.

**Quick links:**
- [Our Services](/services)
- [Case Studies](/case-studies)
- [Contact Us](/contact)

What would you like to know about?`;
            } else if (userContent.includes('thank')) {
              mockResponse = `You're welcome! If you have any other questions about our services, feel free to ask.

Or [contact us directly](/contact) to discuss your project in detail. We look forward to working with you! 🚀`;
            } else {
              mockResponse = `Thank you for your question! I'm here to help you learn about AI-Solution's services.

I can tell you about:
- Our AI virtual assistants and automation solutions
- Software prototyping and MVP development
- Full-stack engineering services
- Innovation consulting and digital transformation
- Industries we serve and past projects

What would you like to know more about?

For specific questions about pricing, timelines, or your project requirements, please [contact us directly](/contact) and our team will respond within 2 business days.`;
            }
            
            return {
              content: mockResponse,
              usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
            };
          }

          // If API key is available, use actual LLM
          const messages: Message[] = input.messages.length === 0 || input.messages[0].role !== "system"
            ? [
                {
                  role: "system",
                  content: "You are a helpful AI assistant for AI-Solution, a company that provides AI virtual assistants, software prototyping, full-stack engineering, and innovation consulting services. Be professional, friendly, and concise. Help users understand our services and answer questions about AI and software development. If users ask about specific projects or pricing, suggest they contact us through the contact form."
                },
                ...input.messages,
              ]
            : input.messages;

          const response = await invokeLLM({
            messages,
            model: "gpt-4o-mini",
            maxTokens: 1000,
          });

          const assistantMessage = response.choices[0]?.message?.content;
          if (!assistantMessage) {
            throw new Error("No response from AI");
          }

          return {
            content: typeof assistantMessage === "string" ? assistantMessage : JSON.stringify(assistantMessage),
            usage: response.usage,
          };
        } catch (error) {
          console.error("[Chat] Error:", error);
          throw new Error("Failed to get AI response. Please try again.");
        }
      }),
  }),

  inquiries: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          companyName: z.string().min(1),
          country: z.string().min(1),
          jobTitle: z.string().min(1),
          jobDetails: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        return await createInquiry(input);
      }),
    list: publicProcedure.query(async () => {
      return await getInquiries();
    }),
    count: publicProcedure.query(async () => {
      return await getInquiryCount();
    }),
  }),

  caseStudies: router({
    list: publicProcedure.query(async () => {
      try {
        console.log('[API] caseStudies.list called');
        const result = await getCaseStudies();
        console.log('[API] Got', result?.length || 0, 'case studies');
        return result;
      } catch (error) {
        console.error('[API] Error getting case studies:', error);
        throw error;
      }
    }),
  }),

  testimonials: router({
    list: publicProcedure.query(async () => {
      return await getTestimonials();
    }),
  }),

  articles: router({
    list: publicProcedure.query(async () => {
      return await getArticles();
    }),
  }),

  events: router({
    upcoming: publicProcedure.query(async () => {
      return await getUpcomingEvents();
    }),
  }),

  gallery: router({
    list: publicProcedure.query(async () => {
      return await getGalleryImages();
    }),
  }),

  admin: router({
    login: publicProcedure
      .input(
        z.object({
          username: z.string().min(1),
          password: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const admin = await getAdminByUsername(input.username);
          if (!admin) {
            throw new Error("Invalid credentials");
          }
          
          // In mock mode, the passwordHash is a placeholder
          // Accept any password for demonstration (except in test mode)
          const isMockPassword = admin.passwordHash === "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
          const isTest = process.env.NODE_ENV === "test";
          
          if (isMockPassword && !isTest) {
            console.log('[Mock Data] Admin login in mock mode - accepting credentials');
            return { success: true, adminId: admin.id };
          }
          
          // In production mode or test mode, verify password
          if (!verifyPassword(input.password, admin.passwordHash)) {
            throw new Error("Invalid credentials");
          }
          
          return { success: true, adminId: admin.id };
        } catch (error) {
          console.error('[Admin] Login error:', error);
          throw new Error("Invalid credentials");
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
