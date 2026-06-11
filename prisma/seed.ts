import { db } from "@/lib/db";
import { seedDemoUser } from "@/lib/demo/seed";

async function main() {
  console.log("Seeding demo user + 5 learning paths…");
  const user = await seedDemoUser(db);
  const paths = await db.learningPath.count({ where: { userId: user.id } });
  const nodes = await db.skillNode.count({ where: { path: { userId: user.id } } });
  const cards = await db.flashcard.count({ where: { path: { userId: user.id } } });
  console.log(`✔ Seeded ${user.email}: ${paths} paths, ${nodes} nodes, ${cards} flashcards`);
  console.log(`  Demo login: ${user.email} / demo1234`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
