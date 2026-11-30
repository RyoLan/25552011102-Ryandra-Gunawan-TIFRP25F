const express = require("express");
const daftarInfo = require("./data");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// izinkan API dipanggil dari browser (misalnya Hoppscotch atau halaman Project 1)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Private-Network", "true");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "API Kopi Senja jalan. Coba buka /api/info" });
});

// READ - ambil semua informasi
app.get("/api/info", (req, res) => {
  res.json({
    status: "success",
    total: daftarInfo.length,
    data: daftarInfo
  });
});

// READ - ambil satu informasi berdasarkan id
app.get("/api/info/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = daftarInfo.find((x) => x.id === id);

  if (!item) {
    return res.status(404).json({ status: "error", message: "Informasi tidak ditemukan" });
  }

  res.json({ status: "success", data: item });
});

// CREATE - tambah informasi baru
app.post("/api/info", (req, res) => {
  const { judul, kategori, ringkasan, isi, gambar } = req.body || {};

  if (!judul || !kategori || !ringkasan || !isi) {
    return res.status(400).json({
      status: "error",
      message: "judul, kategori, ringkasan, dan isi wajib diisi"
    });
  }

  let idBaru = 1;
  if (daftarInfo.length > 0) {
    idBaru = Math.max(...daftarInfo.map((x) => x.id)) + 1;
  }

  const itemBaru = {
    id: idBaru,
    judul: judul,
    kategori: kategori,
    ringkasan: ringkasan,
    isi: isi,
    gambar: gambar || ""
  };

  daftarInfo.push(itemBaru);

  res.status(201).json({
    status: "success",
    message: "Informasi berhasil ditambahkan",
    data: itemBaru
  });
});

// UPDATE - ubah informasi berdasarkan id
app.put("/api/info/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = daftarInfo.findIndex((x) => x.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Informasi tidak ditemukan" });
  }

  const { judul, kategori, ringkasan, isi, gambar } = req.body || {};
  const lama = daftarInfo[index];

  // field yang tidak dikirim tetap pakai nilai lama
  daftarInfo[index] = {
    id: lama.id,
    judul: judul || lama.judul,
    kategori: kategori || lama.kategori,
    ringkasan: ringkasan || lama.ringkasan,
    isi: isi || lama.isi,
    gambar: gambar || lama.gambar
  };

  res.json({
    status: "success",
    message: "Informasi berhasil diubah",
    data: daftarInfo[index]
  });
});

// DELETE - hapus informasi berdasarkan id
app.delete("/api/info/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = daftarInfo.findIndex((x) => x.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Informasi tidak ditemukan" });
  }

  const terhapus = daftarInfo.splice(index, 1);

  res.json({
    status: "success",
    message: "Informasi berhasil dihapus",
    data: terhapus[0]
  });
});

// route yang tidak ada
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Endpoint tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
