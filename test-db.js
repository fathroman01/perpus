const { db } = require('./src/lib/db');
const { books } = require('./src/db/schema');

async function test() {
  try {
    console.log("Testing DB insertion...");
    const result = await db.insert(books).values({
      title: "Test Book " + Date.now(),
      author: "Test Author",
      fileUrl: "/test/path.epub",
      type: "epub",
      size: 1024,
      userId: null,
    }).returning();
    console.log("Success:", JSON.stringify(result, null, 2));
    process.exit(0);
  } catch (err) {
    console.error("DB Error:", err);
    process.exit(1);
  }
}

test();
