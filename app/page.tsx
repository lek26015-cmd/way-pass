'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Package, Car, MapPin, ArrowRight } from 'lucide-react';
import { TripCard } from '@/components/trips/TripCard';
import { ShipmentRequestCard } from '@/components/shipments/ShipmentRequestCard';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const [viewMode, setViewMode] = useState<'sender' | 'driver'>('sender');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Mock Trips (Available Cars)
  const trips = [
    {
      id: '1',
      driverName: 'สมศักดิ์ จ.',
      isVerified: true,
      origin: 'กรุงเทพฯ (สยาม)',
      destination: 'เชียงใหม่ (ตัวเมือง)',
      date: '2023-11-25T08:00:00',
      vehicle: 'Toyota Fortuner (SUV)',
    },
    {
      id: '2',
      driverName: 'เอมิลี่ ว.',
      isVerified: true,
      origin: 'ภูเก็ต (เมือง)',
      destination: 'สุราษฏร์ธานี',
      date: '2023-11-26T10:30:00',
      vehicle: 'Honda Civic (Sedan)',
      price: 1350
    },
    {
      id: '3',
      driverName: 'ภวัตร ค.',
      isVerified: false,
      origin: 'นนทบุรี',
      destination: 'ชลบุรี (พัทยา)',
      date: '2023-11-25T09:00:00',
      vehicle: 'Isuzu D-Max (Pickup)',
    },
    {
      id: '4',
      driverName: 'ลิซ่า ม.',
      isVerified: true,
      origin: 'กรุงเทพฯ (อารีย์)',
      destination: 'หัวหิน',
      date: '2023-11-27T14:00:00',
      vehicle: 'Mazda 3 (Sedan)',
    },
  ];

  // Mock Shipments (Available Jobs for Drivers)
  const shipments = [
    {
      id: 's1',
      senderName: 'ร้านป้าแมว ขนมหวาน',
      origin: 'กรุงเทพฯ (บางรัก)',
      destination: 'นนทบุรี (ปากเกร็ด)',
      itemName: 'ขนมหม้อแกง 50 ถาด',
      price: 300,
      date: '2023-11-25T14:00:00',
      description: 'ระวังหก ขนมสดใหม่ ต้องส่งด่วน',
      imageUrl: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 's2',
      senderName: 'คุณกิตติ',
      origin: 'ชลบุรี (บางแสน)',
      destination: 'กรุงเทพฯ (ลาดกระบัง)',
      itemName: 'เอกสารสำคัญกล่องใหญ่',
      price: 500,
      date: '2023-11-26T09:00:00',
      description: 'เอกสารบัญชี ห้ามเปียกน้ำ',
    },
    {
      id: 's3',
      senderName: 'น้องมายด์ ขายต้นไม้',
      origin: 'นครปฐม',
      destination: 'กาญจนบุรี',
      itemName: 'ต้นยางอินเดีย สูง 150cm',
      price: 800,
      date: '2023-11-28T10:00:00',
      imageUrl: 'https://images.unsplash.com/photo-1599598424905-2d4e7751c911?auto=format&fit=crop&q=80&w=600'
    }
  ];

  if (!isMounted || isLoading) {
    return <div className="min-h-screen bg-slate-50"></div>; // Prevents hydration mismatch
  }

  // GUEST VIEW
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        {/* Hero CTA */}
        <section className="bg-primary/10 py-20 px-4">
          <div className="container mx-auto max-w-5xl text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white/0">
              <span className="text-primary drop-shadow-sm">สร้างรายได้</span> <span className="text-slate-700">หรือ</span> <span className="text-primary drop-shadow-sm">ส่งของราคาประหยัด</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Way-Pass แพลตฟอร์มจับคู่การเดินทางอัจฉริยะ เปลี่ยนที่ว่างในรถให้เป็นเงิน หรือฝากส่งของไปกับคนที่ไว้ใจได้
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-12 text-left">
              {/* Sender Option */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-primary/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <Package className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">ฉันต้องการส่งของ</h3>
                  <p className="text-muted-foreground mb-6">ค้นหาคนขับที่กำลังเดินทางไปทางเดียวกัน ฝากส่งของได้รวดเร็ว ปลอดภัย ในราคาที่คุณกำหนดเองได้</p>

                  <div className="space-y-3 mb-6">
                    <div className="bg-slate-50 p-3 rounded-lg border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3" /> ปลายทาง
                      </div>
                      <Input placeholder="ระบุอำเภอ/จังหวัดปลายทาง..." className="border-0 bg-transparent h-auto p-0 text-sm focus-visible:ring-0 placeholder:text-muted-foreground/50" />
                    </div>
                    <Button className="w-full group-hover:bg-primary/90">
                      ค้นหาคนรับหิ้ว
                    </Button>
                  </div>
                </div>
              </div>

              {/* Driver Option */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-primary/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-orange-600">
                    <Car className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">ฉันต้องการรับหิ้ว</h3>
                  <p className="text-muted-foreground mb-6">เปลี่ยนเส้นทางเดินทางประจำวันของคุณให้เป็นรายได้พิเศษ เพียงรับพัสดุไประหว่างทาง</p>

                  <div className="space-y-3 mb-6">
                    <div className="bg-slate-50 p-3 rounded-lg border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3" /> เส้นทางของคุณ
                      </div>
                      <Input placeholder="ระบุอำเภอ/จังหวัดที่คุณจะไป..." className="border-0 bg-transparent h-auto p-0 text-sm focus-visible:ring-0 placeholder:text-muted-foreground/50" />
                    </div>
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                      ค้นหางานส่งของ
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Feed Preview */}
        <section className="py-16 container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">การเดินทางและการส่งของล่าสุด</h2>
            <p className="text-muted-foreground">เข้าร่วมกับสมาชิกกว่า 10,000 คนที่ใช้ Way-Pass ทุกวัน</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Trips Column */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Car className="h-5 w-5 text-primary" /> สมาชิกที่กำลังเดินทาง
                </h3>
                <Link href="/login" className="text-sm text-primary hover:underline">ดูทั้งหมด</Link>
              </div>
              <div className="space-y-4">
                {trips.slice(0, 2).map(trip => (
                  <TripCard key={trip.id} {...trip} />
                ))}
                <div className="p-4 bg-primary/5 rounded-xl border border-dashed border-primary/30 text-center">
                  <p className="text-sm text-muted-foreground mb-2">ยังมีรถว่างอีกกว่า 500+ คันในระบบ</p>
                  <Link href="/login">
                    <Button size="sm">สมัครสมาชิกเพื่อดูทั้งหมด</Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Shipments Column */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Package className="h-5 w-5 text-orange-500" /> ของที่รอคนไปส่ง
                </h3>
                <Link href="/login" className="text-sm text-primary hover:underline">ดูทั้งหมด</Link>
              </div>
              <div className="space-y-4">
                {shipments.slice(0, 2).map(shipment => (
                  <ShipmentRequestCard key={shipment.id} {...shipment} />
                ))}
                <div className="p-4 bg-orange-50 rounded-xl border border-dashed border-orange-200 text-center">
                  <p className="text-sm text-muted-foreground mb-2">มีงานส่งของรอคุณอยู่อีกเพียบ</p>
                  <Link href="/trips/new">
                    <Button size="sm" variant="outline" className="text-orange-600 border-orange-200 hover:bg-orange-100">สมัครคนขับเพื่อรับงาน</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // AUTHENTICATED USER VIEW
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Search Header */}
      <section className="bg-white border-b py-8 px-4 sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                {viewMode === 'sender' ? 'สวัสดี! คุณกำลังหาคนช่วยส่งของใช่มั้ย?' : 'สวัสดี! วันนี้คุณจะเดินทางไปไหน?'}
              </h1>
              <p className="text-muted-foreground text-sm">
                {viewMode === 'sender' ? 'ค้นหาเส้นทางที่มีคนเดินทางอยู่แล้ว เพื่อฝากส่งของ' : 'ค้นหารายการของที่รอคนไปส่งในเส้นทางของคุณ'}
              </p>
            </div>

            {/* Role Toggle */}
            <div className="bg-slate-100 p-1 rounded-lg border inline-flex shrink-0">
              <button
                onClick={() => setViewMode('sender')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'sender' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground hover:bg-slate-200/50'}`}
              >
                <Package className="h-4 w-4" /> ส่งของ
              </button>
              <button
                onClick={() => setViewMode('driver')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'driver' ? 'bg-white text-orange-600 shadow-sm' : 'text-muted-foreground hover:bg-slate-200/50'}`}
              >
                <Car className="h-4 w-4" /> รับหิ้ว
              </button>
            </div>
          </div>

          {/* Search Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1fr_auto] gap-3 items-end">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground ml-1">
                {viewMode === 'sender' ? 'รับของที่ (จังหวัด)' : 'ต้นทาง (จังหวัด)'}
              </label>
              <Input placeholder="เช่น กรุงเทพฯ" className="bg-slate-50 border-slate-200" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground ml-1">อำเภอ/เขต</label>
              <Input placeholder="เช่น จตุจักร" className="bg-slate-50 border-slate-200" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-muted-foreground ml-1">
                {viewMode === 'sender' ? 'ส่งไปที่ (จังหวัด)' : 'ปลายทาง (จังหวัด)'}
              </label>
              <Input placeholder="เช่น เชียงใหม่" className="bg-slate-50 border-slate-200" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground ml-1">อำเภอ/เขต</label>
              <Input placeholder="เช่น เมือง" className="bg-slate-50 border-slate-200" />
            </div>

            <Button className="w-full md:w-auto px-6 h-10">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Main Feed */}
      <section className="py-8 container mx-auto px-4 flex-1 max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            {viewMode === 'sender'
              ? <><Car className="h-5 w-5 text-primary" /> ผลลัพธ์การค้นหาคนขับ</>
              : <><Package className="h-5 w-5 text-orange-500" /> รายการของรอส่ง (แนะนำสำหรับคุณ)</>
            }
          </h2>
          <span className="text-sm text-muted-foreground">
            พบ {viewMode === 'sender' ? trips.length : shipments.length} รายการ
          </span>
        </div>

        {viewMode === 'sender' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {trips.map((trip) => (
              <TripCard key={trip.id} {...trip} />
            ))}
            {/* Add generic cards to make it look "full" as requested */}
            {[...Array(4)].map((_, i) => (
              <div key={`param-${i}`} className="opacity-50 grayscale hover:grayscale-0 transition-all">
                <TripCard
                  id={`mock-${i}`}
                  driverName="คนขับตัวอย่าง"
                  isVerified={true}
                  origin="กรุงเทพฯ"
                  destination="ต่างจังหวัด"
                  date={new Date().toISOString()}
                  vehicle="รถทั่วไป"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {shipments.map((shipment) => (
              <ShipmentRequestCard key={shipment.id} {...shipment} />
            ))}
            {/* Add generic cards to make it look "full" */}
            {[...Array(4)].map((_, i) => (
              <div key={`s-mock-${i}`} className="opacity-50 grayscale hover:grayscale-0 transition-all">
                <ShipmentRequestCard
                  id={`smock-${i}`}
                  senderName="ผู้ส่งตัวอย่าง"
                  origin="กรุงเทพฯ"
                  destination="ปริมณฑล"
                  itemName="พัสดุทั่วไป"
                  price={300 + (i * 50)}
                  date={new Date().toISOString()}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
