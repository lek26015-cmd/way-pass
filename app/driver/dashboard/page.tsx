'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ActiveJobCard } from '@/components/driver/ActiveJobCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DriverDashboard() {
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
                <h1 className="text-2xl font-bold text-primary">งานของฉัน</h1>
                <p className="text-muted-foreground text-sm">จัดการสถานะการจัดส่งของคุณได้ที่นี่</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="active">งานที่กำลังทำ</TabsTrigger>
                    <TabsTrigger value="history">ประวัติงาน</TabsTrigger>
                </TabsList>

                <TabsContent value="active" className="space-y-4">
                    {/* Mock Active Job */}
                    <ActiveJobCard
                        id="job-1"
                        senderName="คุณวิชัย (ร้านต้นไม้)"
                        senderPhone="089-123-4567"
                        origin="ตลาดนัดจตุจักร ประตู 2"
                        destination="คอนโด The Line พหลโยธิน"
                        itemName="ต้นมอนสเตอร่า กระถาง 8 นิ้ว"
                        price={350}
                        initialStatus="pending"
                    />
                    <ActiveJobCard
                        id="job-2"
                        senderName="คุณสมศรี"
                        senderPhone="081-987-6543"
                        origin="รังสิต คลอง 3"
                        destination="อนุสาวรีย์ชัยฯ"
                        itemName="เค้กวันเกิด 2 ปอนด์"
                        price={200}
                        initialStatus="picked_up"
                    />
                </TabsContent>

                <TabsContent value="history">
                    <div className="text-center py-12 text-muted-foreground">
                        <p>ยังไม่มีประวัติงานที่สำเร็จ</p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
