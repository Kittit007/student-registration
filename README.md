# EcoSwap Web v2 (รองรับอัปโหลดรูปภาพสินค้า)

## สิ่งที่เพิ่มใหม่ใน v2
- เลือกรูปภาพจากเครื่อง (JPG / PNG / WEBP) พร้อมแสดง **ตัวอย่างรูป (Preview)** และปุ่มลบรูปก่อนกดลงขาย
- **โหมด Local (ยังไม่ใส่ Supabase Key)**: ย่อขนาดรูปอัตโนมัติและเก็บเป็น Base64 Data URL เพื่อทดสอบได้ทันที
- **โหมด Supabase**: อัปโหลดไฟล์รูปขึ้น **Supabase Storage** (`product-images`) และบันทึก Public URL ลงตาราง `products`

## ตั้งค่า Supabase Storage (รันเพิ่มใน SQL Editor)
```sql
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "public_read_product_images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "auth_upload_product_images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');
```
