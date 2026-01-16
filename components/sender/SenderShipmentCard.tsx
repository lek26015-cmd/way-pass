'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Box, Car, Phone, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JobStatus } from '@/components/driver/ActiveJobCard';

interface SenderShipmentProps {
    id: string;
    driverName: string;
    driverPhone: string;
    origin: string;
    destination: string;
    itemName: string;
    status: JobStatus;
    price: number;
    pickupTime?: string;
    deliveryTime?: string;
}

export function SenderShipmentCard({
    id,
    driverName,
    driverPhone,
    origin,
    destination,
    itemName,
    status,
    price,
    pickupTime,
    deliveryTime,
}: SenderShipmentProps) {

    const getStatusInfo = () => {
        switch (status) {
            case 'pending':
                return { label: 'รอรับของ', color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: Box };
            case 'picked_up': // Legacy support
            case 'in_transit':
                return { label: 'กำลังเดินทาง', color: 'bg-purple-50 text-purple-700 border-purple-200', icon: Car };
            case 'delivered':
                return { label: 'จัดส่งสำเร็จ', color: 'bg-green-50 text-green-700 border-green-200', icon: CheckCircle2 };
        }
    };

    const statusInfo = getStatusInfo();
    const StatusIcon = statusInfo.icon;

    return (
        <Card className={cn("overflow-hidden border-l-4", status === 'delivered' ? 'border-l-green-500 opacity-75' : 'border-l-primary')}>
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${driverName}`} />
                            <AvatarFallback>{driverName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base font-bold">คนขับ: {driverName}</CardTitle>
                            <div className="flex items-center text-xs text-muted-foreground gap-1">
                                <Phone className="h-3 w-3" /> {driverPhone}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline" className={statusInfo.color}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {statusInfo.label}
                        </Badge>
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
                            <p className="text-xs text-muted-foreground">จุดรับของ</p>
                            <p className="font-medium">{origin}</p>
                            {(status === 'in_transit' || status === 'delivered') && (
                                <div className="text-[10px] text-green-600 mt-1 bg-green-50 p-1 rounded w-fit flex items-center gap-1">
                                    <CheckCircle2 className="h-3 w-3" /> รับของแล้ว: {pickupTime || '10:30 น.'}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                            <MapPin className="h-3.5 w-3.5" />
                        </div>
                        <div className="w-full">
                            <p className="text-xs text-muted-foreground">จุดส่งของ</p>
                            <p className="font-medium">{destination}</p>
                            {status === 'delivered' && (
                                <div className="text-[10px] text-green-600 mt-1 bg-green-50 p-1 rounded w-fit flex items-center gap-1">
                                    <CheckCircle2 className="h-3 w-3" /> ถึงปลายทางแล้ว: {deliveryTime || '11:45 น.'}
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
                        <p className="text-xs text-muted-foreground">พัสดุมีการรับประกันความเสียหาย</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
