import { defineRelations } from "drizzle-orm";
import * as schema from "./schema"; // if your tsconfig uses moduleResolution node16/nodenext, write "./schema.js"

// Drizzle v1 (Relational Queries v2): ALL relations live here, in one place.
// Keys are your schema's exported variable names; r.one.* / r.many.* give
// full autocomplete for tables and columns.
export const relations = defineRelations(schema, (r) => ({
  users: {
    habits: r.many.habits(),
  },

  habits: {
    user: r.one.users({
      from: r.habits.userId,
      to: r.users.id,
    }),
    entries: r.many.entries(),
    habitTags: r.many.habitTags(),
    // Bonus: query a habit's tags directly, skipping the junction table
    tags: r.many.tags({
      from: r.habits.id.through(r.habitTags.habitId),
      to: r.tags.id.through(r.habitTags.tagId),
    }),
  },

  entries: {
    habit: r.one.habits({
      from: r.entries.habitId,
      to: r.habits.id,
    }),
  },

  tags: {
    habitTags: r.many.habitTags(),
    // Bonus: query a tag's habits directly, skipping the junction table
    habits: r.many.habits({
      from: r.tags.id.through(r.habitTags.tagId),
      to: r.habits.id.through(r.habitTags.habitId),
    }),
  },

  habitTags: {
    habit: r.one.habits({
      from: r.habitTags.habitId,
      to: r.habits.id,
    }),
    tag: r.one.tags({
      from: r.habitTags.tagId,
      to: r.tags.id,
    }),
  },
}));
