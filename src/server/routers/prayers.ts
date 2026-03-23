import { z } from "zod";
import { router, publicProcedure, adminProcedure } from "../trpc";

export const prayersRouter = router({
  // Submit a prayer request (public)
  submit: publicProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email is required").optional().or(z.literal("")),
        phone: z.string().optional(),
        subject: z.string().min(1, "Subject is required"),
        request: z.string().min(10, "Please provide more details about your prayer request"),
        isAnonymous: z.boolean().optional(),
        isPrivate: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.prayerRequest.create({
        data: {
          name: input.isAnonymous ? "Anonymous" : input.name,
          email: input.email || null,
          phone: input.phone,
          subject: input.subject,
          request: input.request,
          isAnonymous: input.isAnonymous || false,
          isPrivate: input.isPrivate || false,
        },
      });
    }),

  // Get all prayer requests (admin only)
  getAll: adminProcedure
    .input(
      z.object({
        status: z.enum(["PENDING", "APPROVED", "PRAYED", "ARCHIVED"]).optional(),
        limit: z.number().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = {};
      
      if (input?.status) {
        where.status = input.status;
      }
      
      return ctx.prisma.prayerRequest.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: input?.limit,
      });
    }),

  // Get single prayer request (admin only)
  getById: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.prayerRequest.findUnique({
        where: { id: input.id },
      });
    }),

  // Update prayer request status (admin only)
  updateStatus: adminProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(["PENDING", "APPROVED", "PRAYED", "ARCHIVED"]),
        adminNotes: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.prayerRequest.update({
        where: { id: input.id },
        data: {
          status: input.status,
          adminNotes: input.adminNotes,
        },
      });
    }),

  // Delete prayer request (admin only)
  delete: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.prayerRequest.delete({
        where: { id: input.id },
      });
    }),

  // Get public approved prayer requests (for prayer wall)
  getPublic: publicProcedure
    .input(z.object({ limit: z.number().optional() }).optional())
    .query(async ({ ctx, input }) => {
      return ctx.prisma.prayerRequest.findMany({
        where: {
          status: "APPROVED",
          isPrivate: false,
        },
        select: {
          id: true,
          name: true,
          subject: true,
          request: true,
          createdAt: true,
          isAnonymous: true,
        },
        orderBy: { createdAt: "desc" },
        take: input?.limit || 10,
      });
    }),
});


