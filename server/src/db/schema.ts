import { serial, text, pgTable, timestamp } from 'drizzle-orm/pg-core';

export const agentsTable = pgTable('agents', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(), // Unique constraint for agent names
  description: text('description').notNull(),
  goal: text('goal').notNull(),
  tools: text('tools').notNull(), // Text field for listing capabilities
  configuration: text('configuration').notNull().default('{}'), // JSON string with default empty object
  workflow_instructions: text('workflow_instructions').notNull(), // Multi-line text for instructions
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schema
export type Agent = typeof agentsTable.$inferSelect; // For SELECT operations
export type NewAgent = typeof agentsTable.$inferInsert; // For INSERT operations

// Important: Export all tables for proper query building
export const tables = { agents: agentsTable };