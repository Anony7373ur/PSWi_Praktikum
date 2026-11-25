const pesan = document.querySelector("#pesan");
const form = document.querySelector("#form-peserta");

const KEY = "pswi.peserta.v1";
function simpan() {
  localStorage.setItem(KEY, JSON.stringify(peserta));
}

let peserta = [{ id: 1, nama: "Rina" }, { id: 2, nama: "Budi" }];

function render() {
  daftar.replaceChildren();
  for (const p of peserta) {
    const li = document.createElement("li");
    li.textContent = p.nama; 
    daftar.append(li);
    const btn = document.createElement("button");
    btn.type = "button"; 
    btn.textContent = "Hapus";
    btn.dataset.id = String(p.id);
    li.append(btn); 
  }
}

try {
  const raw = localStorage.getItem(KEY);
  if (raw !== null) {
    const data = JSON.parse(raw);
    if (!Array.isArray(data) || !data.every(p => Number.isInteger(p.id) && p.id > 0 && typeof p.nama === "string")) {
      throw new Error("Data peserta tidak sesuai");
    }
    peserta = data;
  }
} catch (error) {
  peserta = [];
  pesan.textContent = "Data lokal bermasalah. Periksa/reset key latihan.";
}

render();

let berikutnya = Math.max(0, ...peserta.map(p => p.id)) + 1;

function ubahNama(id, nama) {
  const bersih = nama.trim();
  if (!bersih) return false;
  peserta = peserta.map(p => p.id === id ? { ...p, nama: bersih } : p);
  simpan();
  render();
  return true;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const nama = String(new FormData(form).get("nama") ?? "").trim();
  if (!nama) { pesan.textContent = "Nama harus diisi"; return; }
  peserta.push({ id: berikutnya++, nama });
  simpan();
  render();
  form.reset();
});

daftar.addEventListener("click", event => {
  const btn = event.target.closest("button[data-id]");
  if (!btn || !daftar.contains(btn)) return;
  const id = Number(btn.dataset.id);
  peserta = peserta.filter(p => p.id !== id);
  simpan();
  render();
});
