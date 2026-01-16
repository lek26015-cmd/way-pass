'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Box, Phone, Navigation, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type JobStatus = 'pending' | 'picked_up' | 'in_transit' | 'delivered';

interface ActiveJobProps {
    id: string;
    senderName: string;
    senderPhone: string;
    origin: string;
    destination: string;
    itemName: string;
    itemImage?: string;
    initialStatus?: JobStatus;
    price: number;
}

export function ActiveJobCard({
    id,
    senderName,
    senderPhone,
    origin,
    destination,
    itemName,
    initialStatus = 'pending',
    price,
}: ActiveJobProps) {
    const [status, setStatus] = useState<JobStatus>(initialStatus);
    const [pinnedLocations, setPinnedLocations] = useState<{ pickup?: string, dropoff?: string }>({});

    const simulatePinning = (type: 'pickup' | 'dropoff') => {
        // Mock getting current location
        const timestamp = new Date().toLocaleTimeString('th-TH');
        const mockCoords = type === 'pickup'
            ? '13.7563° N, 100.5018° E' // Bangkok
            : '13.8055° N, 100.5561° E'; // Destination

        return `${mockCoords} (${timestamp})`;
    };

    const handleAction = () => {
        if (status === 'pending') {
            if (confirm('ยืนยันว่าได้รับของแล้ว? (ระบบจะปักหมุดตำแหน่งปัจจุบัน)')) {
                const location = simulatePinning('pickup');
                setPinnedLocations(prev => ({ ...prev, pickup: location }));
                // Skip 'picked_up' state and go directly to 'in_transit'
                setStatus('in_transit');
            }
        } else if (status === 'in_transit') {
            if (confirm('ยืนยันส่งของถึงมือผู้รับ? (ระบบจะปักหมุดตำแหน่งปัจจุบัน)')) {
                const location = simulatePinning('dropoff');
                setPinnedLocations(prev => ({ ...prev, dropoff: location }));
                setStatus('delivered');
            }
        }
    };

    const getStatusBadge = () => {
        switch (status) {
            case 'pending':
                return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">รอรับของ</Badge>;
            case 'picked_up': // Handling legacy state just in case
                return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">รับของแล้ว</Badge>;
            case 'in_transit':
                return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">กำลังเดินทาง</Badge>;
            case 'delivered':
                return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">ส่งสำเร็จ</Badge>;
        }
    };

    const getActionButton = () => {
        switch (status) {
            case 'pending':
                return (
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleAction}>
                        <Box className="mr-2 h-4 w-4" /> ยืนยันรับของ & ปักหมุด
                    </Button>
                );
            case 'picked_up': // Should be skipped, but keep button just in case
                return (
                    <Button className="w-full" variant="secondary" onClick={() => setStatus('in_transit')}>
                        <Navigation className="mr-2 h-4 w-4" /> เริ่มออกเดินทาง
                    </Button>
                );
            case 'in_transit':
                return (
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={handleAction}>
                        <CheckCircle2 className="mr-2 h-4 w-4" /> ยืนยันส่งมอบ & ปักหมุด
                    </Button>
                );
            case 'delivered':
                return (
                    <Button className="w-full" variant="outline" disabled>
                        งานเสร็จสิ้น
                    </Button>
                );
        }
    };

    return (
        <Card className={cn("overflow-hidden border-l-4", status === 'delivered' ? 'border-l-green-500 opacity-75' : 'border-l-primary')}>
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${senderName}`} />
                            <AvatarFallback>{senderName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base font-bold">{senderName}</CardTitle>
                            <div className="flex items-center text-xs text-muted-foreground gap-1">
                                <Phone className="h-3 w-3" /> {senderPhone}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        {getStatusBadge()}
                        <span className="text-sm font-semibold text-primary">฿{price}</span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4 text-sm mt-2">
                {/* Route */}
                <div className="space-y-3 relative pl-2">
                    <div className="absolute left-[15px] top-2 bottom-6 w-0.5 bg-border -z-10 border-l border-dashed"></div>

                    <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                            <div className="h-2.5 w-2.5 rounded-full bg-current" />
                        </div>
                        <div className="w-full">
                            <p className="text-xs text-muted-foreground">รับของที่</p>
                            <p className="font-medium">{origin}</p>
                            {pinnedLocations.pickup && (
                                <div className="flex items-center gap-1 text-[10px] text-green-600 mt-1 bg-green-50 p-1 rounded w-fit">
                                    <MapPin className="h-3 w-3" /> ปักหมุดแล้ว: {pinnedLocations.pickup}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                            <MapPin className="h-3.5 w-3.5" />
                        </div>
                        <div className="w-full">
                            <p className="text-xs text-muted-foreground">ส่งที่</p>
                            <p className="font-medium">{destination}</p>
                            {pinnedLocations.dropoff && (
                                <div className="flex items-center gap-1 text-[10px] text-green-600 mt-1 bg-green-50 p-1 rounded w-fit">
                                    <MapPin className="h-3 w-3" /> ปักหมุดแล้ว: {pinnedLocations.dropoff}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Item Details */}
                <div className="bg-muted/30 p-3 rounded-lg flex gap-3 items-center">
                    <div className="h-12 w-12 bg-slate-200 rounded-md flex items-center justify-center shrink-0 text-muted-foreground">
                        <Box className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-medium">{itemName}</p>
                        <p className="text-xs text-muted-foreground">ของแตกหักง่าย • ไม่ซ้อนทับ</p>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="bg-muted/20 p-4">
                {getActionButton()}
            </CardFooter>
        </Card>
    );
}
