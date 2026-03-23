import { router } from "../trpc";
import { eventsRouter } from "./events";
import { sermonsRouter } from "./sermons";
import { prayersRouter } from "./prayers";
import { contactRouter } from "./contact";

export const appRouter = router({
  events: eventsRouter,
  sermons: sermonsRouter,
  prayers: prayersRouter,
  contact: contactRouter,
});

export type AppRouter = typeof appRouter;


