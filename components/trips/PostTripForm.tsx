'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, MapPin, Truck, Upload, Map } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

const tripSchema = z.object({
    origin_province: z.string().min(2, 'กรุณาระบุจังหวัดต้นทาง'),
    origin_district: z.string().min(2, 'กรุณาระบุอำเภอ/เขตต้นทาง'),
    destination_province: z.string().min(2, 'กรุณาระบุจังหวัดปลายทาง'),
    destination_district: z.string().min(2, 'กรุณาระบุอำเภอ/เขตปลายทาง'),
    date: z.string().refine((val) => new Date(val) > new Date(), {
        message: 'เวลาเดินทางต้องเป็นอนาคต',
    }),
    vehicle_type: z.enum(['sedan', 'suv', 'pickup']),
    license_plate: z.string().min(2, 'กรุณาระบุเลขทะเบียนรถ'),
    space_description: z.string().min(10, 'กรุณาระบุรายละเอียดพื้นที่ว่างในรถ'),
});

type TripFormValues = z.infer<typeof tripSchema>;

export function PostTripForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<TripFormValues>({
        resolver: zodResolver(tripSchema),
        defaultValues: {
            vehicle_type: 'sedan',
        },
    });

    const onSubmit = async (data: TripFormValues) => {
        setIsSubmitting(true);
        // Simulate API call
        console.log('Submitting trip:', data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        alert('สร้างการเดินทางเรียบร้อย! (จำลองระบบ)');
        setIsSubmitting(false);
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg border-t-4 border-t-primary">
            <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                    <Truck className="h-6 w-6 text-primary" />
                    สร้างการเดินทางใหม่
                </CardTitle>
                <CardDescription>
                    ระบุเส้นทางของคุณให้ชัดเจน เพื่อให้ผู้ส่งของสามารถจองพื้นที่ได้สะดวกขึ้น
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit(onSubmit)}>
                <CardContent className="space-y-6">
                    {/* Origin Section */}
                    <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                        <Label className="text-base font-semibold text-primary flex items-center gap-2">
                            <MapPin className="h-4 w-4" /> จุดเริ่มต้น (ต้นทาง)
                        </Label>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="origin_province">จังหวัด</Label>
                                <Input
                                    id="origin_province"
                                    placeholder="เช่น กรุงเทพฯ"
                                    {...register('origin_province')}
                                />
                                {errors.origin_province && (
                                    <p className="text-sm text-destructive">{errors.origin_province.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="origin_district">อำเภอ/เขต</Label>
                                <Input
                                    id="origin_district"
                                    placeholder="เช่น จตุจักร"
                                    {...register('origin_district')}
                                />
                                {errors.origin_district && (
                                    <p className="text-sm text-destructive">{errors.origin_district.message}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Destination Section */}
                    <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                        <Label className="text-base font-semibold text-primary flex items-center gap-2">
                            <Map className="h-4 w-4" /> ปลายทาง
                        </Label>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="destination_province">จังหวัด</Label>
                                <Input
                                    id="destination_province"
                                    placeholder="เช่น เชียงใหม่"
                                    {...register('destination_province')}
                                />
                                {errors.destination_province && (
                                    <p className="text-sm text-destructive">{errors.destination_province.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="destination_district">อำเภอ/เขต</Label>
                                <Input
                                    id="destination_district"
                                    placeholder="เช่น เมืองเชียงใหม่"
                                    {...register('destination_district')}
                                />
                                {errors.destination_district && (
                                    <p className="text-sm text-destructive">{errors.destination_district.message}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Date & Vehicle */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">เวลาเดินทาง</Label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="date"
                                    type="datetime-local"
                                    className="pl-9"
                                    {...register('date')}
                                />
                            </div>
                            {errors.date && (
                                <p className="text-sm text-destructive">{errors.date.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="vehicle_type">ประเภทรถ</Label>
                            <select
                                id="vehicle_type"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                {...register('vehicle_type')}
                            >
                                <option value="sedan">รถเก๋ง (Sedan)</option>
                                <option value="suv">รถอเนกประสงค์ (SUV)</option>
                                <option value="pickup">รถกระบะ (Pickup)</option>
                            </select>
                        </div>
                    </div>

                    {/* Car Details */}
                    <div className="space-y-2">
                        <Label htmlFor="license_plate">เลขทะเบียนรถ</Label>
                        <Input
                            id="license_plate"
                            placeholder="เช่น 1กข-1234"
                            {...register('license_plate')}
                        />
                        {errors.license_plate && (
                            <p className="text-sm text-destructive">
                                {errors.license_plate.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="space_description">รายละเอียดพื้นที่ว่าง</Label>
                        <Textarea
                            id="space_description"
                            placeholder="อธิบายพื้นที่ว่างในรถ เช่น 'กระโปรงหลังว่าง ใส่กระเป๋าใหญ่ได้ 2 ใบ หรือต้นไม้ 10 ต้น'"
                            {...register('space_description')}
                        />
                        {errors.space_description && (
                            <p className="text-sm text-destructive">
                                {errors.space_description.message}
                            </p>
                        )}
                    </div>

                    {/* Photo Upload Mock */}
                    <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 transition-colors">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                            คลิกเพื่ออัพโหลดรูปภาพพื้นที่รถ
                        </p>
                        <span className="text-xs text-muted-foreground block mt-1">
                            (ระบบจำลอง: ยังไม่ได้อัพโหลดจริง)
                        </span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full h-12 text-lg" disabled={isSubmitting}>
                        {isSubmitting ? 'กำลังบันทึก...' : 'ยืนยันการสร้างการเดินทาง'}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
