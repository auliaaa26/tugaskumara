/**
 * Game Edukasi Drag and Drop Hewan
 * Menangani logika pemindahan hewan ke habitat yang benar
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleksi elemen
    const draggables = document.querySelectorAll('.draggable-animal');
    const targets = document.querySelectorAll('.animal-slot');
    const nextBtn = document.getElementById('nextBtn');

    // Variabel untuk melacak progres
    let animalsCorrect = 0;
    const totalAnimals = targets.length;

    // 2. Inisialisasi Event untuk setiap hewan yang bisa digeser
    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', (e) => {
            const animalName = draggable.classList[1].split('-')[1];
            e.dataTransfer.setData('text/plain', animalName);
            draggable.classList.add('dragging');
        });

        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
        });
    });

    // 3. Inisialisasi Event untuk setiap area target (placeholder)
    targets.forEach(target => {
        target.addEventListener('dragover', (e) => {
            e.preventDefault(); 
            target.classList.add('drag-over');
        });

        target.addEventListener('dragleave', () => {
            target.classList.remove('drag-over');
        });

        target.addEventListener('drop', (e) => {
            e.preventDefault();
            target.classList.remove('drag-over');

            const animalName = e.dataTransfer.getData('text/plain');
            const targetName = target.id.split('-')[1];

            // LOGIKA VERIFIKASI
            if (animalName === targetName) {
                // Jika BENAR:
                const targetImg = target.querySelector('img');
                const sourceImg = document.querySelector(`.draggable-${animalName} img`);

                targetImg.src = sourceImg.src;
                targetImg.classList.add('dropped');
                target.classList.add('filled');

                const sourceElement = document.querySelector(`.draggable-${animalName}`);
                sourceElement.style.visibility = 'hidden';
                sourceElement.style.pointerEvents = 'none'; 

                // --- TAMBAHAN LOGIKA UNTUK TOMBOL LANJUT ---
                animalsCorrect++; 
                console.log(`Berhasil! ${animalsCorrect}/${totalAnimals} hewan terpasang.`);

                if (animalsCorrect === totalAnimals) {
                    aktifkanTombolLanjut();
                }
                // -------------------------------------------

            } else {
                alert(`Ups! Sepertinya ${animalName} tidak tinggal di sini. Ayo coba lagi!`);
            }
        });
    });

    // Fungsi untuk mengaktifkan tombol
    function aktifkanTombolLanjut() {
        if (nextBtn) {
            nextBtn.classList.remove('disabled');
            nextBtn.style.pointerEvents = "auto";
            nextBtn.style.opacity = "1";
            nextBtn.style.filter = "none";
            console.log("Semua hewan selesai! Tombol lanjut aktif.");
            
            // Set href dengan parameter skor
            const score = calculateAnimalScore();
            nextBtn.href = `score.html?score=${score}`;
        }
    }

    // Fungsi untuk menghitung skor hewan
    function calculateAnimalScore() {
        if (animalsCorrect === totalAnimals) {
            return 3; // Semua benar
        } else if (animalsCorrect >= 3) {
            return 2; // 3 benar
        } else if (animalsCorrect >= 2) {
            return 1; // 2 benar
        }
        return 0; // Kurang dari 2 benar
    }

    // Ekspos fungsi ke global scope
    window.calculateAnimalScore = calculateAnimalScore;

    // Logika Klik Peringatan pada Tombol Lanjut
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            if (animalsCorrect < totalAnimals) {
                e.preventDefault();
                alert("Selesaikan permainan terlebih dahulu dengan memasang semua hewan!");
            } else {
                // Jika semua benar, hitung skor dan redirect
                e.preventDefault();
                const score = calculateAnimalScore();
                window.location.href = `score.html?score=${score}`;
            }
        });
    }
});