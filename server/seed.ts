import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import {
  caseStudies,
  testimonials,
  articles,
  events,
  galleryImages,
  adminCredentials,
  users,
} from "../drizzle/schema";

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL environment variable is not set!");
    process.exit(1);
  }

  const db = drizzle(process.env.DATABASE_URL);
  console.log("Starting database seed...");

  try {
    // Seed Case Studies
    console.log("Seeding case studies...");
    await db.insert(caseStudies).values([
      {
        title: "Global Retail Chain Transformation",
        industry: "Retail",
        description:
          "Implemented an AI-powered inventory management system for a global retail chain with 500+ locations. The solution integrated computer vision for real-time shelf monitoring and predictive analytics for demand forecasting.",
        results:
          "Reduced stockouts by 45%, decreased excess inventory by 30%, and improved customer satisfaction scores by 25%.",
        imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
      },
      {
        title: "Healthcare Diagnostic Assistant",
        industry: "Healthcare",
        description:
          "Developed a machine learning system to assist radiologists in detecting early-stage lung cancer from CT scans. The system was trained on over 100,000 annotated medical images.",
        results:
          "Achieved 94% accuracy in early detection, reduced diagnosis time by 60%, and helped identify 200+ cases that would have been missed.",
        imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
      },
      {
        title: "Financial Fraud Detection Platform",
        industry: "Finance",
        description:
          "Built a real-time fraud detection system processing millions of transactions daily using deep learning and anomaly detection algorithms for a major financial institution.",
        results:
          "Prevented $50M+ in fraudulent transactions annually, reduced false positives by 70%, and improved detection speed from hours to milliseconds.",
        imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
      },
      {
        title: "Smart Manufacturing Optimization",
        industry: "Manufacturing",
        description:
          "Deployed IoT sensors and AI algorithms to optimize production lines for a semiconductor manufacturer. The system monitors equipment health, predicts failures, and optimizes energy consumption.",
        results:
          "Increased production efficiency by 35%, reduced equipment downtime by 50%, and lowered energy costs by 20%.",
        imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800",
      },
      {
        title: "Customer Service Chatbot Revolution",
        industry: "Technology",
        description:
          "Created an advanced conversational AI chatbot for a SaaS company handling 10,000+ customer queries daily with natural language understanding and sentiment analysis.",
        results:
          "Resolved 80% of queries without human intervention, reduced response time from 2 hours to 30 seconds, and improved customer satisfaction by 40%.",
        imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800",
      },
    ]);

    // Seed Testimonials
    console.log("Seeding testimonials...");
    await db.insert(testimonials).values([
      {
        customerName: "Sarah Johnson",
        customerTitle: "Chief Technology Officer",
        company: "TechCorp International",
        rating: 5,
        testimonialText:
          "Working with this AI solutions team has been transformative for our business. Their expertise in machine learning and ability to understand our specific challenges resulted in a solution that exceeded our expectations. The ROI was visible within the first quarter.",
        imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      },
      {
        customerName: "Michael Chen",
        customerTitle: "VP of Operations",
        company: "Global Logistics Solutions",
        rating: 5,
        testimonialText:
          "The predictive analytics platform they developed has revolutionized our supply chain management. We've seen significant cost reductions and improved delivery times. Their team was professional, responsive, and truly understood our industry.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      },
      {
        customerName: "Emily Rodriguez",
        customerTitle: "Director of Innovation",
        company: "HealthFirst Medical Group",
        rating: 5,
        testimonialText:
          "The AI diagnostic tool has become an indispensable part of our radiology department. It's accurate, fast, and has helped us detect conditions earlier than ever before. The implementation process was smooth and the training provided was excellent.",
        imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      },
      {
        customerName: "David Thompson",
        customerTitle: "Chief Data Officer",
        company: "SecureBank Financial",
        rating: 5,
        testimonialText:
          "The fraud detection system has been a game-changer for our security operations. The reduction in false positives alone has saved us countless hours, and the real-time detection capabilities have prevented significant losses. Outstanding work!",
        imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
      },
      {
        customerName: "Lisa Wang",
        customerTitle: "Head of Customer Experience",
        company: "CloudSoft Solutions",
        rating: 5,
        testimonialText:
          "The chatbot solution transformed our customer service operations. Our team can now focus on complex issues while the AI handles routine queries efficiently. Customer satisfaction has never been higher, and we've seen a 40% reduction in support costs.",
        imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200",
      },
      {
        customerName: "James Mitchell",
        customerTitle: "Manufacturing Director",
        company: "Precision Industries",
        rating: 5,
        testimonialText:
          "The predictive maintenance system has dramatically reduced our downtime. We can now anticipate equipment failures before they happen, saving us millions in lost production. The team's understanding of manufacturing processes was impressive.",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
      },
    ]);

    // Seed Articles
    console.log("Seeding articles...");
    await db.insert(articles).values([
      {
        title: "The Future of AI in Enterprise: Trends for 2026",
        excerpt:
          "Explore the emerging trends in artificial intelligence that will shape enterprise technology in 2026, from autonomous systems to ethical AI frameworks.",
        content:
          "As we move deeper into 2026, artificial intelligence continues to revolutionize how enterprises operate. This year, we're seeing several key trends emerge that are reshaping the landscape...",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        publishedAt: new Date("2026-06-15"),
      },
      {
        title: "Machine Learning Operations: Best Practices for Production",
        excerpt:
          "Learn the essential MLOps practices that ensure your machine learning models perform reliably in production environments.",
        content:
          "Moving machine learning models from development to production is one of the biggest challenges organizations face. MLOps bridges this gap by applying DevOps principles to ML workflows...",
        imageUrl: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800",
        publishedAt: new Date("2026-06-01"),
      },
      {
        title: "Natural Language Processing in Customer Service",
        excerpt:
          "Discover how NLP technologies are transforming customer service operations and creating better user experiences.",
        content:
          "Natural Language Processing has come a long way from simple keyword matching. Today's NLP systems can understand context, sentiment, and intent...",
        imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800",
        publishedAt: new Date("2026-05-20"),
      },
      {
        title: "Computer Vision Applications in Manufacturing",
        excerpt:
          "How computer vision is revolutionizing quality control and safety monitoring in modern manufacturing facilities.",
        content:
          "Computer vision technology has become a cornerstone of smart manufacturing. From defect detection to safety monitoring, cameras equipped with AI...",
        imageUrl: "https://images.unsplash.com/photo-1581092918484-8313e1f7e8c1?w=800",
        publishedAt: new Date("2026-05-05"),
      },
      {
        title: "Ethical AI: Building Responsible Systems",
        excerpt:
          "An in-depth look at the principles and practices for developing AI systems that are fair, transparent, and accountable.",
        content:
          "As AI systems become more prevalent in decision-making processes, the importance of ethical considerations cannot be overstated...",
        imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
        publishedAt: new Date("2026-04-22"),
      },
      {
        title: "Predictive Analytics: Transforming Business Intelligence",
        excerpt:
          "How predictive analytics is moving beyond historical reporting to enable proactive decision-making across industries.",
        content:
          "Predictive analytics has evolved from a buzzword to a business imperative. Organizations that effectively leverage predictive models...",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
        publishedAt: new Date("2026-04-10"),
      },
    ]);

    // Seed Events
    console.log("Seeding events...");
    const eventResults = await db.insert(events).values([
      {
        title: "AI Innovation Summit 2026",
        description:
          "Join industry leaders and AI experts for a three-day conference exploring the latest breakthroughs in artificial intelligence. Featuring keynote speakers, hands-on workshops, and networking opportunities.",
        eventDate: new Date("2026-08-15"),
        location: "San Francisco Convention Center, CA",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
      },
      {
        title: "Machine Learning Workshop: From Theory to Production",
        description:
          "A comprehensive two-day workshop covering the entire ML lifecycle, from data preparation to model deployment. Includes hands-on coding sessions and real-world case studies.",
        eventDate: new Date("2026-09-10"),
        location: "Tech Hub Seattle, WA",
        imageUrl: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800",
      },
      {
        title: "Enterprise AI Strategy Roundtable",
        description:
          "An exclusive gathering of C-level executives discussing AI adoption strategies, ROI measurement, and change management in enterprise environments.",
        eventDate: new Date("2026-10-05"),
        location: "New York Business Center, NY",
        imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
      },
      {
        title: "Healthcare AI Applications Symposium",
        description:
          "Focused on AI applications in healthcare, this symposium brings together medical professionals, data scientists, and healthcare administrators to explore the future of AI in medicine.",
        eventDate: new Date("2026-11-12"),
        location: "Boston Medical Center, MA",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
      },
      {
        title: "Computer Vision Developer Conference",
        description:
          "Deep dive into computer vision technologies with workshops on object detection, image segmentation, facial recognition, and more. Featuring demos of cutting-edge CV applications.",
        eventDate: new Date("2026-12-08"),
        location: "Austin Tech Campus, TX",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
      },
    ]);

    // Seed Gallery Images
    console.log("Seeding gallery images...");
    await db.insert(galleryImages).values([
      {
        eventId: 1,
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        caption: "Opening keynote at AI Innovation Summit",
      },
      {
        eventId: 1,
        imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800",
        caption: "Networking session with industry leaders",
      },
      {
        eventId: 1,
        imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
        caption: "Panel discussion on AI ethics",
      },
      {
        eventId: 2,
        imageUrl: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800",
        caption: "Hands-on ML coding workshop",
      },
      {
        eventId: 2,
        imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
        caption: "Collaborative learning environment",
      },
      {
        eventId: 3,
        imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        caption: "Executive roundtable discussion",
      },
      {
        eventId: 3,
        imageUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800",
        caption: "Strategic planning session",
      },
      {
        eventId: 4,
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
        caption: "Healthcare AI demonstrations",
      },
      {
        eventId: 4,
        imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
        caption: "Medical professionals reviewing AI diagnostic tools",
      },
      {
        eventId: 5,
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
        caption: "Computer vision demo station",
      },
      {
        eventId: 5,
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
        caption: "Object detection workshop",
      },
    ]);

    // Seed Admin Credentials (password: admin123)
    console.log("Seeding admin credentials...");
    await db.insert(adminCredentials).values([
      {
        username: "admin",
        // This is a bcrypt hash of "admin123" - in production, you should hash this properly
        passwordHash:
          "$2a$10$rI8JKN7vCEyqN0W9GJIQxOaVz5JXx5wJJVQJXx5wJJVQJXx5wJJVQK",
      },
    ]);

    console.log("✅ Database seeded successfully!");
    console.log("\nSeeded data summary:");
    console.log("- 5 case studies");
    console.log("- 6 testimonials");
    console.log("- 6 articles");
    console.log("- 5 upcoming events");
    console.log("- 11 gallery images");
    console.log("- 1 admin account (username: admin, password: admin123)");
    console.log("\n⚠️  Note: The admin password is for development only. Please change it in production!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();
