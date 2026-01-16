'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { User, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

interface TripCardProps {
    id: string;
    driverName: string;
    isVerified: boolean;
    origin: string;
    destination: string;
    date: string;
    priceEstimate?: string;
    vehicle: string;
}

export function TripCard({
    driverName,
    isVerified,
    origin,
    destination,
    date,
    vehicle,
}: TripCardProps) {
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    const handleBook = () => {
        if (!isAuthenticated) {
            router.push('/login');
        } else {
            // Navigate to booking flow (mock)
            alert('เข้าสู่กระบวนการจอง (สำหรับสมาชิก)');
        }
    };

    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
            <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-slate-500" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1">
                                <span className="font-semibold text-sm">{driverName}</span>
                                {isVerified && (
                                    <CheckCircle2 className="h-3 w-3 text-primary fill-transparent" />
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">{vehicle}</p>
                        </div>
                    </div>
                    {isVerified && <Badge variant="secondary" className="text-[10px] h-5">ยืนยันแล้ว</Badge>}
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-3">
                <div className="flex flex-col gap-2 relative">
                    {/* Timeline line */}
                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border -z-10"></div>

                    <div className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full border bg-background flex items-center justify-center z-0">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                        <p className="text-sm font-medium">{origin}</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full border bg-background flex items-center justify-center z-0">
                            <MapPin className="h-3 w-3 text-destructive" />
                        </div>
                        <p className="text-sm font-medium">{destination}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 p-2 rounded">
                    <Calendar className="h-3 w-3" />
                    {/* Use 'th-TH' locale for Thai date format */}
                    <span>{new Date(date).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full h-8 text-xs font-semibold" onClick={handleBook}>
                    จองพื้นที่
                </Button>
            </CardFooter>
        </Card>
    );
}
