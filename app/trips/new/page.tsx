'use client';

import { PostTripForm } from '@/components/trips/PostTripForm';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function PostTripPage() {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // If not loading and not authenticated, redirect to login with returnUrl
        if (!isLoading && !isAuthenticated) {
            const returnUrl = encodeURIComponent('/trips/new');
            router.push(`/login?returnUrl=${returnUrl}`);
        }
    }, [isAuthenticated, isLoading, router]);

    // Show nothing while checking auth to prevent flash of content
    if (isLoading || !isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="mb-8 text-center max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold tracking-tight mb-2 text-primary">สร้างการเดินทางของคุณ</h1>
                <p className="text-muted-foreground">
                    แบ่งปันพื้นที่ว่างในรถของคุณ เพื่อช่วยนำส่งสิ่งของและสร้างรายได้ระหว่างการเดินทาง
                </p>
            </div>
            <PostTripForm />
        </div>
    );
}
