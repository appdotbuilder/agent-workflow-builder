import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schema types
import { 
  createAgentInputSchema, 
  updateAgentInputSchema, 
  getAgentInputSchema, 
  deleteAgentInputSchema 
} from './schema';

// Import handlers
import { createAgent } from './handlers/create_agent';
import { getAgents } from './handlers/get_agents';
import { getAgent } from './handlers/get_agent';
import { updateAgent } from './handlers/update_agent';
import { deleteAgent } from './handlers/delete_agent';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),
  
  // Create a new agent definition
  createAgent: publicProcedure
    .input(createAgentInputSchema)
    .mutation(({ input }) => createAgent(input)),
  
  // Get all agent definitions
  getAgents: publicProcedure
    .query(() => getAgents()),
  
  // Get a single agent definition by ID
  getAgent: publicProcedure
    .input(getAgentInputSchema)
    .query(({ input }) => getAgent(input)),
  
  // Update an existing agent definition
  updateAgent: publicProcedure
    .input(updateAgentInputSchema)
    .mutation(({ input }) => updateAgent(input)),
  
  // Delete an agent definition by ID
  deleteAgent: publicProcedure
    .input(deleteAgentInputSchema)
    .mutation(({ input }) => deleteAgent(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();