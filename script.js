
let keranjang = [];

function tambahProduk(nama, harga) {
    keranjang.push({
        nama: nama,
        harga: harga
    });

    document.getElementById("jumlah").innerText =
        keranjang.length;

    alert(nama + " berhasil ditambahkan!");
}

function lihatKeranjang() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let total = 0;
    let daftar = "KERANJANG BELANJA\n\n";

    keranjang.forEach(function(produk) {
        daftar += produk.nama + " - Rp" +
        produk.harga.toLocaleString("id-ID") + "\n";

        total += produk.harga;
    });

    daftar += "\nTOTAL: Rp" +
    total.toLocaleString("id-ID");

    alert(daftar);
}
