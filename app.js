const KEY = "workplan_pro_v5";
const LAYANAN = [
  {id:1,n:"Servis Berkala & Ganti Oli",h:350000,hint:45,berat:0},
  {id:2,n:"Tune Up & Kalibrasi Injeksi",h:600000,hint:120,berat:0},
  {id:3,n:"Diagnostik Kelistrikan & ECU",h:500000,hint:120,berat:0},
  {id:4,n:"Perbaikan Rem & Kaki-kaki",h:750000,hint:150,berat:0},
  {id:5,n:"Overhaul Mesin / Transmisi",h:3500000,hint:300,berat:1},
  {id:6,n:"Body Repair & Cat Panel",h:2500000,hint:240,berat:1}
];

function hariIni(){ return new Date().toLocaleDateString("sv-SE"); }

function dataAwal(){
  return {
    tek:[
      {id:1,n:"Andi Wijaya",sp:"Mekanik Mesin",lv:"Ahli"},
      {id:2,n:"Budi Santoso",sp:"Kelistrikan & Diagnostik",lv:"Ahli"},
      {id:3,n:"Candra Kusuma",sp:"Servis Berkala & Rem",lv:"Pemula"},
      {id:4,n:"Dedi Kurniawan",sp:"Body & Finishing",lv:"Pemula"}
    ],
    jobs:[
      // OKTOBER 2026
      {id:1,k:"SPK-001",c:"Budi Hartono",u:"Avanza B 1120 KZA",l:1,est:50,kel:"Ganti oli 10.000 km",pr:"Normal",st:"Selesai",t:3,done:"2026-10-05",qc:"Oli & filter baru, mesin halus",h:350000},
      {id:2,k:"SPK-002",c:"PT Maju Bersama",u:"L300 B 9301 TYA",l:2,est:120,kel:"Mesin pincang saat tarikan awal",pr:"Tinggi",st:"Selesai",t:1,done:"2026-10-12",qc:"Injektor bersih, tenaga pulih",h:600000},
      {id:3,k:"SPK-003",c:"Rina Wulandari",u:"Yaris B 8821 RTY",l:4,est:140,kel:"Rem bunyi mendecit keras",pr:"Normal",st:"Selesai",t:3,p:1,done:"2026-10-18",qc:"Kampas rem depan diganti, aman",h:750000},
      {id:4,k:"SPK-004",c:"Agus Salim",u:"Pajero B 5501 PLQ",l:5,est:320,kel:"Overheat saat tanjakan curam",pr:"Urgent",st:"Selesai",t:1,p:3,done:"2026-10-25",qc:"Packing silinder head & radiator diganti",h:3500000},
      {id:5,k:"SPK-005",c:"Suryadi",u:"Innova B 3390 UZX",l:3,est:110,kel:"Lampu indikator ABS & Check Engine nyala",pr:"Tinggi",st:"Selesai",t:2,done:"2026-10-29",qc:"Reset ECU & ganti sensor roda kanan",h:500000},

      // NOVEMBER 2026
      {id:6,k:"SPK-006",c:"Hendra Gunawan",u:"Innova B 1482 UJK",l:1,est:45,kel:"Servis 20.000 km",pr:"Normal",st:"Selesai",t:3,done:"2026-11-04",qc:"Oli shell & filter original",h:350000},
      {id:7,k:"SPK-007",c:"Bambang H.",u:"Terios B 2731 PQR",l:4,est:140,kel:"Berdecit saat mengerem",pr:"Normal",st:"Selesai",t:3,done:"2026-11-08",qc:"Bunyi hilang saat tes jalan",h:750000},
      {id:8,k:"SPK-008",c:"Nadia K.",u:"CX-5 B 8812 NAD",l:6,est:270,kel:"Bumper baret & penyok",pr:"Normal",st:"Selesai",t:4,p:1,done:"2026-11-15",qc:"Warna cocok, penyok rata halus",h:2500000},
      {id:9,k:"SPK-009",c:"Rudi S.",u:"Avanza B 4410 RDS",l:1,est:50,kel:"Ganti oli rutin",pr:"Rendah",st:"Selesai",t:3,done:"2026-11-20",qc:"Semua aman",h:350000},
      {id:10,k:"SPK-010",c:"PT Antar Cepat",u:"GranMax B 7781 QWE",l:2,est:130,kel:"Tarikan berat BBM boros",pr:"Tinggi",st:"Selesai",t:1,done:"2026-11-26",qc:"Tune up & kalibrasi busi beres",h:600000},

      // DESEMBER 2026 (Job Aktif & Berjalan Hari Ini)
      {id:11,k:"SPK-011",c:"PT Logistik Nusantara",u:"L300 B 9120 KXT",l:2,est:130,kel:"Armada harus keluar siang ini",pr:"Urgent",st:"Dikerjakan",t:1,p:null,loc:"Stall"},
      {id:12,k:"SPK-012",c:"Hendra Gunawan",u:"Innova B 1482 UJK",l:1,est:60,kel:"Servis 20.000 km",pr:"Tinggi",st:"Antre"},
      {id:13,k:"SPK-013",c:"Siti Rahmawati",u:"HR-V D 1029 ABC",l:3,est:100,kel:"Check engine nyala",pr:"Tinggi",st:"Tunggu Part",t:2,loc:"Parkir",part:"Menunggu part"},
      {id:14,k:"SPK-014",c:"CV Karya Mandiri",u:"Traga B 9844 ZXC",l:5,est:360,kel:"Tenaga drop saat muatan penuh",pr:"Normal",st:"Antre"},
      {id:15,k:"SPK-015",c:"Fajar Nugraha",u:"Brio B 2291 KLL",l:1,est:45,kel:"Ganti oli mesin",pr:"Normal",st:"Selesai",t:3,done:"2026-12-01",qc:"Kondisi oke",h:350000}
    ],
    kom:[
      {id:1,k:"SPK-003",d:"2026-10-20",t:"Pedal rem terasa agak dalam di hari ke-2, sudah disetel ulang."},
      {id:2,k:"SPK-008",d:"2026-11-17",t:"Ada sedikit sisa kompon debu cat pada list kaca, minta dipoles ulang."},
      {id:3,k:"SPK-015",d:"2026-12-01",t:"Stiker pengingat oli berikutnya belum tertempel di kaca."}
    ],
    seq:16
  };
}

let S; try{S = JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S || !Array.isArray(S.tek) || !Array.isArray(S.jobs) || !Array.isArray(S.kom)) S = dataAwal();
function simpan(){ try{localStorage.setItem(KEY, JSON.stringify(S))}catch(e){} }

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rp = n => "Rp " + Number(n).toLocaleString("id-ID");
const val = id => document.getElementById(id)?.value;
const L = id => LAYANAN.find(x => x.id == id), T = id => S.tek.find(x => x.id == id), J = id => S.jobs.find(x => x.id == id);
const AKTIF = ["Dikerjakan","Tunggu Part","QC"];
const aktif = t => S.jobs.filter(j => j.t == t && AKTIF.includes(j.st)).length;
const status = t => { const a = aktif(t.id); return a >= 3 ? ["Overload","badge-danger"] : a == 0 ? ["Idle","badge-success"] : ["Sibuk","badge-primary"]; };
const urut = {Urgent:0,Tinggi:1,Normal:2,Rendah:3};
const badgePr = p => `<span class="badge ${p=="Urgent"?"badge-danger":p=="Tinggi"?"badge-warning":p=="Normal"?"badge-primary":"badge-muted"}">${p}</span>`;

const MENU = [
  ["dash","Dashboard","<rect x='3' y='3' width='7' height='9'/><rect x='14' y='3' width='7' height='5'/><rect x='14' y='12' width='7' height='9'/><rect x='3' y='16' width='7' height='5'/>"],
  ["jadwal","Jadwal Customer","<rect x='3' y='4' width='18' height='18' rx='2'/><line x1='16' y1='2' x2='16' y2='6'/><line x1='8' y1='2' x2='8' y2='6'/><line x1='3' y1='10' x2='21' y2='10'/>"],
  ["papan","Papan Workplan","<path d='M9 11l3 3L22 4'/><path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'/>"],
  ["kap","Kapasitas","<circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/>"],
  ["hist","History","<path d='M3 12a9 9 0 1 0 3-6.7'/><polyline points='3 4 3 9 8 9'/><polyline points='12 7 12 12 15 14'/>"],
  ["lap","Laporan Bulanan","<path d='M3 3v18h18'/><path d='M7 15l4-4 3 3 5-6'/>"]
];

const JUDUL = {
  dash:["Dashboard","Ringkasan alur servis dan pengingat hari ini."],
  jadwal:["Jadwal Customer","Estimasi waktu diisi manual sesuai kondisi mobil; patokan layanan hanya acuan."],
  papan:["Papan Workplan","Teknisi idle langsung ambil job berikutnya. Job berat oleh pemula wajib didampingi mekanik ahli."],
  kap:["Kapasitas Teknisi","Overload = 3 SPK atau lebih menumpuk di nama teknisi; idle = kosong."],
  hist:["History","Job yang sudah lolos Quality Check dan diserahterimakan."],
  lap:["Laporan Bulanan","Omset jasa per mekanik dan rekap komplain customer."]
};

const KPI_SVG = {
  "kpi-blue":"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/></svg>",
  "kpi-green":"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'/></svg>",
  "kpi-amber":"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'/></svg>",
  "kpi-red":"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M9 11l3 3L22 4'/><path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'/></svg>"
};

let page = "dash", bulan = hariIni().slice(0,7);
let cariJadwal = "", filterStJadwal = "", filterPrJadwal = "";
let cariPapan = "", filterPr = "";
let cariHist = "", histDari = "", histSampai = "";

function tambahSPK(){
  const l=+val("fl"), c=val("fc")?.trim(), u=val("fu")?.trim();
  if(!c||!u) return toast("Isi nama customer dan nomor unit!");
  S.jobs.push({
    id:S.seq,
    k:"SPK-"+String(S.seq).padStart(3,"0"),
    c, u, l,
    est:+val("fe") || L(l).hint,
    kel:val("fk") || "-",
    pr:val("fp"),
    st:"Antre"
  });
  S.seq++;
  simpan();
  toast("SPK baru berhasil diterbitkan!");
  draw();
}

function toast(t){
  const e=$("#toast");
  e.textContent=t;
  e.style.display="block";
  clearTimeout(toast.x);
  toast.x=setTimeout(()=>e.style.display="none",3500);
}

function go(p){ page=p; document.getElementById('sidebar-nav').classList.remove('open'); draw(); }

function tekOpt(sel){
  return S.tek.map(t=>`<option value="${t.id}" ${t.id==sel?"selected":""}>${esc(t.n)} (${t.lv}) · ${status(t)[0]}</option>`).join("");
}

function kartu(j){
  const l=L(j.l), t=T(j.t), p=T(j.p);
  let h=`<div class="job pr-${j.pr}">
    <div class="job-header">
      <b class="font-mono">${j.k}</b>
      <div class="job-badges">${badgePr(j.pr)}${l.berat?' <span class="badge badge-warning">Berat</span>':""}</div>
    </div>
    <div style="font-weight:600">${esc(j.c)}</div>
    <div class="text-xs text-muted">${esc(j.u)}</div>
    <div class="text-sm">${esc(l.n)}</div>
    <div class="text-xs text-muted">
      Keluhan: ${esc(j.kel)}<br>
      Estimasi: ${j.est} mnt (manual)
      ${t?`<br>Mekanik: <b>${esc(t.n)}</b>${p?" + pendamping <b>"+esc(p.n)+"</b>":""}`:""}
    </div>`;

  if(j.st=="Antre"){
    const idle=S.tek.find(x=>status(x)[0]=="Idle");
    h+=`<select class="form-control" id="t${j.id}">${tekOpt(idle?.id)}</select>`;
    if(l.berat){
      h+=`<select class="form-control" id="p${j.id}"><option value="">Pendamping ahli (wajib jika pemula)</option>${S.tek.filter(x=>x.lv=="Ahli").map(x=>`<option value="${x.id}">${esc(x.n)}</option>`).join("")}</select>`;
    }
    h+=`<div class="job-actions">
      <button class="btn btn-primary btn-sm" onclick="ambil(${j.id})">Ambil job</button>
      <button class="btn btn-danger-outline btn-sm" onclick="hapusSPK(${j.id})">Batalkan</button>
    </div>`;
  }

  if(j.st=="Dikerjakan"){
    h+=`<div class="inline-form">
      <input type="number" class="form-control" id="e${j.id}" value="${j.est}" style="width:76px">
      <span class="text-xs text-muted">mnt</span>
      <button class="btn btn-outline btn-sm" onclick="ubahEst(${j.id})">Ubah</button>
    </div>
    <div class="job-actions">
      <button class="btn btn-warning btn-sm" onclick="tungguPart(${j.id})">Tunggu Part</button>
      <button class="btn btn-success btn-sm" onclick="setSt(${j.id},'QC')">Selesai → QC</button>
    </div>`;
  }

  if(j.st=="Tunggu Part"){
    h+=`<div class="job-actions">
      <button class="btn btn-primary btn-sm" onclick="lanjut(${j.id})">Part tiba, lanjut kerja</button>
    </div>`;
  }

  if(j.st=="QC"){
    h+=`<label class="text-sm" style="display:flex;align-items:center;gap:6px;cursor:pointer">
      <input type="checkbox" id="q${j.id}"> Keluhan awal sudah teratasi
    </label>
    <input class="form-control" id="n${j.id}" placeholder="Catatan QC (opsional)">
    <div class="job-actions">
      <button class="btn btn-success btn-sm" onclick="lulusQC(${j.id})">Lulus QC & serahkan</button>
      <button class="btn btn-outline btn-sm" onclick="setSt(${j.id},'Dikerjakan')">Kembalikan</button>
    </div>`;
  }

  h+=`<div class="job-actions"><button class="btn btn-outline btn-sm" onclick="updateWA(${j.id})">Salin Pesan WA</button></div></div>`;
  return h;
}

function ambil(id){
  const j=J(id), t=T(val("t"+id)), pe=val("p"+id);
  if(L(j.l).berat && t.lv=="Pemula" && !pe) return toast("Job berat dipegang mekanik pemula: pilih 1 mekanik ahli sebagai pendamping.");
  if(pe && +pe === t.id) return toast("Pendamping tidak boleh sama dengan mekanik utama.");
  Object.assign(j,{st:"Dikerjakan",t:t.id,p:pe?+pe:null,loc:"Stall"});
  simpan(); toast(j.k+" dikerjakan oleh "+t.n); draw();
}

function hapusSPK(id){
  const j=J(id);
  if(!confirm(`Batalkan & hapus ${j.k} (${j.c})?`)) return;
  S.jobs = S.jobs.filter(x=>x.id!==id);
  simpan(); toast(j.k+" dibatalkan"); draw();
}

function ubahEst(id){
  const v = +val("e"+id);
  if(v <= 0) return toast("Estimasi harus lebih dari 0 menit.");
  J(id).est = v;
  simpan(); toast("Estimasi diperbarui sesuai kondisi mobil"); draw();
}

function tungguPart(id){
  Object.assign(J(id),{st:"Tunggu Part",part:"Menunggu part",loc:"Parkir"});
  simpan(); toast("Status diubah ke Tunggu Part"); draw();
}

function lanjut(id){Object.assign(J(id),{st:"Dikerjakan",loc:"Stall",part:null});simpan();draw()}
function setSt(id,s){J(id).st=s;simpan();draw()}

function lulusQC(id){
  if(!$("#q"+id).checked) return toast("QC belum lulus: pastikan keluhan awal sudah teratasi.");
  const j=J(id);
  Object.assign(j,{st:"Selesai",qc:val("n"+id)||"Keluhan awal teratasi",done:hariIni(),h:L(j.l).h});
  simpan(); toast(j.k+" lolos QC dan masuk History"); draw();
}

function updateWA(id){
  const j=J(id), m=`Update ${j.k} (${j.u}): status ${j.st}. Estimasi pengerjaan ±${j.est} menit.`;
  if(navigator.clipboard?.writeText){
    navigator.clipboard.writeText(m).then(()=>toast("Disalin: "+m)).catch(()=>toast("Salin manual: "+m));
  } else { toast("Salin manual: "+m); }
}

function catatKomplain(){
  const k=val("kj"), t=val("kt").trim();
  if(!k) return toast("Belum ada job selesai untuk dicatat komplainnya.");
  if(!t) return toast("Isi keterangan komplain terlebih dahulu.");
  S.kom.push({id:Date.now(),k,d:hariIni(),t});
  simpan(); toast("Komplain dicatat"); draw();
}

function resetDemo(){
  if(!confirm("Reset semua data kembali ke data demo awal?")) return;
  localStorage.removeItem(KEY); S = dataAwal(); simpan(); toast("Data demo direset"); draw();
}

function renderDash(){
  const open = S.jobs.filter(j=>j.st!="Selesai");
  const done = S.jobs.filter(j=>j.st=="Selesai");
  const tp=open.filter(j=>j.st=="Tunggu Part"), ov=S.tek.filter(t=>status(t)[0]=="Overload"), idle=S.tek.filter(t=>status(t)[0]=="Idle"), qc=open.filter(j=>j.st=="QC");
  const k=[
    ["Antre",open.filter(j=>j.st=="Antre").length,"kpi-blue"],
    ["Dikerjakan",open.filter(j=>j.st=="Dikerjakan").length,"kpi-green"],
    ["Tunggu Part",tp.length,"kpi-amber"],
    ["Selesai Hari Ini",done.filter(j=>j.done==hariIni()).length,"kpi-red"]
  ];
  const r=[
    ...tp.map(j=>`${j.k} (${j.u}) menunggu part`),
    ...ov.map(t=>`${t.n} overload (${aktif(t.id)} SPK)`),
    ...(idle.length&&open.some(j=>j.st=="Antre")?[`Teknisi idle: ${idle.map(t=>t.n).join(", ")} (siap ambil antrean berikutnya)`]:[]),
    ...qc.map(j=>`${j.k} menunggu Quality Check`)
  ];

  const tekCards = S.tek.map(t=>{
    const[s,c]=status(t), a=aktif(t.id);
    const jobs = S.jobs.filter(j=>j.t==t.id&&j.st!="Selesai");
    return `<div class="card"><div class="card-body">
      <div class="flex justify-between items-center">
        <div><b style="font-size:13px">${esc(t.n)}</b><div class="text-xs text-muted">${esc(t.sp)} · ${t.lv}</div></div>
        <span class="badge ${c}">${s}</span>
      </div>
      <div class="progress-track mt-3"><div class="progress-fill ${a>=3?"fill-red":a?"fill-blue":"fill-green"}" style="width:${Math.min(100,a*34)}%"></div></div>
      <div class="text-xs text-muted mt-1">${jobs.map(j=>`<span class="badge badge-muted" style="margin-right:4px">${j.k} · ${j.st}</span>`).join("")||"Siap menerima job"}</div>
    </div></div>`;
  }).join("");

  const aktifRows = open.sort((a,b)=>urut[a.pr]-urut[b.pr]).map(j=>`
    <tr>
      <td class="font-mono">${j.k}</td>
      <td>${esc(j.c)}<div class="text-xs text-muted">${esc(j.u)}</div></td>
      <td>${L(j.l).n}</td>
      <td>${badgePr(j.pr)}</td>
      <td><span class="badge badge-muted">${j.st}</span></td>
      <td>${T(j.t)?esc(T(j.t).n):"-"}</td>
    </tr>`).join("")||'<tr><td colspan="6" class="text-muted">Tidak ada SPK aktif.</td></tr>';

  return `
  <div class="grid grid-4 mb-4">${k.map(x=>`<div class="kpi-card" onclick="go('papan')" title="Buka Papan Workplan"><div><div class="kpi-label">${x[0]}</div><div class="kpi-value">${x[1]}</div></div><div class="kpi-icon ${x[2]}">${KPI_SVG[x[2]]}</div></div>`).join("")}</div>

  <div class="grid grid-2 mb-4">
    <div class="card"><div class="card-header"><h3 class="card-title">Asisten Reminder</h3><button class="btn btn-outline btn-sm" onclick="go('papan')">Buka Papan</button></div><div class="card-body">${r.map(x=>`<div class="reminder-item"><span>${esc(x)}</span></div>`).join("")||'<span class="text-muted">Semua aman, tidak ada pengingat.</span>'}</div></div>
    <div>
      <div class="card-title mb-3" style="font-size:13px;font-weight:700">Status Mekanik</div>
      <div style="display:flex;flex-direction:column;gap:10px">${tekCards}</div>
    </div>
  </div>

  <div class="card"><div class="card-header"><h3 class="card-title">SPK Aktif Hari Ini</h3><button class="btn btn-primary btn-sm" onclick="go('jadwal')">+ Buat SPK</button></div>
  <div class="table-responsive"><table><thead><tr><th>SPK</th><th>Customer</th><th>Layanan</th><th>Prioritas</th><th>Status</th><th>Mekanik</th></tr></thead><tbody>${aktifRows}</tbody></table></div></div>`;
}

function renderJadwalRows(){
  const q = cariJadwal.toLowerCase();
  const open = S.jobs.filter(j=>j.st!="Selesai")
    .filter(j => (!filterStJadwal || j.st==filterStJadwal) && (!filterPrJadwal || j.pr==filterPrJadwal) && (!q || `${j.k} ${j.c} ${j.u}`.toLowerCase().includes(q)))
    .sort((a,b)=>urut[a.pr]-urut[b.pr]);
  return open.map(j=>`<tr><td class="font-mono">${j.k}</td><td>${esc(j.c)}<div class="text-xs text-muted">${esc(j.u)}</div></td><td>${L(j.l).n}</td><td>${j.est} mnt</td><td>${badgePr(j.pr)}</td><td><span class="badge badge-muted">${j.st}</span></td></tr>`).join("")||'<tr><td colspan="6" class="text-muted">Tidak ada SPK sesuai filter.</td></tr>';
}

function renderJadwal(){
  return `<div class="card mb-4"><div class="card-header"><h3 class="card-title">Buat SPK Baru</h3></div><div class="card-body"><div class="form-grid">
  <div class="form-group"><label class="form-label">Customer</label><input class="form-control" id="fc" placeholder="Nama / Perusahaan"></div>
  <div class="form-group"><label class="form-label">Unit / No. polisi</label><input class="form-control" id="fu" placeholder="cth: Avanza B 1234 XYZ"></div>
  <div class="form-group"><label class="form-label">Layanan</label><select class="form-control" id="fl" onchange="$('#fe').placeholder='Acuan: '+L(this.value).hint+' mnt'">${LAYANAN.map(l=>`<option value="${l.id}">${l.n}</option>`).join("")}</select></div>
  <div class="form-group"><label class="form-label">Estimasi (menit, manual)</label><input class="form-control" id="fe" type="number" placeholder="Acuan: 45 mnt"></div>
  <div class="form-group"><label class="form-label">Prioritas</label><select class="form-control" id="fp"><option>Normal</option><option>Urgent</option><option>Tinggi</option><option>Rendah</option></select></div>
  <div class="form-group"><label class="form-label">Keluhan awal</label><input class="form-control" id="fk" placeholder="Keluhan customer"></div></div>
  <div class="mt-3"><button class="btn btn-primary" onclick="tambahSPK()">Buat SPK</button></div></div></div>
  <div class="filter-bar">
    <input class="form-control" style="flex:1;min-width:180px" placeholder="Cari SPK, customer, unit..." value="${esc(cariJadwal)}" oninput="cariJadwal=this.value;$('#jadwal-body').innerHTML=renderJadwalRows()">
    <select class="form-control" onchange="filterStJadwal=this.value;$('#jadwal-body').innerHTML=renderJadwalRows()"><option value="">Semua Status</option>${["Antre","Dikerjakan","Tunggu Part","QC"].map(s=>`<option ${filterStJadwal==s?"selected":""}>${s}</option>`).join("")}</select>
    <select class="form-control" onchange="filterPrJadwal=this.value;$('#jadwal-body').innerHTML=renderJadwalRows()"><option value="">Semua Prioritas</option>${["Urgent","Tinggi","Normal","Rendah"].map(p=>`<option ${filterPrJadwal==p?"selected":""}>${p}</option>`).join("")}</select>
  </div>
  <div class="card"><div class="table-responsive"><table><thead><tr><th>SPK</th><th>Customer</th><th>Layanan</th><th>Estimasi</th><th>Prioritas</th><th>Status</th></tr></thead><tbody id="jadwal-body">${renderJadwalRows()}</tbody></table></div></div>`;
}

function renderKap(){
  const open = S.jobs.filter(j=>j.st!="Selesai");
  return `<div class="grid grid-2 mb-4">${S.tek.map(t=>{
    const[s,c]=status(t), a=aktif(t.id);
    return `<div class="card"><div class="card-body"><div class="flex justify-between items-center"><b>${esc(t.n)}</b><span class="badge ${c}">${s}</span></div><div class="text-xs text-muted">${esc(t.sp)} · ${t.lv}</div><div class="progress-track mt-3"><div class="progress-fill ${a>=3?"fill-red":a?"fill-blue":"fill-green"}" style="width:${Math.min(100,a*34)}%"></div></div><div class="text-sm mt-1">${a} SPK aktif</div><div class="text-xs text-muted">${S.jobs.filter(j=>j.t==t.id&&j.st!="Selesai").map(j=>j.k+" · "+j.st).join("<br>")||"Siap menerima job"}</div></div></div>`;
  }).join("")}</div>
  <div class="card"><div class="card-header"><h3 class="card-title">Posisi mobil</h3></div><div class="card-body text-sm">${open.filter(j=>j.t&&j.st!="Antre").map(j=>`<div class="reminder-item"><span class="font-mono">${j.k} · ${esc(j.u)}</span><span class="badge ${(j.loc||"Stall")=="Stall"?"badge-primary":"badge-danger"}">${j.loc||"Stall"}</span></div>`).join("")||'<span class="text-muted">Tidak ada mobil di bengkel.</span>'}</div></div>`;
}

function renderKanban(){
  const open = S.jobs.filter(j=>j.st!="Selesai");
  const q = cariPapan.toLowerCase();
  const filtered = open.filter(j => (!filterPr || j.pr == filterPr) && (!q || `${j.k} ${j.c} ${j.u} ${j.kel}`.toLowerCase().includes(q)));
  const cols = [["Antre","var(--primary)"],["Dikerjakan","var(--success)"],["Tunggu Part","var(--warning)"],["QC","var(--danger)"]];
  return cols.map(([s,col])=>{
    const x=filtered.filter(j=>j.st==s).sort((a,b)=>urut[a.pr]-urut[b.pr]);
    return `<div class="kanban-col"><div class="kanban-col-head"><h3><span class="col-dot" style="background:${col}"></span>${s} (${x.length})</h3></div>${x.map(kartu).join("")||'<div class="text-sm text-muted" style="padding:8px 2px">Kosong</div>'}</div>`;
  }).join("");
}

function renderPapan(){
  const open = S.jobs.filter(j=>j.st!="Selesai");
  const k=[
    ["Antre",open.filter(j=>j.st=="Antre").length,"kpi-blue"],
    ["Dikerjakan",open.filter(j=>j.st=="Dikerjakan").length,"kpi-green"],
    ["Tunggu part",open.filter(j=>j.st=="Tunggu Part").length,"kpi-amber"],
    ["Menunggu QC",open.filter(j=>j.st=="QC").length,"kpi-red"]
  ];
  const tekBar = S.tek.map(t=>{const[s,c]=status(t);return`<span class="badge ${c}" style="padding:4px 10px">${esc(t.n)}: ${s} (${aktif(t.id)})</span>`;}).join(" ");
  return `<div class="grid grid-4 mb-4">${k.map(x=>`<div class="kpi-card"><div><div class="kpi-label">${x[0]}</div><div class="kpi-value">${x[1]}</div></div><div class="kpi-icon ${x[2]}">${KPI_SVG[x[2]]}</div></div>`).join("")}</div>
  <div class="card mb-4"><div class="card-body" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${tekBar}</div></div>
  <div class="filter-bar">
    <input class="form-control" style="flex:1;min-width:180px" placeholder="Cari SPK, customer, atau nopol..." value="${esc(cariPapan)}" oninput="cariPapan=this.value;$('#kanban-wrap').innerHTML=renderKanban()">
    <select class="form-control" style="min-width:150px" onchange="filterPr=this.value;$('#kanban-wrap').innerHTML=renderKanban()">
      <option value="">Semua Prioritas</option>
      ${["Urgent","Tinggi","Normal","Rendah"].map(p=>`<option ${filterPr==p?"selected":""}>${p}</option>`).join("")}
    </select>
  </div>
  <div class="kanban" id="kanban-wrap">${renderKanban()}</div>`;
}

function renderHistRows(){
  const q = cariHist.toLowerCase();
  const list = S.jobs.filter(j=>j.st=="Selesai")
    .filter(j=>(!q || `${j.k} ${j.c} ${j.u} ${j.qc}`.toLowerCase().includes(q)) && (!histDari || j.done >= histDari) && (!histSampai || j.done <= histSampai))
    .sort((a,b)=>a.done<b.done?1:-1);
  return list.map(j=>`<tr><td class="font-mono">${j.k}</td><td>${j.done}</td><td>${esc(j.c)}<div class="text-xs text-muted">${esc(j.u)}</div></td><td>${esc(T(j.t)?.n)}${j.p?`<div class="text-xs text-muted">didampingi ${esc(T(j.p).n)}</div>`:""}</td><td class="text-sm">${esc(j.qc)}</td><td>${rp(j.h)}</td></tr>`).join("")||'<tr><td colspan="6" class="text-muted">Tidak ada data.</td></tr>';
}

function updateHistView(){
  $('#hist-body').innerHTML = renderHistRows();
  const btn = $('#reset-hist-btn');
  if(btn) btn.style.display = (cariHist || histDari || histSampai) ? 'inline-flex' : 'none';
}

function resetFilterHistory(){
  cariHist = "";
  histDari = "";
  histSampai = "";
  draw();
  toast("Filter history berhasil direset.");
}

function renderHistory(){
  const adaFilter = cariHist || histDari || histSampai;
  return `<div class="filter-bar">
    <input class="form-control" style="flex:1;min-width:180px" placeholder="Cari history SPK, customer, nopol..." value="${esc(cariHist)}" oninput="cariHist=this.value;updateHistView()">
    <div style="display:flex;align-items:center;gap:6px">
      <span class="text-xs text-muted">Dari:</span>
      <input type="date" class="form-control" onclick="this.showPicker?.()" value="${histDari}" onchange="histDari=this.value;updateHistView()">
    </div>
    <div style="display:flex;align-items:center;gap:6px">
      <span class="text-xs text-muted">Sampai:</span>
      <input type="date" class="form-control" onclick="this.showPicker?.()" value="${histSampai}" onchange="histSampai=this.value;updateHistView()">
    </div>
    <button id="reset-hist-btn" class="btn btn-outline btn-sm" style="display:${adaFilter?'inline-flex':'none'}" onclick="resetFilterHistory()" title="Reset semua filter">Reset Filter</button>
  </div>
  <div class="card"><div class="table-responsive"><table><thead><tr><th>SPK</th><th>Selesai</th><th>Customer</th><th>Mekanik</th><th>Hasil QC</th><th>Jasa</th></tr></thead><tbody id="hist-body">${renderHistRows()}</tbody></table></div></div>`;
}

function prevBulan(){
  const parts = bulan.split("-");
  let y = parseInt(parts[0], 10), m = parseInt(parts[1], 10) - 1;
  if(m < 1){ m = 12; y--; }
  const val = `${y}-${String(m).padStart(2, "0")}`;
  if(val < "2026-10"){
    return toast("Batas awal data: Oktober 2026.");
  }
  bulan = val;
  draw();
}

function nextBulan(){
  const parts = bulan.split("-");
  let y = parseInt(parts[0], 10), m = parseInt(parts[1], 10) + 1;
  if(m > 12){ m = 1; y++; }
  const val = `${y}-${String(m).padStart(2, "0")}`;
  if(val > "2026-12"){
    return toast("Batas akhir data: Desember 2026 (Januari belum buka).");
  }
  bulan = val;
  draw();
}

function gantiBulan(val){
  bulan = val;
  draw();
}

function renderLaporan(){
  const d=S.jobs.filter(j=>j.st=="Selesai"&&j.done.startsWith(bulan)), k=S.kom.filter(x=>x.d.startsWith(bulan)), tot=d.reduce((a,j)=>a+j.h,0);
  const bulanNama = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const [thn, bln] = bulan.split("-");
  const labelBulan = `${bulanNama[parseInt(bln, 10)-1] || bln} ${thn}`;
  return `
  <div class="card mb-4">
    <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:12px 16px">
      <div style="display:flex;align-items:center;gap:8px">
        <button class="btn btn-outline btn-sm" onclick="prevBulan()" style="font-weight:bold;font-size:14px;padding:4px 10px" title="Bulan Sebelumnya">‹</button>
        <div style="font-size:15px;font-weight:700;color:var(--text);min-width:140px;text-align:center">${labelBulan}</div>
        <button class="btn btn-outline btn-sm" onclick="nextBulan()" style="font-weight:bold;font-size:14px;padding:4px 10px" title="Bulan Berikutnya">›</button>
      </div>
      <div>
        <select class="form-control" style="height:32px;font-size:12px;padding:4px 10px" onchange="gantiBulan(this.value)">
          <option value="2026-10" ${bulan=="2026-10"?"selected":""}>Oktober 2026</option>
          <option value="2026-11" ${bulan=="2026-11"?"selected":""}>November 2026</option>
          <option value="2026-12" ${bulan=="2026-12"?"selected":""}>Desember 2026</option>
        </select>
      </div>
    </div>
  </div>

  <div class="grid grid-2 mb-4"><div class="kpi-card"><div><div class="kpi-label">Total omset jasa (${labelBulan})</div><div class="kpi-value">${rp(tot)}</div></div><div class="kpi-icon kpi-green">${KPI_SVG["kpi-green"]}</div></div><div class="kpi-card"><div><div class="kpi-label">Komplain customer</div><div class="kpi-value">${k.length}</div></div><div class="kpi-icon ${k.length?"kpi-red":"kpi-blue"}">${KPI_SVG[k.length?"kpi-red":"kpi-blue"]}</div></div></div>
  <div class="card mb-4"><div class="card-header"><h3 class="card-title">Omset jasa per mekanik: ${labelBulan}</h3></div><div class="table-responsive"><table><thead><tr><th>Mekanik</th><th>Job selesai</th><th>Omset jasa</th></tr></thead><tbody>${S.tek.map(t=>{const x=d.filter(j=>j.t==t.id);return`<tr><td>${esc(t.n)}</td><td>${x.length}</td><td>${rp(x.reduce((a,j)=>a+j.h,0))}</td></tr>`}).join("")}</tbody></table></div></div>
  <div class="card"><div class="card-header"><h3 class="card-title">Komplain ${labelBulan}</h3></div><div class="card-body">${k.map(x=>`<div class="reminder-item"><span><b class="font-mono">${x.k}</b> · ${x.d}<br>${esc(x.t)}</span></div>`).join("")||'<span class="text-muted">Tidak ada komplain pada bulan ini.</span>'}
  <div class="inline-form mt-3"><select class="form-control" id="kj">${S.jobs.filter(j=>j.st=="Selesai"&&j.done.startsWith(bulan)).map(j=>`<option>${j.k}</option>`).join("")||'<option disabled>Tidak ada SPK selesai</option>'}</select><input class="form-control" id="kt" placeholder="Isi komplain customer" style="min-width:240px"><button class="btn btn-primary btn-sm" onclick="catatKomplain()">Catat komplain</button></div></div></div>`;
}

function draw(){
  $("#sidebar-nav").innerHTML = MENU.map(m=>`<button class="nav-link ${page==m[0]?"active":""}" onclick="go('${m[0]}')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${m[2]}</svg>${m[1]}</button>`).join("");
  $("#judul").textContent = JUDUL[page][0];
  $("#sub").textContent = JUDUL[page][1];
  const views = {dash:renderDash,jadwal:renderJadwal,papan:renderPapan,kap:renderKap,hist:renderHistory,lap:renderLaporan};
  $("#isi").innerHTML = (views[page] || renderDash)();
}
draw();
