import { z } from "zod";
import { router, publicProcedure } from "../trpc";

const eventInput = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required"),
  startDate: z.string(),
  endDate: z.string(),
  category: z.enum([
    "WORSHIP",
    "BIBLE_STUDY",
    "FELLOWSHIP",
    "OUTREACH",
    "YOUTH",
    "WOMENS_MINISTRY",
    "MENS_MINISTRY",
    "SPECIAL_EVENT",
    "HOLIDAY",
    "OTHER",
  ]),
  imageUrl: z.string().optional(),
  isRecurring: z.boolean().optional(),
  maxCapacity: z.number().optional(),
  isPublished: z.boolean().optional(),
});

export const eventsRouter = router({
  // Get all published events (public)
  getAll: publicProcedure
    .input(
      z.object({
        category: z.string().optional(),
        upcoming: z.boolean().optional(),
        limit: z.number().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = { isPublished: true };
      
      if (input?.category) {
        where.category = input.category;
      }
      
      if (input?.upcoming) {
        where.startDate = { gte: new Date() };
      }
      
      return ctx.prisma.event.findMany({
        where,
        orderBy: { startDate: "asc" },
        take: input?.limit,
        include: {
          _count: {
            select: { rsvps: true },
          },
        },
      });
    }),

  // Get all events for admin (includes unpublished)
  getAllAdmin: publicProcedure
    .input(
      z.object({
        category: z.string().optional(),
        status: z.enum(["all", "published", "draft"]).optional(),
        search: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = {};
      
      if (input?.category) {
        where.category = input.category;
      }
      
      if (input?.status === "published") {
        where.isPublished = true;
      } else if (input?.status === "draft") {
        where.isPublished = false;
      }
      
      if (input?.search) {
        where.OR = [
          { title: { contains: input.search } },
          { description: { contains: input.search } },
        ];
      }
      
      return ctx.prisma.event.findMany({
        where,
        orderBy: { startDate: "desc" },
        include: {
          _count: {
            select: { rsvps: true },
          },
        },
      });
    }),

  // Get single event by ID
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const event = await ctx.prisma.event.findUnique({
        where: { id: input.id },
        include: {
          rsvps: {
            select: {
              id: true,
              guestName: true,
              attending: true,
              guests: true,
            },
          },
          _count: {
            select: { rsvps: true },
          },
        },
      });
      
      if (!event) {
        throw new Error("Event not found");
      }
      
      return event;
    }),

  // Create event (using publicProcedure for dev - add auth later)
  create: publicProcedure
    .input(eventInput)
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.event.create({
        data: {
          ...input,
          startDate: new Date(input.startDate),
          endDate: new Date(input.endDate),
        },
      });
    }),

  // Update event (using publicProcedure for dev - add auth later)
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        data: eventInput.partial(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updateData: Record<string, unknown> = { ...input.data };
      
      if (input.data.startDate) {
        updateData.startDate = new Date(input.data.startDate);
      }
      if (input.data.endDate) {
        updateData.endDate = new Date(input.data.endDate);
      }
      
      return ctx.prisma.event.update({
        where: { id: input.id },
        data: updateData,
      });
    }),

  // Delete event (using publicProcedure for dev - add auth later)
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.event.delete({
        where: { id: input.id },
      });
    }),

  // RSVP for an event
  rsvp: publicProcedure
    .input(
      z.object({
        eventId: z.string(),
        guestName: z.string().min(1, "Name is required"),
        guestEmail: z.string().email("Valid email is required"),
        attending: z.enum(["ATTENDING", "NOT_ATTENDING", "MAYBE"]),
        guests: z.number().min(0).max(10).optional(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if already RSVPd
      const existing = await ctx.prisma.eventRsvp.findFirst({
        where: {
          eventId: input.eventId,
          guestEmail: input.guestEmail,
        },
      });

      if (existing) {
        return ctx.prisma.eventRsvp.update({
          where: { id: existing.id },
          data: {
            attending: input.attending,
            guests: input.guests || 0,
            notes: input.notes,
          },
        });
      }

      return ctx.prisma.eventRsvp.create({
        data: {
          eventId: input.eventId,
          guestName: input.guestName,
          guestEmail: input.guestEmail,
          attending: input.attending,
          guests: input.guests || 0,
          notes: input.notes,
        },
      });
    }),
});


