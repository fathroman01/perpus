import { 
  BookOpen, 
  Library, 
  CheckCircle2, 
  TrendingUp,
  PlusCircle,
  Clock,
  Play,
  Plus,
  Search
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { books as booksTable } from "@/db/schema";
import { desc, count, sql } from "drizzle-orm";

const staticRecentBooks = [
  {
    title: "Al-Hikam",
    author: "Ibnu Atha'illah as-Sakandari",
    progress: 0,
    type: "EPUB",
    lastRead: "Baru saja",
    thumbnail: "/covers/hikam.png",
    id: "8"
  },
  {
    title: "Sirah Nabawiyah",
    author: "Syafiyyurrahman al-Mubarakfuri",
    progress: 0,
    type: "EPUB",
    lastRead: "Baru saja",
    thumbnail: "/covers/sirah.png",
    id: "4"
  }
];

export default async function DashboardPage() {
  const dbBooks = await db.select().from(booksTable).orderBy(desc(booksTable.updatedAt)).limit(5);
  const totalDbBooks = await db.select({ value: count() }).from(booksTable);
  const totalCount = 10 + (totalDbBooks[0]?.value || 0);

  const displayBooks = [
    ...dbBooks.map(b => ({
      id: b.id,
      title: b.title,
      author: b.author || "Penulis",
      progress: b.currentPage && b.totalPages ? Math.round((b.currentPage / b.totalPages) * 100) : 0,
      type: b.type.toUpperCase(),
      lastRead: "Baru saja",
      thumbnail: b.thumbnailUrl
    })),
    ...staticRecentBooks
  ].slice(0, 3);

  const stats = [
    { title: "Total Buku", value: totalCount.toString(), icon: BookOpen, change: `+${totalDbBooks[0]?.value || 0} baru` },
    { title: "Sedang Dibaca", value: dbBooks.length > 0 ? dbBooks.length.toString() : "0", icon: Clock, change: "Aktif" },
    { title: "Selesai", value: "0", icon: CheckCircle2, change: "0% target" },
    { title: "Progres Baca", value: "0%", icon: TrendingUp, change: "0% total" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Halo, Selamat Datang Kembali!</h1>
        <p className="text-muted-foreground">Ini adalah ringkasan perpustakaan digital Anda.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <Card key={item.title} className="rounded-2xl border-none shadow-sm shadow-slate-200/50 bg-white hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
              <item.icon className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">
                <span className="text-primary">{item.change.split(' ')[0]}</span>
                {item.change.substring(item.change.indexOf(' '))}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Currently Reading */}
        <Card className="md:col-span-4 rounded-2xl border-none shadow-sm shadow-slate-200/50 bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sedang Dibaca</CardTitle>
              <CardDescription>Lanjutkan membaca buku koleksi Anda.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/books" />} nativeButton={false} className="rounded-xl text-primary font-semibold">
                Lihat Semua
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {displayBooks.map((book, i) => (
                <Link 
                  key={book.id || i} 
                  href={`/reader/${book.id}`}
                  className="flex items-center gap-4 group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="size-16 rounded-lg bg-slate-100 overflow-hidden shrink-0 shadow-sm border border-slate-200/50">
                    {book.thumbnail ? (
                      <img src={book.thumbnail} alt={book.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <BookOpen size={24} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold leading-tight">{book.title}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
                    <div className="flex items-center gap-3 mt-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${book.progress}%` }} />
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground">{book.progress}%</span>
                    </div>
                  </div>
                  <div className="size-9 rounded-lg flex items-center justify-center text-muted-foreground group-hover:bg-white group-hover:shadow-sm transition-all">
                    <Play className="size-4 text-primary fill-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-3 flex flex-col gap-6">
          {/* Quick Actions */}
          <Card className="rounded-2xl border-none shadow-sm shadow-slate-200/50 bg-white">
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Link href="/books" className="w-full">
                <Button 
                  className="w-full justify-start h-12 rounded-xl gap-3 shadow-lg shadow-primary/20"
                >
                  <Plus className="size-4" />
                  Tambah Buku Baru
                </Button>
              </Link>
              <Button variant="outline" render={<Link href="/books" />} nativeButton={false} className="w-full justify-start h-12 rounded-xl gap-3 border-none bg-slate-50 hover:bg-slate-100">
                  <Search className="size-4" />
                  Jelajahi Perpustakaan
              </Button>
            </CardContent>
          </Card>

          {/* Recently Added */}
          <Card className="rounded-2xl border-none shadow-sm shadow-slate-200/50 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Baru Ditambahkan</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {dbBooks.length > 0 ? dbBooks.slice(0, 3).map((book, i) => (
                        <div key={book.id} className="flex items-center gap-3">
                            <div className="size-10 rounded bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                                {book.thumbnailUrl ? (
                                  <img src={book.thumbnailUrl} alt={book.title} className="w-full h-full object-cover" />
                                ) : (
                                  <BookOpen size={16} className="text-slate-300" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{book.title}</p>
                                <p className="text-[10px] text-muted-foreground">Baru saja</p>
                            </div>
                        </div>
                    )) : (
                      <p className="text-sm text-muted-foreground">Belum ada buku baru.</p>
                    )}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
