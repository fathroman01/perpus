import Link from "next/link";
import { 
  ArrowLeft, 
  BookOpen, 
  Heart, 
  Share2, 
  MoreVertical, 
  Clock, 
  Calendar, 
  FileText,
  BarChart2,
  Bookmark,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { db } from "@/lib/db";
import { books } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

const staticBooks: Record<string, any> = {
  "1": {
    id: "1",
    title: "Al-Qur'an (Terjemahan)",
    author: "Kemenag RI",
    description: "Al-Qur'an dan Terjemahannya oleh Kementerian Agama Republik Indonesia. Ejaan Yang Disempurnakan dan terjemahan makna yang akurat untuk pemahaman mendalam bagi umat Muslim di Indonesia.",
    progress: 15,
    status: "reading",
    type: "pdf",
    publishedDate: "2022",
    pages: 604,
    size: "15.4 MB",
    isFavorite: true,
    category: "Kitab Suci",
    thumbnail: "/covers/quran.png",
    tags: ["Islam", "Kitab Suci", "Kemenag", "Spiritual"]
  },
  "2": {
    id: "2",
    title: "Sahih Bukhari",
    author: "Imam Bukhari",
    description: "Kumpulan hadits shahih yang dihimpun oleh Imam Bukhari. Merupakan kitab hadits paling otentik setelah Al-Qur'an, berisi ribuan hadits yang mencakup berbagai aspek kehidupan Muslim.",
    progress: 10,
    status: "reading",
    type: "epub",
    publishedDate: "Abad ke-3 H",
    pages: 2000,
    size: "5.2 MB",
    isFavorite: false,
    category: "Hadis",
    thumbnail: "/covers/bukhari.png",
    tags: ["Hadis", "Shahih", "Aqidah", "Fiqh"]
  }
};

const defaultBook = {
    id: "0",
    title: "Buku Islam",
    author: "Penulis",
    description: "Deskripsi buku islam ini akan memberikan wawasan mendalam tentang topik yang dibahas.",
    progress: 0,
    status: "reading",
    type: "epub",
    publishedDate: "2024",
    pages: 200,
    size: "1.2 MB",
    isFavorite: false,
    category: "Keislaman",
    tags: ["Islam", "Religi"]
};

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  let book: any;
  
  if (id.length > 5) { // UUID
    const [dbBook] = await db.select().from(books).where(eq(books.id, id));
    if (dbBook) {
        book = {
            id: dbBook.id,
            title: dbBook.title,
            author: dbBook.author || "Penulis Tidak Diketahui",
            description: "Buku digital yang Anda unggah ke perpustakaan.",
            progress: dbBook.currentPage && dbBook.totalPages ? Math.round((dbBook.currentPage / dbBook.totalPages) * 100) : 0,
            status: dbBook.status || "reading",
            type: dbBook.type,
            publishedDate: dbBook.createdAt.getFullYear().toString(),
            pages: dbBook.totalPages || "Tidak diketahui",
            size: dbBook.size ? `${(dbBook.size / (1024 * 1024)).toFixed(1)} MB` : "N/A",
            isFavorite: dbBook.isFavorite,
            category: "Koleksi Saya",
            thumbnail: dbBook.thumbnailUrl,
            tags: [dbBook.type.toUpperCase(), "Unggahan"]
        };
    }
  } else {
    book = staticBooks[id];
  }

  if (!book) {
    book = { ...defaultBook, id };
  }

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto py-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" render={<Link href="/books" />} nativeButton={false} className="rounded-xl pl-2 pr-4 text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-1 size-4" />
            Kembali ke Buku
        </Button>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="size-9 rounded-xl">
                <Share2 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" className="size-9 rounded-xl">
                <MoreVertical className="size-4" />
            </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {/* Left Column: Cover & Quick Stats */}
        <div className="flex flex-col gap-6">
          <div className="aspect-[3/4] rounded-2xl bg-white shadow-xl shadow-slate-200/50 overflow-hidden relative border border-slate-100">
             {book.thumbnail ? (
               <img src={book.thumbnail} alt={book.title} className="w-full h-full object-cover" />
             ) : (
               <div className="h-full w-full flex items-center justify-center bg-slate-100 text-slate-300">
                  <BookOpen size={84} strokeWidth={1} />
               </div>
             )}
             <div className="absolute top-4 right-4">
                <div 
                    className={`size-10 rounded-full flex items-center justify-center shadow-md bg-white/90 backdrop-blur-sm ${book.isFavorite ? 'text-rose-500' : 'text-slate-400'}`}
                >
                    <Heart className={`size-5 ${book.isFavorite ? 'fill-current' : ''}`} />
                </div>
              </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1 p-3 rounded-xl bg-white shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Tipe</span>
                <span className="text-sm font-semibold flex items-center gap-1">
                    <FileText className="size-3.5 text-blue-500" />
                    {book.type?.toUpperCase()}
                </span>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-xl bg-white shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Halaman</span>
                <span className="text-sm font-semibold flex items-center gap-1">
                    <Bookmark className="size-3.5 text-green-500" />
                    {book.pages}
                </span>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-xl bg-white shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Tahun</span>
                <span className="text-sm font-semibold flex items-center gap-1">
                    <Calendar className="size-3.5 text-orange-500" />
                    {book.publishedDate}
                </span>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-xl bg-white shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Ukuran</span>
                <span className="text-sm font-semibold flex items-center gap-1">
                    <BarChart2 className="size-3.5 text-purple-500" />
                    {book.size}
                </span>
            </div>
          </div>
        </div>

        {/* Right Column: Metadata & Actions */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="rounded-full px-3 py-0.5 font-medium bg-primary/10 text-primary border-none">
                    {book.category}
                </Badge>
                <Badge variant="outline" className="rounded-full px-3 py-0.5 font-medium border-slate-200 capitalize">
                    {book.status}
                </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">{book.title}</h1>
            <p className="text-xl text-muted-foreground font-medium">{book.author}</p>
          </div>

          <div className="flex flex-col gap-6 p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
             <div className="flex justify-between items-end">
                <div>
                    <h3 className="font-semibold text-lg">Progres Membaca</h3>
                    <p className="text-sm text-muted-foreground">Anda saat ini berada di {book.progress}%</p>
                </div>
                <p className="text-2xl font-bold text-primary">{book.progress}%</p>
             </div>
             <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${book.progress}%` }} />
             </div>
             <div className="flex gap-4">
                <Button className="flex-1 h-12 rounded-xl text-md gap-2 shadow-lg shadow-primary/20" render={<Link href={`/reader/${id}`} />} nativeButton={false}>
                        <Play className="size-4 fill-current" />
                        Mulai Membaca
                </Button>
                <Button variant="outline" className="flex-1 h-12 rounded-xl text-md gap-2" render={<Link href={`/reader/${id}?fullscreen=true`} />} nativeButton={false}>
                        <BookOpen className="size-4" />
                        Layar Penuh
                </Button>
             </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Deskripsi</h3>
            <p className="text-muted-foreground leading-relaxed">
                {book.description}
            </p>
          </div>

          <Separator className="bg-slate-100" />

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Tag</h3>
            <div className="flex flex-wrap gap-2">
                {book.tags?.map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="rounded-full px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 border-none transition-colors">
                        {tag}
                    </Badge>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
