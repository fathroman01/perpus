"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, BookOpen, Clock, Calendar } from "lucide-react";

const readingData = [
  { day: 'Sen', pages: 20 },
  { day: 'Sel', pages: 45 },
  { day: 'Rab', pages: 30 },
  { day: 'Kam', pages: 55 },
  { day: 'Jum', pages: 40 },
  { day: 'Sab', pages: 75 },
  { day: 'Min', pages: 60 },
];

const yearlyData = [
  { month: 'Jan', books: 2 },
  { month: 'Feb', books: 1 },
  { month: 'Mar', books: 3 },
  { month: 'Apr', books: 2 },
  { month: 'Mei', books: 4 },
  { month: 'Jun', books: 3 },
];

export default function StatsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Statistik</h1>
        <p className="text-muted-foreground">Pantau kebiasaan membaca dan pertumbuhan perpustakaan Anda.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Halaman Dibaca", value: "1,240", icon: BookOpen, change: "+12%" },
          { title: "Rata-rata Waktu", value: "42m", icon: Clock, change: "+5%" },
          { title: "Buku Selesai", value: "12", icon: Calendar, change: "+2" },
          { title: "Streak Membaca", value: "7 hari", icon: TrendingUp, change: "Terbaik: 14" },
        ].map((item) => (
          <Card key={item.title} className="rounded-xl border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
              <item.icon className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className="text-xs text-primary mt-1 font-medium">{item.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="rounded-xl border-none shadow-sm">
          <CardHeader>
            <CardTitle>Aktivitas Membaca</CardTitle>
            <CardDescription>Halaman yang dibaca per hari (7 hari terakhir)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={readingData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="pages" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-none shadow-sm">
          <CardHeader>
            <CardTitle>Pertumbuhan Perpustakaan</CardTitle>
            <CardDescription>Buku baru yang ditambahkan per bulan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line type="monotone" dataKey="books" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
