import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-muted py-12 mt-12">
            <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8 text-sm">
                <div>
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        ความปลอดภัยเป็นที่หนึ่ง
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>• สิ่งของต้องไม่ได้ปิดผนึก เพื่อการตรวจสอบ</li>
                        <li>• คนขับทุกคนต้องยืนยันตัวตนด้วยบัตรประชาชน</li>
                        <li>• มีระบบติดตามสถานะแบบ Real-time</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold mb-4">แพลตฟอร์ม Way-Pass</h3>
                    <p className="text-muted-foreground">
                        เชื่อมต่อคนขับที่มีที่ว่างในรถ กับคนที่ต้องการส่งของที่ดูแลยาก
                        บริการจับคู่แบบ P2P ที่มอบความไว้วางใจให้แก่กัน
                    </p>
                </div>
                <div>
                    <h3 className="font-bold mb-4">เมนูลัด</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        <li><Link href="/login" className="hover:text-primary transition-colors">เข้าสู่ระบบ</Link></li>
                        <li><Link href="/trips/new" className="hover:text-primary transition-colors">สร้างการเดินทาง</Link></li>
                        <li><Link href="/terms" className="hover:text-primary transition-colors">เงื่อนไขการให้บริการ</Link></li>
                        <li><Link href="/privacy" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-muted-foreground text-sm">
                <p>&copy; {new Date().getFullYear()} Way-Pass. สงวนลิขสิทธิ์</p>
            </div>
        </footer>
    );
}
