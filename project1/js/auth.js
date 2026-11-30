// akun bawaan, supaya login bisa dicoba tanpa daftar dulu
const akunDefault = [
  { nama: "Admin", username: "admin", password: "admin123" }
];

function ambilAkun() {
  const data = localStorage.getItem("akun");
  if (data) {
    return JSON.parse(data);
  }
  return akunDefault;
}

function simpanAkun(akun) {
  localStorage.setItem("akun", JSON.stringify(akun));
}

function tampilPesan(teks, jenis) {
  const el = document.getElementById("pesan");
  el.className = "alert alert-" + jenis;
  el.textContent = teks;
}

function register(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const konfirmasi = document.getElementById("konfirmasi").value;
  const akun = ambilAkun();

  const sudahAda = akun.find(function (a) {
    return a.username === username;
  });

  if (nama === "" || username === "" || password === "") {
    tampilPesan("Semua kolom wajib diisi.", "danger");
  } else if (password.length < 6) {
    tampilPesan("Password minimal 6 karakter.", "danger");
  } else if (password !== konfirmasi) {
    tampilPesan("Konfirmasi password tidak sama.", "danger");
  } else if (sudahAda) {
    tampilPesan("Username sudah dipakai, coba yang lain.", "danger");
  } else {
    akun.push({ nama: nama, username: username, password: password });
    simpanAkun(akun);
    tampilPesan("Registrasi berhasil! Mengarahkan ke halaman login...", "success");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  }
}

function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const akun = ambilAkun();

  const user = akun.find(function (a) {
    return a.username === username;
  });

  if (username === "" || password === "") {
    tampilPesan("Username dan password wajib diisi.", "danger");
  } else if (!user) {
    tampilPesan("Username belum terdaftar.", "danger");
  } else if (user.password !== password) {
    tampilPesan("Password salah.", "danger");
  } else {
    localStorage.setItem("userLogin", JSON.stringify(user));
    window.location.href = "menu.html";
  }
}

function cekLogin() {
  const user = localStorage.getItem("userLogin");
  if (!user) {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("userLogin");
  window.location.href = "login.html";
}
