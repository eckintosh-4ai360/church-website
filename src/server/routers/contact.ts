import { z } from "zod";
import { router, publicProcedure, adminProcedure } from "../trpc";

export const contactRouter = router({
  // Submit a contact form
  submit: publicProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email is required"),
        phone: z.string().optional(),
        subject: z.string().min(1, "Subject is required"),
        message: z.string().min(10, "Please provide more details"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactSubmission.create({
        data: input,
      });
    }),

  // Get all submissions (admin only)
  getAll: adminProcedure
    .input(
      z.object({
        unreadOnly: z.boolean().optional(),
        limit: z.number().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = {};
      
      if (input?.unreadOnly) {
        where.isRead = false;
      }
      
      return ctx.prisma.contactSubmission.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: input?.limit,
      });
    }),

  // Mark as read (admin only)
  markRead: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactSubmission.update({
        where: { id: input.id },
        data: { isRead: true },
      });
    }),

  // Delete submission (admin only)
  delete: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactSubmission.delete({
        where: { id: input.id },
      });
    }),
});


