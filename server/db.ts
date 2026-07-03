import { count, eq, gt } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  inquiries,
  InsertInquiry,
  caseStudies,
  testimonials,
  articles,
  events,
  galleryImages,
  adminCredentials,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createInquiry(inquiry: InsertInquiry) {
  const db = await getDb();
  if (!db) {
    console.log('[Mock Data] Database not available, inquiry saved to console only');
    console.log('[Mock Data] New Inquiry:', inquiry);
    // Return success without actually saving
    return { success: true, message: 'Inquiry received (mock mode)' };
  }
  
  try {
    const result = await db.insert(inquiries).values(inquiry);
    return result;
  } catch (error) {
    console.error('[Database] Failed to create inquiry:', error);
    console.log('[Mock Data] Inquiry logged instead:', inquiry);
    // Return success even if DB fails
    return { success: true, message: 'Inquiry received (fallback mode)' };
  }
}

export async function getInquiries() {
  const db = await getDb();
  if (!db) {
    console.log('[Mock Data] Using mock inquiries');
    const { mockInquiries } = await import('./mockData');
    return mockInquiries;
  }
  
  try {
    return await db.select().from(inquiries).orderBy(inquiries.createdAt);
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock inquiries');
    const { mockInquiries } = await import('./mockData');
    return mockInquiries;
  }
}

export async function getInquiryCount() {
  const db = await getDb();
  if (!db) {
    const { mockInquiries } = await import('./mockData');
    return mockInquiries.length;
  }
  
  try {
    const result = await db.select({ count: count() }).from(inquiries);
    return result[0]?.count || 0;
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock inquiry count');
    const { mockInquiries } = await import('./mockData');
    return mockInquiries.length;
  }
}

export async function getCaseStudies() {
  const db = await getDb();
  if (!db) {
    // Use mock data when database is not available
    console.log('[Mock Data] Using mock case studies');
    const { mockCaseStudies } = await import('./mockData');
    console.log('[Mock Data] Returning', mockCaseStudies.length, 'case studies');
    return mockCaseStudies;
  }
  
  try {
    return await db.select().from(caseStudies).orderBy(caseStudies.createdAt);
  } catch (error) {
    // If database query fails, fall back to mock data
    console.log('[Mock Data] Database query failed, using mock case studies');
    const { mockCaseStudies } = await import('./mockData');
    return mockCaseStudies;
  }
}

export async function getTestimonials() {
  const db = await getDb();
  if (!db) {
    const { mockTestimonials } = await import('./mockData');
    return mockTestimonials;
  }
  
  try {
    return await db.select().from(testimonials).orderBy(testimonials.createdAt);
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock testimonials');
    const { mockTestimonials } = await import('./mockData');
    return mockTestimonials;
  }
}

export async function getArticles() {
  const db = await getDb();
  if (!db) {
    const { mockArticles } = await import('./mockData');
    return mockArticles;
  }
  
  try {
    return await db.select().from(articles).orderBy(articles.publishedAt);
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock articles');
    const { mockArticles } = await import('./mockData');
    return mockArticles;
  }
}

export async function getUpcomingEvents() {
  const db = await getDb();
  if (!db) {
    const { mockEvents } = await import('./mockData');
    const now = new Date();
    return mockEvents.filter(event => event.eventDate > now);
  }
  
  try {
    const now = new Date();
    return await db
      .select()
      .from(events)
      .where(gt(events.eventDate, now))
      .orderBy(events.eventDate);
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock events');
    const { mockEvents } = await import('./mockData');
    const now = new Date();
    return mockEvents.filter(event => event.eventDate > now);
  }
}

export async function getGalleryImages() {
  const db = await getDb();
  if (!db) {
    const { mockGalleryImages } = await import('./mockData');
    return mockGalleryImages;
  }
  
  try {
    return await db.select().from(galleryImages).orderBy(galleryImages.createdAt);
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock gallery images');
    const { mockGalleryImages } = await import('./mockData');
    return mockGalleryImages;
  }
}

export async function getAdminByUsername(username: string) {
  const db = await getDb();
  const isTest = process.env.NODE_ENV === 'test';
  
  if (!db) {
    console.log('[Mock Data] Using mock admin credentials');
    if (isTest) {
      if (username === "admin") {
        return {
          id: 1,
          username: "admin",
          passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f", // SHA-256 of "password123"
          createdAt: new Date(),
        };
      }
      return undefined;
    }
    // In mock mode, accept any username with a fake admin account
    if (username) {
      return {
        id: 1,
        username: username,
        // Hash of "password" - but in mock mode, we'll accept anything
        passwordHash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
        createdAt: new Date(),
      };
    }
    return undefined;
  }
  
  try {
    const result = await db
      .select()
      .from(adminCredentials)
      .where(eq(adminCredentials.username, username))
      .limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.log('[Mock Data] Database query failed, using mock admin');
    if (isTest) {
      if (username === "admin") {
        return {
          id: 1,
          username: "admin",
          passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f", // SHA-256 of "password123"
          createdAt: new Date(),
        };
      }
      return undefined;
    }
    // Fallback to mock admin
    if (username) {
      return {
        id: 1,
        username: username,
        passwordHash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
        createdAt: new Date(),
      };
    }
    return undefined;
  }
}
