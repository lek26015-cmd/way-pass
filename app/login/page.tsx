'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PackageOpen, Chrome, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function LoginForm() {
    const { login } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const returnUrl = searchParams.get('returnUrl');

    const handleBypassLogin = () => {
        login();
        if (returnUrl) {
            router.push(decodeURIComponent(returnUrl));
        } else {
            router.push('/');
        }
    };

    return (
        <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
            <CardHeader className="space-y-2 text-center">
                <div className="flex justify-center mb-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <PackageOpen className="h-6 w-6 text-primary" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold text-primary">ยินดีต้อนรับกลับ</CardTitle>
                <CardDescription>
                    เข้าสู่ระบบเพื่อเริ่มส่งของ หรือหารายได้พิเศษ
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button variant="outline" className="w-full relative h-11" type="button">
                    <Chrome className="mr-2 h-4 w-4" />
                    ดำเนินการต่อด้วย Google
                </Button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                            หรือเข้าสู่ระบบด้วยอีเมล
                        </span>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">อีเมล</Label>
                    <Input id="email" type="email" placeholder="name@example.com" />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">รหัสผ่าน</Label>
                        <Link href="#" className="text-xs text-primary hover:underline">
                            ลืมรหัสผ่าน?
                        </Link>
                    </div>
                    <Input id="password" type="password" />
                </div>

                <Button className="w-full h-11" type="submit">
                    เข้าสู่ระบบ
                </Button>

                {/* DEMO BYPASS BUTTON */}
                <div className="pt-4 border-t mt-4">
                    <Button
                        variant="destructive"
                        className="w-full h-9 text-xs opacity-90 hover:opacity-100"
                        type="button"
                        onClick={handleBypassLogin}
                    >
                        <ShieldAlert className="mr-2 h-3 w-3" />
                        [Test Mode] กดเพื่อข้ามการล็อกอิน (Bypass)
                    </Button>
                </div>

            </CardContent>
            <CardFooter className="flex flex-col gap-4 text-center text-sm text-muted-foreground">
                <div>
                    ยังไม่มีบัญชี?{' '}
                    <Link href="/trips/new" className="text-primary hover:underline font-medium">
                        สมัครสมาชิก
                    </Link>
                </div>
                <p className="text-xs px-8">
                    การเข้าสู่ระบบแสดงว่าคุณยอมรับ <Link href="/terms" className="underline">เงื่อนไขการให้บริการ</Link> และ <Link href="/privacy" className="underline">นโยบายความเป็นส่วนตัว</Link> ของเรา
                </p>
            </CardFooter>
        </Card>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/20 px-4 py-12">
            <Suspense fallback={<div>Loading...</div>}>
                <LoginForm />
            </Suspense>
        </div>
    );
}
