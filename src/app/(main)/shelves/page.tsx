"use client"

import Link from "next/link";
import { Library, FolderPlus, MoreVertical, Book } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const shelves = [
  { id: "1", name: "Favorit", count: 12, color: "bg-rose-100 text-rose-600" },
  { id: "2", name: "Sedang Dibaca", count: 3, color: "bg-orange-100 text-orange-600" },
  { id: "3", name: "Akan Dibaca", count: 24, color: "bg-blue-100 text-blue-600" },
  { id: "4", name: "Koleksi Klasik", count: 8, color: "bg-purple-100 text-purple-600" },
  { id: "5", name: "Teknologi & Pemrograman", count: 45, color: "bg-emerald-100 text-emerald-600" },
  { id: "6", name: "Selesai", count: 48, color: "bg-slate-100 text-slate-600" },
];

export default function ShelvesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rak Buku</h1>
          <p className="text-muted-foreground">Atur buku Anda ke dalam koleksi pribadi.</p>
        </div>
        <Button 
            className="rounded-xl gap-2 shadow-sm"
            onClick={() => alert("Fitur Rak Baru akan segera hadir!")}
        >
            <FolderPlus className="size-4" />
            Rak Baru
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shelves.map((shelf) => (
          <Link key={shelf.id} href="/books" className="group">
            <Card className="border-none shadow-sm group-hover:shadow-md transition-all duration-300 rounded-xl cursor-pointer h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className={`p-2 rounded-lg ${shelf.color}`}>
                  <Library className="size-5" />
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="size-8 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      alert("Opsi rak akan segera hadir!");
                  }}
                >
                  <MoreVertical className="size-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg">{shelf.name}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                  <Book className="size-3" />
                  {shelf.count} buku
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
