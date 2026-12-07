import { db } from "./connection";
import { users, habits, entries, tags, habitTags } from "./schema";

async function seed() {
  console.log("Seeding...");

  // Users
  const [alice] = await db
    .insert(users)
    .values({
      email: "alice@example.com",
      username: "alice",
      password: "hashedpassword123",
      firstName: "Alice",
      lastName: "Smith",
    })
    .returning();

  const [bob] = await db
    .insert(users)
    .values({
      email: "bob@example.com",
      username: "bob",
      password: "hashedpassword456",
      firstName: "Bob",
      lastName: "Jones",
    })
    .returning();

  // Habits
  const insertedHabits = await db
    .insert(habits)
    .values([
      {
        userId: alice!.id,
        name: "Morning run",
        description: "5km run every morning",
        frequency: "daily",
        targetCount: 1,
      },
      {
        userId: alice!.id,
        name: "Read a book",
        description: "Read at least 20 pages",
        frequency: "daily",
        targetCount: 1,
      },
      {
        userId: bob!.id,
        name: "Gym",
        description: "Strength training",
        frequency: "weekly",
        targetCount: 3,
      },
    ])
    .returning();

  // Entries
  await db.insert(entries).values(
    insertedHabits.map((habit) => ({
      habitId: habit.id,
      note: "Seeded entry",
    })),
  );

  // Tags
  const insertedTags = await db
    .insert(tags)
    .values([
      { name: "health", color: "#EF4444" },
      { name: "learning", color: "#3B82F6" },
      { name: "fitness", color: "#10B981" },
    ])
    .returning();

  // Habit <-> Tag links
  await db.insert(habitTags).values([
    { habitId: insertedHabits[0]!.id, tagId: insertedTags[0]!.id },
    { habitId: insertedHabits[0]!.id, tagId: insertedTags[2]!.id },
    { habitId: insertedHabits[1]!.id, tagId: insertedTags[1]!.id },
    { habitId: insertedHabits[2]!.id, tagId: insertedTags[2]!.id },
  ]);

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
