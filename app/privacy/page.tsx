export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-slate-950 py-12 px-4">
            <div className="container mx-auto max-w-4xl">
                <h1 className="text-3xl font-bold mb-6 text-white">นโยบายความเป็นส่วนตัว (Privacy Policy)</h1>
                <p className="text-slate-400 mb-8">แก้ไขล่าสุด: 16 มกราคม 2026</p>

                <div className="space-y-6 text-slate-200 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">1. ข้อมูลที่เราเก็บรวบรวม</h2>
                        <p>เราเก็บรวบรวมข้อมูลที่คุณให้โดยตรง เช่น:</p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                            <li>ข้อมูลส่วนตัว (ชื่อ, อีเมล, เบอร์โทรศัพท์)</li>
                            <li>ข้อมูลยานพาหนะและการเดินทาง (สำหรับคนขับ)</li>
                            <li>รูปภาพยืนยันตัวตนและสิ่งของที่ฝากส่ง</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">2. วิธีการใช้ข้อมูล</h2>
                        <p>เราใช้ข้อมูลของคุณเพื่อ:</p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                            <li>จับคู่การเดินทางระหว่างผู้ส่งและคนขับ</li>
                            <li>ยืนยันตัวตนเพื่อความปลอดภัยในชุมชน</li>
                            <li>ปรับปรุงประสิทธิภาพของแพลตฟอร์ม</li>
                            <li>ติดต่อสื่อสารเกี่ยวกับบริการ</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">3. การแบ่งปันข้อมูล</h2>
                        <p>
                            เราไม่ขายข้อมูลส่วนตัวของคุณให้แก่บุคคลที่สาม ข้อมูลที่จำเป็น (เช่น เบอร์โทรศัพท์, จุดนัดพบ)
                            จะถูกแบ่งปันเฉพาะกับคู่สัญญา (ผู้ส่ง/คนขับ) เมื่อมีการจับคู่สำเร็จเท่านั้น
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">4. ความปลอดภัยของข้อมูล</h2>
                        <p>
                            เราใช้มาตรการความปลอดภัยทางเทคนิคที่เหมาะสมเพื่อปกป้องข้อมูลของคุณ
                            อย่างไรก็ตาม การส่งข้อมูลผ่านอินเทอร์เน็ตไม่มีความปลอดภัย 100%
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">5. สิทธิของคุณ</h2>
                        <p>
                            คุณมีสิทธิในการเข้าถึง แก้ไข หรือขอลบข้อมูลส่วนตัวของคุณจากระบบของเราได้ทุกเมื่อ
                            โดยติดต่อทีมงานซัพพอร์ตของเรา
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
