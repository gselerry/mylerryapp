let keranjang = [];

function tambahProduk(nama, harga) {
    keranjang.push({ nama, harga });
    document.getElementById("jumlah").innerText = keranjang.length;
    alert(nama + " berhasil ditambahkan ke keranjang!");
}

function bukaKeranjang() {
    const modal = document.getElementById("modalKeranjang");
    const daftar = document.getElementById("daftarKeranjang");
    const totalEl = document.getElementById("totalHarga");
    
    daftar.innerHTML = "";
    let total = 0;

    if (keranjang.length === 0) {
        daftar.innerHTML = "<li>Keranjang masih kosong nih!</li>";
    } else {
        keranjang.forEach((item, index) => {
            total += item.harga;
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${item.nama} - Rp ${item.harga.toLocaleString("id-ID")}</span>
                <button onclick="hapusItem(${index})" style="background:none;border:none;color:red;cursor:pointer;">❌</button>
            `;
            daftar.appendChild(li);
        });
    }

    totalEl.innerText = "Rp " + total.toLocaleString("id-ID");
    modal.style.display = "block";
}

function hapusItem(index) {
    keranjang.splice(index, 1);
    document.getElementById("jumlah").innerText = keranjang.length;
    bukaKeranjang();
}

function tutupKeranjang() {
    document.getElementById("modalKeranjang").style.display = "none";
}

function tampilkanInfoBayar() {
    const metode = document.getElementById("metodeBayar").value;
    const infoBox = document.getElementById("infoRekening");

    const detailMetode = {
        "DANA": "Transfer ke DANA: 0812-3456-7890 (a.n. Mylerry Store)",
        "GoPay": "Transfer ke GoPay: 0812-3456-7890 (a.n. Mylerry Store)",
        "ShopeePay": "Transfer ke ShopeePay: 0812-3456-7890 (a.n. Mylerry Store)",
        "Transfer BCA": "Transfer ke BCA: 1234567890 (a.n. Mylerry Store)",
        "COD": "Pembayaran dilakukan tunai saat barang sampai di alamatmu."
    };

    if (metode && detailMetode[metode]) {
        infoBox.style.display = "block";
        infoBox.innerText = detailMetode[metode];
    } else {
        infoBox.style.display = "none";
    }
}

function prosesCheckout() {
    if (keranjang.length === 0) {
        alert("Keranjangmu masih kosong!");
        return;
    }

    const nama = document.getElementById("namaPembeli").value.trim();
    const metode = document.getElementById("metodeBayar").value;

    if (!nama || !metode) {
        alert("Isi nama dan pilih metode pembayaran dulu ya!");
        return;
    }

    let daftarPesanan = "";
    let total = 0;
    keranjang.forEach((item, i) => {
        daftarPesanan += `${i + 1}. ${item.nama} (Rp ${item.harga.toLocaleString("id-ID")})%0A`;
        total += item.harga;
    });

    // Ganti nomor WA di bawah dengan nomor kamu (awali dengan 62)
    const nomorWA = "6281234567890";
    const pesan = `Halo Mylerry Store! Saya mau order:%0A%0A*Nama:* ${nama}%0A*Pesanan:*%0A${daftarPesanan}%0A*Total:* Rp ${total.toLocaleString("id-ID")}%0A*Metode Bayar:* ${metode}`;

    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, "_blank");
}