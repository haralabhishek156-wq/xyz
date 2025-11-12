import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  posts: defineTable({
    title: v.string(),
    content: v.string(),
    excerpt: v.string(),
    authorId: v.id("users"),
    authorName: v.string(),
    slug: v.string(),
    tags: v.array(v.string()),
    published: v.boolean(),
    readTime: v.number(),
  })
    .index("by_published", ["published"])
    .index("by_author", ["authorId"])
    .index("by_slug", ["slug"]),

  comments: defineTable({
    postId: v.id("posts"),
    authorId: v.id("users"),
    authorName: v.string(),
    content: v.string(),
  }).index("by_post", ["postId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
