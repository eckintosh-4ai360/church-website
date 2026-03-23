import { z } from "zod";
import { router, publicProcedure, adminProcedure } from "../trpc";

const sermonInput = z.object({
  title: z.string().min(1, "Title is required"),
  speaker: z.string().min(1, "Speaker is required"),
  description: z.string().optional(),
  date: z.string().datetime(),
  series: z.string().optional(),
  scripture: z.string().optional(),
  videoUrl: z.string().optional(),
  audioUrl: z.string().optional(),
  pdfUrl: z.string().optional(),
  docxUrl: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  duration: z.number().optional(),
  tags: z.string().optional(),
  isPublished: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const sermonsRouter = router({
  // Get all published sermons with search and filtering
  getAll: publicProcedure
    .input(
      z.object({
        search: z.string().optional(),
        speaker: z.string().optional(),
        series: z.string().optional(),
        limit: z.number().optional(),
        cursor: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = { isPublished: true };
      
      if (input?.search) {
        where.OR = [
          { title: { contains: input.search } },
          { description: { contains: input.search } },
          { scripture: { contains: input.search } },
          { tags: { contains: input.search } },
        ];
      }
      
      if (input?.speaker) {
        where.speaker = input.speaker;
      }
      
      if (input?.series) {
        where.series = input.series;
      }
      
      const sermons = await ctx.prisma.sermon.findMany({
        where,
        orderBy: { date: "desc" },
        take: input?.limit ? input.limit + 1 : 21,
        cursor: input?.cursor ? { id: input.cursor } : undefined,
      });

      let nextCursor: string | undefined = undefined;
      if (sermons.length > (input?.limit || 20)) {
        const nextItem = sermons.pop();
        nextCursor = nextItem!.id;
      }

      return {
        sermons,
        nextCursor,
      };
    }),

  // Get featured sermons
  getFeatured: publicProcedure
    .input(z.object({ limit: z.number().optional() }).optional())
    .query(async ({ ctx, input }) => {
      return ctx.prisma.sermon.findMany({
        where: { isPublished: true, isFeatured: true },
        orderBy: { date: "desc" },
        take: input?.limit || 3,
      });
    }),

  // Get recent sermons
  getRecent: publicProcedure
    .input(z.object({ limit: z.number().optional() }).optional())
    .query(async ({ ctx, input }) => {
      return ctx.prisma.sermon.findMany({
        where: { isPublished: true },
        orderBy: { date: "desc" },
        take: input?.limit || 5,
      });
    }),

  // Get single sermon by ID
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const sermon = await ctx.prisma.sermon.findUnique({
        where: { id: input.id },
      });
      
      if (!sermon) {
        throw new Error("Sermon not found");
      }

      // Increment view count
      await ctx.prisma.sermon.update({
        where: { id: input.id },
        data: { views: { increment: 1 } },
      });
      
      return sermon;
    }),

  // Get unique speakers
  getSpeakers: publicProcedure.query(async ({ ctx }) => {
    const sermons = await ctx.prisma.sermon.findMany({
      where: { isPublished: true },
      select: { speaker: true },
      distinct: ["speaker"],
    });
    return sermons.map((s) => s.speaker);
  }),

  // Get unique series
  getSeries: publicProcedure.query(async ({ ctx }) => {
    const sermons = await ctx.prisma.sermon.findMany({
      where: { isPublished: true, series: { not: null } },
      select: { series: true },
      distinct: ["series"],
    });
    return sermons.map((s) => s.series).filter(Boolean) as string[];
  }),

  // Create sermon (admin only)
  create: adminProcedure
    .input(sermonInput)
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.sermon.create({
        data: {
          ...input,
          date: new Date(input.date),
        },
      });
    }),

  // Update sermon (admin only)
  update: adminProcedure
    .input(
      z.object({
        id: z.string(),
        data: sermonInput.partial(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updateData: Record<string, unknown> = { ...input.data };
      
      if (input.data.date) {
        updateData.date = new Date(input.data.date);
      }
      
      return ctx.prisma.sermon.update({
        where: { id: input.id },
        data: updateData,
      });
    }),

  // Delete sermon (admin only)
  delete: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.sermon.delete({
        where: { id: input.id },
      });
    }),

  // Search sermons
  search: publicProcedure
    .input(z.object({ query: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.sermon.findMany({
        where: {
          isPublished: true,
          OR: [
            { title: { contains: input.query } },
            { description: { contains: input.query } },
            { speaker: { contains: input.query } },
            { scripture: { contains: input.query } },
            { series: { contains: input.query } },
            { tags: { contains: input.query } },
          ],
        },
        orderBy: { date: "desc" },
        take: 20,
      });
    }),
});


