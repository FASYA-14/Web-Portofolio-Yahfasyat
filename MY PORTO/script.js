function tampilkanPesanEksternal() {
    alert(
        "Pesan ini berasal dari file JavaScript eksternal (script.js)."
    );
}

function tampilkanStatusEvent(pesan) {
    document.getElementById("event-status").textContent = pesan;
}

function tampilkanEventKlik() {
    tampilkanStatusEvent("Event onclick berjalan: tombol diklik.");
}

function tampilkanEventKlikGanda() {
    tampilkanStatusEvent("Event ondblclick berjalan: tombol diklik dua kali.");
}

function tampilkanEventMouseMasuk() {
    tampilkanStatusEvent("Event onmouseover berjalan: pointer masuk ke tombol.");
}

function tampilkanEventMouseKeluar() {
    tampilkanStatusEvent("Event onmouseout berjalan: pointer keluar dari tombol.");
}