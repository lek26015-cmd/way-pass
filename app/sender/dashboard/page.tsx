'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { SenderShipmentCard } from '@/components/sender/SenderShipmentCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SenderDashboard() {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading || !isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-8 px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-primary">การจัดส่งของฉัน</h1>
                <p className="text-muted-foreground text-sm">ติดตามสถานะพัสดุที่คุณฝากส่งได้ที่นี่</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="active">กำลังดำเนินการ</TabsTrigger>
                    <TabsTrigger value="history">ประวัติการส่ง</TabsTrigger>
                </TabsList>

                <TabsContent value="active" className="space-y-4">
                    <SenderShipmentCard
                        id="ship-1"
                        driverName="คุณสมชาย (ใจดี)"
                        driverPhone="089-999-8888"
                        origin="สุขุมวิท 24"
                        destination="เซ็นทรัล พระราม 9"
                        itemName="เอกสารสำคัญ ซองสีน้ำตาล"
                        status="in_transit"
                        price={150}
                        pickupTime="13:15 น."
                    />
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                    <SenderShipmentCard
                        id="ship-history-1"
                        driverName="คุณมานะ (รถกระบะ)"
                        driverPhone="081-222-3333"
                        origin="ลาดพร้าว 71"
                        destination="บางนา กม.5"
                        itemName="โต๊ะคอมพิวเตอร์ (ถอดประกอบ)"
                        status="delivered"
                        price={450}
                        pickupTime="09:30 น."
                        deliveryTime="10:45 น."
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
}
