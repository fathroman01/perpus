import { BookList } from "@/components/books/book-list";
import { AddBookDialog } from "@/components/books/add-book-dialog";
import { db } from "@/lib/db";
import { books as booksTable } from "@/db/schema";
import { desc } from "drizzle-orm";

const staticBooks = [
  { id: "1", title: "Al-Qur'an (Terjemahan)", author: "Kemenag RI", progress: 0, type: "pdf" as const, isFavorite: true, thumbnail: "/covers/quran.png" },
  { id: "2", title: "Sahih Bukhari", author: "Imam Bukhari", progress: 0, type: "epub" as const, thumbnail: "/covers/bukhari.png" },
  { id: "3", title: "Riyadus Shalihin", author: "Imam Nawawi", progress: 0, type: "pdf" as const, thumbnail: "/covers/riyadus.png" },
  { id: "4", title: "Sirah Nabawiyah", author: "Syafiyyurrahman al-Mubarakfuri", progress: 0, type: "epub" as const, isFavorite: true, thumbnail: "/covers/sirah.png" },
  { id: "5", title: "Ihya Ulumuddin", author: "Imam Al-Ghazali", progress: 0, type: "epub" as const, thumbnail: "/covers/ihya.png" },
  { id: "6", title: "Tafsir Jalalain", author: "Imam Jalaluddin as-Suyuti", progress: 0, type: "pdf" as const, thumbnail: "/covers/jalalain.png" },
  { id: "7", title: "Bulughul Maram", author: "Ibnu Hajar Al-Asqalani", progress: 0, type: "pdf" as const, thumbnail: "/covers/bulughul.png" },
  { id: "8", title: "Al-Hikam", author: "Ibnu Atha'illah as-Sakandari", progress: 0, type: "epub" as const, thumbnail: "/covers/hikam.png" },
  { id: "9", title: "At-Tibyan", author: "Imam Nawawi", progress: 0, type: "pdf" as const, thumbnail: "/covers/tibyan.png" },
  { id: "10", title: "Futuhul Ghaib", author: "Syekh Abdul Qadir Al-Jailani", progress: 0, type: "epub" as const, thumbnail: "/covers/futuhul.png" },
];

export default async function BooksPage() {
  const dbBooks = await db.select().from(booksTable).orderBy(desc(booksTable.createdAt));
  
  const allBooks = [
    // Database books first (newest)
    ...dbBooks.map(b => ({
      id: b.id,
      title: b.title,
      author: b.author || "Penulis Tidak Diketahui",
      progress: b.currentPage && b.totalPages ? Math.round((b.currentPage / b.totalPages) * 100) : 0,
      type: b.type as "pdf" | "epub",
      isFavorite: b.isFavorite || false,
      thumbnail: b.thumbnailUrl || undefined
    })),
    // Then static books
    ...staticBooks
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Buku Anda</h1>
          <p className="text-muted-foreground">Kelola dan jelajahi koleksi digital Anda.</p>
        </div>
        <AddBookDialog />
      </div>

      <BookList initialBooks={allBooks} />
    </div>
  );
}
