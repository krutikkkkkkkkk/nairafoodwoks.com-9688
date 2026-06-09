import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Contact form submissions from the Naira Food Works website.
 */
export const contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type ContactMessage = typeof contactMessages.$inferSelect;
