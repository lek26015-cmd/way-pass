export default function TermsPage() {
    return (
        <div className="min-h-screen bg-slate-950 py-12 px-4">
            <div className="container mx-auto max-w-4xl">
                <h1 className="text-3xl font-bold mb-6 text-white">เงื่อนไขการให้บริการ (Terms of Service)</h1>
                <p className="text-slate-400 mb-8">แก้ไขล่าสุด: 16 มกราคม 2026</p>

                <div className="space-y-6 text-slate-200 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">1. การยอมรับข้อตกลง</h2>
                        <p>
                            โดยการเข้าถึงหรือใช้งานแพลตฟอร์ม Way-Pass คุณตกลงที่จะผูกพันตามเงื่อนไขการให้บริการเหล่านี้
                            หากคุณไม่เห็นด้วยกับส่วนใดส่วนหนึ่งของเงื่อนไข คุณจะไม่ได้รับอนุญาตให้เข้าถึงบริการ
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">2. รายละเอียดบริการ</h2>
                        <p>
                            Way-Pass เป็นแพลตฟอร์มตัวกลาง (Peer-to-Peer) ที่เชื่อมต่อระหว่างผู้ส่งของและคนขับรถที่มีพื้นที่ว่าง
                            เราไม่ได้เป็นผู้ให้บริการขนส่งโดยตรง และไม่มีส่วนรับผิดชอบต่อความเสียหายที่เกิดขึ้นจากการขนส่งโดยตรง
                            อย่างไรก็ตาม เรามีระบบยืนยันตัวตนเพื่อความปลอดภัยเบื้องต้น
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">3. ข้อปฏิบัติของผู้ใช้งาน</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>คุณต้องมีอายุไม่ต่ำกว่า 18 ปีบริบูรณ์</li>
                            <li>ห้ามส่งสิ่งของผิดกฎหมาย วัตถุอันตราย หรือสิ่งมีชีวิต</li>
                            <li>สิ่งของที่ส่งต้องไม่อยู่ในบรรจุภัณฑ์ที่ปิดทึบจนไม่สามารถตรวจสอบได้ (Unsealed)</li>
                            <li>ผู้ขับขี่ต้องมีใบอนุญาตขับขี่ที่ถูกต้องตามกฎหมาย</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">4. การชำระเงินและค่าธรรมเนียม</h2>
                        <p>
                            การชำระเงินระหว่างผู้ส่งและผู้ขับขี่อาจเกิดขึ้นผ่านระบบของเราหรือตกลงกันเองตามความเหมาะสม
                            (ในระยะแรกเริ่ม) Way-Pass อาจเก็บค่าธรรมเนียมแพลตฟอร์มในอนาคตโดยจะแจ้งให้ทราบล่วงหน้า
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3 text-white">5. การยกเลิกและคืนเงิน</h2>
                        <p>
                            บริษัทขอสงวนสิทธิ์ในการพิจารณาการคืนเงินเป็นรายกรณี หากเกิดเหตุสุดวิสัยที่ทำให้ไม่สามารถให้บริการได้
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
