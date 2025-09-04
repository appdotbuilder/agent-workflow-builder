import { z } from 'zod';

// Agent definition schema with proper type handling
export const agentSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  goal: z.string(),
  tools: z.string(), // Text field for listing capabilities
  configuration: z.string(), // JSON string for key-value pairs/settings
  workflow_instructions: z.string(), // Multi-line text for step-by-step instructions
  created_at: z.coerce.date(), // Automatically converts string timestamps to Date objects
  updated_at: z.coerce.date()
});

export type Agent = z.infer<typeof agentSchema>;

// Input schema for creating agent definitions
export const createAgentInputSchema = z.object({
  name: z.string().min(1, "Agent name is required"),
  description: z.string().min(1, "Description is required"),
  goal: z.string().min(1, "Goal/Objective is required"),
  tools: z.string().min(1, "Tools/Capabilities are required"),
  configuration: z.string(), // Allow empty configuration
  workflow_instructions: z.string().min(1, "Workflow instructions are required")
});

export type CreateAgentInput = z.infer<typeof createAgentInputSchema>;

// Input schema for updating agent definitions
export const updateAgentInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Agent name is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  goal: z.string().min(1, "Goal/Objective is required").optional(),
  tools: z.string().min(1, "Tools/Capabilities are required").optional(),
  configuration: z.string().optional(), // Allow empty configuration
  workflow_instructions: z.string().min(1, "Workflow instructions are required").optional()
});

export type UpdateAgentInput = z.infer<typeof updateAgentInputSchema>;

// Schema for getting a single agent by ID
export const getAgentInputSchema = z.object({
  id: z.number()
});

export type GetAgentInput = z.infer<typeof getAgentInputSchema>;

// Schema for deleting an agent by ID
export const deleteAgentInputSchema = z.object({
  id: z.number()
});

export type DeleteAgentInput = z.infer<typeof deleteAgentInputSchema>;