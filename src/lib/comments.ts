import { createServerFn } from "@tanstack/react-start";
import { getEvent } from "vinxi/http";

export type QuestionComment = {
  id: string;
  cardId: string;
  authorName: string;
  body: string;
  createdAt: string;
};

export const getCommentsFn = createServerFn({ method: "GET" })
  .validator((cardId: string) => cardId)
  .handler(async ({ data: cardId }) => {
    try {
      const event = getEvent();
      // Use any for env because types might not be generated yet
      const env = event.context.cloudflare?.env as any;
      if (!env?.DB) {
        console.warn("D1 Database binding not found!");
        return [];
      }
      const db = env.DB;
      const { results } = await db
        .prepare("SELECT * FROM comments WHERE cardId = ? ORDER BY createdAt ASC")
        .bind(cardId)
        .all();
      return (results || []) as QuestionComment[];
    } catch (error) {
      console.error("Failed to fetch comments:", error);
      return [];
    }
  });

export const addCommentFn = createServerFn({ method: "POST" })
  .validator((data: { cardId: string; authorName: string; body: string }) => data)
  .handler(async ({ data }) => {
    try {
      const event = getEvent();
      const env = event.context.cloudflare?.env as any;
      if (!env?.DB) {
        throw new Error("D1 Database binding not found");
      }
      
      const db = env.DB;
      const id = crypto.randomUUID();
      const body = data.body.substring(0, 1000); // 1000 chars limit
      const authorName = data.authorName.substring(0, 50);

      await db
        .prepare("INSERT INTO comments (id, cardId, authorName, body) VALUES (?, ?, ?, ?)")
        .bind(id, data.cardId, authorName, body)
        .run();

      return { success: true, id };
    } catch (error) {
      console.error("Failed to add comment:", error);
      throw error;
    }
  });
