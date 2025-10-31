# 📱 Phone Tracker - Prototype Google Maps untuk Melacak Nomor Telepon

Aplikasi web modern untuk melacak lokasi kontak yang tersimpan dengan antarmuka mirip Google Maps.

## ✨ Fitur

- 🗺️ **Tampilan Peta Interaktif** - Visualisasi lokasi kontak dalam peta yang menarik
- 📞 **Daftar Kontak** - Lihat semua kontak dengan nomor telepon dan status online/offline
- 🔍 **Pencarian Real-time** - Cari kontak berdasarkan nama atau nomor telepon
- 📍 **Marker Lokasi** - Marker interaktif dengan animasi pulse untuk pengguna online
- 💚 **Status Online/Offline** - Indikator visual untuk status kontak
- 📊 **Info Card Detail** - Informasi lengkap kontak saat marker diklik
- 🎨 **UI Modern** - Desain clean dengan Tailwind CSS

## 🚀 Cara Menjalankan

### Development Mode

```bash
cd phone-tracker
npm run dev
```

Buka browser dan akses: `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## 🛠️ Teknologi yang Digunakan

- **Next.js 16** - React framework dengan App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management modern

## 📂 Struktur Proyek

```
phone-tracker/
├── app/
│   ├── page.tsx          # Halaman utama dengan state management
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles & animations
├── components/
│   ├── MapView.tsx       # Komponen peta interaktif
│   ├── ContactList.tsx   # Daftar kontak sidebar
│   └── SearchBar.tsx     # Komponen pencarian
└── public/               # Static assets
```

## 🎯 Fitur Utama

### 1. Map View
- Marker interaktif untuk setiap kontak
- Animasi pulse untuk pengguna online
- Info card dengan detail kontak
- Kontrol zoom dan reset
- Grid background untuk efek peta

### 2. Contact List
- Avatar dengan initial nama
- Status indicator (online/offline)
- Informasi waktu terakhir terlihat
- Koordinat lokasi
- Quick actions (Lihat di Peta, Hubungi)

### 3. Search & Filter
- Pencarian real-time
- Filter berdasarkan nama atau nomor
- Clear button untuk reset pencarian

### 4. Statistics
- Total kontak tersimpan
- Jumlah kontak online

## 📝 Data Kontak

Aplikasi ini menggunakan data mock dengan 5 kontak contoh:
- Ahmad Rizki
- Siti Nurhaliza
- Budi Santoso
- Dewi Lestari
- Eko Prasetyo

Setiap kontak memiliki:
- Nama
- Nomor telepon
- Koordinat lokasi (lat, lng)
- Status (online/offline)
- Waktu terakhir terlihat

## 🎨 Customization

### Menambah Kontak Baru

Edit file `app/page.tsx` dan tambahkan kontak baru di array `mockContacts`:

```typescript
{
  id: "6",
  name: "Nama Kontak",
  phone: "+62 xxx-xxxx-xxxx",
  location: { lat: -6.xxxx, lng: 106.xxxx },
  lastSeen: "x menit yang lalu",
  status: "online",
}
```

### Mengubah Warna Tema

Edit file `app/globals.css` untuk mengubah color scheme atau tambahkan animasi custom.

## 📱 Responsive Design

Aplikasi ini dioptimalkan untuk:
- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)

## 🔮 Pengembangan Selanjutnya

Fitur yang bisa ditambahkan:
- [ ] Integrasi dengan Google Maps API real
- [ ] Real-time location tracking
- [ ] Notifikasi saat kontak online
- [ ] History pergerakan lokasi
- [ ] Export data ke CSV/PDF
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Filter berdasarkan status
- [ ] Grouping kontak

## 📄 License

MIT License - Bebas digunakan untuk keperluan pribadi dan komersial.

---

Dibuat dengan ❤️ menggunakan Next.js dan Tailwind CSS
