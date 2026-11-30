# UTS Pemrograman Web 1 - Kopi Senja

| | |
|---|---|
| Nama | Ryandra Gunawan |
| NPM | 25552011102 |
| Kelas | TIF RP 25 F |
| Dosen | Nova Agustina, S.T., M.Kom. |

Repository ini berisi dua project:

- **Project 1** (`project1/`): website informasi kafe Kopi Senja pakai HTML, Bootstrap 5, dan JavaScript.
- **Project 2** (`project2/`): CRUD API untuk data informasi yang sama, dibuat pakai Node.js + Express.

---

## Project 1 - Website Kopi Senja

### Halaman

| File | Halaman |
|---|---|
| `index.html` | Halaman utama, berisi daftar informasi kafe |
| `detail.html` | Detail informasi, dibuka dari tombol "Selengkapnya" di halaman utama (`detail.html?id=...`) |
| `login.html` | Login, validasi pakai JavaScript (`if / else if / else`) |
| `register.html` | Registrasi akun baru (disimpan di localStorage) |
| `menu.html` | Menu utama, hanya bisa dibuka setelah login |

Akun bawaan untuk mencoba login: **admin / admin123**

### Cara menjalankan

Buka `project1/index.html` di browser, atau pakai Live Server di VS Code.

### Screenshot

**Halaman Utama**

![Halaman Utama](screenshots/01-beranda.jpg)

![Daftar Informasi](screenshots/02-beranda-informasi.jpg)

**Halaman Detail Informasi**

![Detail](screenshots/03-detail.jpg)

**Halaman Registrasi**

![Registrasi](screenshots/04-registrasi.jpg)

**Halaman Login** (contoh validasi password salah)

![Login](screenshots/05-login-gagal.jpg)

**Halaman Menu Utama** (setelah login)

![Menu Utama](screenshots/06-menu-utama.jpg)

**Footer** (tampil di semua halaman)

![Footer](screenshots/07-footer.jpg)

---

## Project 2 - CRUD API

### Cara menjalankan

```bash
cd project2
npm install
npm start
```

Server jalan di `http://localhost:3001`. Port bisa diganti lewat environment variable `PORT`.

### Endpoint

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/info` | Ambil semua data informasi |
| GET | `/api/info/:id` | Ambil satu data berdasarkan id |
| POST | `/api/info` | Tambah data baru |
| PUT | `/api/info/:id` | Ubah data berdasarkan id |
| DELETE | `/api/info/:id` | Hapus data berdasarkan id |

Contoh body untuk POST:

```json
{
  "judul": "Lowongan Barista",
  "kategori": "Karier",
  "ringkasan": "Dicari barista part-time.",
  "isi": "Kirim CV ke email kafe."
}
```

Field `judul`, `kategori`, `ringkasan`, dan `isi` wajib diisi. Kalau ada yang kosong, API membalas status `400`. Kalau id tidak ditemukan, API membalas status `404`.

Data disimpan di memori (array di `data.js`), jadi perubahan hilang saat server di-restart.

### Hasil Uji

**GET /api/info**

![GET semua data](screenshots/api-get-all.jpg)

**GET /api/info/2**

![GET by id](screenshots/api-get-by-id.jpg)

**GET /api/info/99** (id tidak ada)

![GET 404](screenshots/api-get-404.jpg)

<!--
  Tambahkan screenshot Postman untuk POST, PUT, dan DELETE di sini, contoh:

  **POST /api/info**
  ![POST](screenshots/postman-post.png)

  **PUT /api/info/7**
  ![PUT](screenshots/postman-put.png)

  **DELETE /api/info/7**
  ![DELETE](screenshots/postman-delete.png)
-->

---

@Copyright by 25552011102_RyandraGunawan_TIFRP25F
