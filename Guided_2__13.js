
// Objek kemampuan penyerang
const penyerang = {
    serang() {
        console.log(`${this.nama} menyerang musuh.`);
    }
};

// Objek kemampuan penyembuh
const penyembuh = {
    sembuhkan() {
        console.log(`${this.nama} menyembuhkan rekan.`);
    }
};

// Objek kemampuan pelindung
const pelindung = {
    bertahan() {
        console.log(`${this.nama} mengangkat perisai.`);
    }
};

// Fungsi untuk menerapkan kemampuan
function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

// Class Ksatria
class Ksatria {
    constructor(nama) {
        this.nama = nama;
    }
}

// Class Penyihir
class Penyihir {
    constructor(nama) {
        this.nama = nama;
    }
}

// Menerapkan kemampuan ke masing-masing class
applyCapabilities(Ksatria, penyerang, pelindung);
applyCapabilities(Penyihir, penyembuh);

// Membuat objek
const ksatria = new Ksatria("Ksatria_2250");
const penyihir = new Penyihir("Penyihir_2250");

// Memanggil kemampuan Ksatria
ksatria.serang();
ksatria.bertahan();

// Memanggil kemampuan Penyihir
penyihir.sembuhkan();

// Membuktikan ISP menggunakan typeof
console.log(
    "Penyihir bisa menyerang?",
    typeof penyihir.serang === "function"
);

console.log(
    "Ksatria bisa menyembuhkan?",
    typeof ksatria.sembuhkan === "function"
);
