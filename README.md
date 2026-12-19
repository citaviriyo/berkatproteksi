# Berkat Proteksi

[Situs Berkat Proteksi](https://berkatproteksi.my.id) membantu pemilik mobil membandingkan paket asuransi, memeriksa premi awal, dan mencari panduan klaim.

## Menjalankan proyek

Gunakan Node.js dan npm. Instal dependensi sesuai berkas kunci dengan `npm ci`, kemudian jalankan `npm run dev`. Buka [localhost](http://localhost:3000).

| Perintah | Fungsi |
| --- | --- |
| `npm test` | Memeriksa harga, tujuan tautan, dan isi draf WhatsApp |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npm run build` | Membangun versi produksi dan memeriksa tipe TypeScript |
| `npm start` | Menjalankan hasil build secara lokal |

## Konten dan kontak

Data paket, harga awal per tahun dalam rupiah, dan tujuan WhatsApp berada di `src/lib/proteksi.ts`. Jika harga penawaran berubah, perbarui juga nilai yang diharapkan di `tests/proteksi.test.ts`.

Formulir cek premi menggunakan harga awal yang sama dengan kartu paket. Detail kendaraan bersifat opsional. Saat pengunjung memilih **Lanjut ke WhatsApp**, browser membuka tautan WhatsApp berisi draf pesan. Pengunjung memutuskan kapan mengirim pesan. Tim Berkat Proteksi mengonfirmasi nilai premi akhir.

## Antarmuka

Situs menggunakan Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Motion Mini, dan next-themes. Font dan gambar tersedia secara lokal. Tema mengikuti perangkat hingga pengunjung memilih mode terang atau gelap.

Referensi komponen beserta ketentuan lisensinya tercantum dalam [catatan lisensi](public/lisensi.txt).
