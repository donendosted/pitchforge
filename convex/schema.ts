import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  projects: defineTable({
    userId: v.string(), repositoryUrl: v.string(), repositoryOwner: v.string(), repositoryName: v.string(),
    repositoryMetadata: v.optional(v.any()), repositoryAnalysis: v.optional(v.any()), title: v.string(),
    description: v.string(), configuration: v.any(), status: v.string(), scenes: v.array(v.any()),
    createdAt: v.string(), updatedAt: v.string(),
  }).index("by_user", ["userId"]).index("by_user_status", ["userId", "status"]),
});
