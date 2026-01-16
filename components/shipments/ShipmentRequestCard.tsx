'use client';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Box, Calendar, Package } from 'lucide-react';

interface ShipmentRequestProps {
    id: string;
    senderName: string;
    origin: string;
    destination: string;
    itemName: string;
    price: number;
    date: string;
    description?: string;
    imageUrl?: string;
}

export function ShipmentRequestCard({
    id,
    senderName,
    origin,
    destination,
    itemName,
    price,
    date,
    description,
    imageUrl
}: ShipmentRequestProps) {
    const handleAcceptJob = () => {
        alert('ฟีเจอร์นี้จะเปิดให้ใช้งานเร็วๆ นี้ (กดรับงาน)');
    };

    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video w-full bg-slate-100 relative items-center justify-center flex">
                {imageUrl ? (
                    <img src={imageUrl} alt={itemName} className="w-full h-full object-cover" />
                ) : (
                    <div className="flex flex-col items-center text-muted-foreground p-4">
                        <Package className="h-12 w-12 mb-2 opacity-50" />
                        <span className="text-xs">ไม่มีรูปภาพสินค้า</span>
                    </div>
                )}
                <Badge className="absolute top-2 right-2 bg-primary hover:bg-primary">
                    ฿{price}
                </Badge>
            </div>

            <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg leading-tight mb-1">{itemName}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Avatar className="h-5 w-5">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${senderName}`} />
                                <AvatarFallback>{senderName[0]}</AvatarFallback>
                            </Avatar>
                            <span>{senderName}</span>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-2 text-sm space-y-3">
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                    <div>
                        <span className="text-xs text-muted-foreground block">รับที่</span>
                        <span className="font-medium">{origin}</span>
                    </div>
                </div>
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                    <div>
                        <span className="text-xs text-muted-foreground block">ส่งที่</span>
                        <span className="font-medium">{destination}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mt-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-xs">ต้องการส่งภายใน: {new Date(date).toLocaleDateString('th-TH')}</span>
                </div>
                {description && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-2 bg-slate-50 p-2 rounded">
                        "{description}"
                    </p>
                )}
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full" onClick={handleAcceptJob}>
                    รับงานนี้ ({price} บาท)
                </Button>
            </CardFooter>
        </Card>
    );
}
