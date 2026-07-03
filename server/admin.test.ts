import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import { adminCredentials } from "../drizzle/schema";
import crypto from "crypto";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

describe("Admin Authentication", () => {
  const testUsername = process.env.ADMIN_USERNAME || "admin";
  const testPassword = process.env.ADMIN_PASSWORD || "password123";

  beforeAll(async () => {
    // Initialize admin credentials in the database
    const db = await getDb();
    if (!db) {
      console.warn("Database not available for admin test");
      return;
    }

    try {
      // Check if admin already exists
      const existing = await db
        .select()
        .from(adminCredentials)
        .where(({ username }) => username === testUsername)
        .limit(1);

      if (existing.length === 0) {
        // Insert admin credentials
        await db.insert(adminCredentials).values({
          username: testUsername,
          passwordHash: hashPassword(testPassword),
        });
        console.log("Admin credentials initialized");
      } else {
        console.log("Admin credentials already exist");
      }
    } catch (error) {
      console.error("Failed to initialize admin credentials:", error);
    }
  });

  it("should successfully login with correct credentials", async () => {
    const ctx = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    const result = await caller.admin.login({
      username: testUsername,
      password: testPassword,
    });

    expect(result).toHaveProperty("success", true);
    expect(result).toHaveProperty("adminId");
  });

  it("should fail login with incorrect password", async () => {
    const ctx = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    try {
      await caller.admin.login({
        username: testUsername,
        password: "wrongpassword",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Invalid credentials");
    }
  });

  it("should fail login with non-existent username", async () => {
    const ctx = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    try {
      await caller.admin.login({
        username: "nonexistent",
        password: testPassword,
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Invalid credentials");
    }
  });
});
