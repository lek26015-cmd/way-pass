'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Truck, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useEffect, useState } from 'react';

export function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    // Hydration fix: wait until client-side to check auth
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                        <Truck className="h-6 w-6" />
                        <span>Way-Pass</span>
                    </Link>
                </div>
            </nav>
        );
    }

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                    <Truck className="h-6 w-6" />
                    <span>Way-Pass</span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/trips/new" className="text-sm font-medium hover:text-primary transition-colors hidden md:block">
                        สร้างการเดินทาง
                    </Link>

                    {isAuthenticated ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full border">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="@user" />
                                        <AvatarFallback>U</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <DropdownMenuLabel>บัญชีของคุณ</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/driver/dashboard" className="cursor-pointer">
                                        <LayoutDashboard className="mr-2 h-4 w-4" /> แดชบอร์ดคนขับ
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/sender/dashboard" className="cursor-pointer">
                                        <LayoutDashboard className="mr-2 h-4 w-4" /> แดชบอร์ดผู้ส่ง
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => { logout(); window.location.href = '/'; }} className="text-red-600 focus:text-red-600 cursor-pointer">
                                    <LogOut className="mr-2 h-4 w-4" /> ออกจากระบบ
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Link href="/login">
                            <Button>เข้าสู่ระบบ</Button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
