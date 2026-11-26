
// Class induk Media
class Media {
    constructor(nama) {
        this.nama = nama;
    }

    info() {
        console.log("Media: " + this.nama);
    }
}

// Kontrak MediaAudio
class MediaAudio extends Media {
    putar(menit) {
        throw new Error("Method putar() harus diimplementasikan.");
    }
}

// Kontrak MediaBaca
class MediaBaca extends Media {
    baca(halaman) {
        throw new Error("Method baca() harus diimplementasikan.");
    }
}

// Class Podcast
class Podcast extends MediaAudio {
    putar(menit) {
        console.log(`${this.nama} diputar selama ${menit} menit.`);
    }
}

// Class Ebook
class Ebook extends MediaBaca {
    baca(halaman) {
        console.log(`${this.nama} dibaca sampai halaman ${halaman}.`);
    }
}

// Class LaguMP3
class LaguMP3 extends MediaAudio {
    putar(menit) {
        console.log(`${this.nama} diputar selama ${menit} menit.`);
    }
}

// Fungsi untuk memutar semua media audio
function putarSemua(daftar) {
    daftar.forEach((media) => media.putar(10));
}

// Fungsi untuk membaca semua media baca
function bacaSemua(daftar) {
    daftar.forEach((media) => media.baca(25));
}

// Membuat objek
const podcast = new Podcast("Podcast_2250");
const ebook = new Ebook("Ebook_2250");
const lagu = new LaguMP3("Lagu_2250");

// Memanggil method info()
podcast.info();
ebook.info();
lagu.info();

// Menjalankan fungsi
putarSemua([podcast, lagu]);
bacaSemua([ebook]);
