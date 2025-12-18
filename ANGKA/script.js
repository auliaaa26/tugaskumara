// script.js - Game Angka dengan Save Score yang Lebih Baik
document.addEventListener("DOMContentLoaded", () => {
  const ball = document.getElementById("ball");
  const targets = document.querySelectorAll(".target");
  const nextBtn = document.getElementById("nextBtn");
  const retryBtn = document.getElementById("retryBtn");
  const homeBtn = document.getElementById("homeBtn");

  const gamePage = document.getElementById("gamePage");
  const resultPage = document.getElementById("resultPage");
  const starsDiv = document.getElementById("stars");
  const resultText = document.getElementById("resultText");
  const soalText = document.querySelector(".soal-text");

  // Variabel game
  let currentQuestion = 0;
  let correctAnswers = 0;
  let totalQuestions = 3; // Kurangi untuk testing lebih cepat
  let earnedStars = 0;
  let isGameActive = true;

  // Database soal matematika
  const questions = [
    { soal: "5 + 3", jawaban: 8 },
    { soal: "10 - 4", jawaban: 6 },
    { soal: "4 + 6", jawaban: 10 }
  ];

  // Fungsi untuk menghitung bintang - DIPERBAIKI
  function calculateStars(correctCount, totalCount) {
    const percentage = (correctCount / totalCount) * 100;
    
    if (percentage >= 80) return 3;
    if (percentage >= 60) return 2;
    if (percentage >= 40) return 1;
    return 0;
  }

  // Fungsi untuk update soal
  function updateQuestion() {
    if (currentQuestion < questions.length && isGameActive) {
      const question = questions[currentQuestion];
      soalText.textContent = question.soal;
      
      // Tampilkan opsi jawaban acak
      const correctAnswer = question.jawaban;
      const wrongAnswers = generateWrongAnswers(correctAnswer, 2);
      const allAnswers = shuffleArray([correctAnswer, ...wrongAnswers]);
      
      // Update target elements
      targets.forEach((target, index) => {
        target.textContent = allAnswers[index];
        target.dataset.value = allAnswers[index];
      });
      
      console.log(`Soal ${currentQuestion + 1}: ${question.soal}, Jawaban benar: ${correctAnswer}`);
    } else if (currentQuestion >= questions.length) {
      // Game selesai
      showResult();
    }
  }

  // Fungsi untuk menghasilkan jawaban salah
  function generateWrongAnswers(correctAnswer, count) {
    const wrongAnswers = [];
    while (wrongAnswers.length < count) {
      let randomOffset;
      do {
        randomOffset = Math.floor(Math.random() * 11) - 5;
      } while (randomOffset === 0);
      
      const wrongAnswer = correctAnswer + randomOffset;
      if (wrongAnswer > 0 && wrongAnswer !== correctAnswer && !wrongAnswers.includes(wrongAnswer)) {
        wrongAnswers.push(wrongAnswer);
      }
    }
    return wrongAnswers;
  }

  // Fungsi untuk mengacak array
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // ⭐⭐⭐ FUNGSI UTAMA UNTUK MENAMPILKAN HASIL ⭐⭐⭐
  async function showResult() {
    isGameActive = false;
    earnedStars = calculateStars(correctAnswers, totalQuestions);
    
    console.log("🎮 GAME SELESAI!");
    console.log(`Jawaban benar: ${correctAnswers}/${totalQuestions}`);
    console.log(`Bintang yang didapat: ${earnedStars}`);
    
    // Tampilkan bintang di halaman hasil
    starsDiv.innerHTML = '';
    for (let i = 0; i < earnedStars; i++) {
      const star = document.createElement('div');
      star.textContent = '⭐';
      star.style.fontSize = '50px';
      star.style.display = 'inline-block';
      star.style.margin = '0 5px';
      star.style.animation = `bounce 0.5s ${i * 0.1}s`;
      starsDiv.appendChild(star);
    }
    
    // Tampilkan teks hasil
    if (earnedStars === 3) {
      resultText.textContent = "Luar biasa! Semua jawaban benar! 🎉";
    } else if (earnedStars === 2) {
      resultText.textContent = "Bagus! Hampir semua benar! 👍";
    } else if (earnedStars === 1) {
      resultText.textContent = "Cukup baik! Terus berlatih! 💪";
    } else {
      resultText.textContent = "Ayo coba lagi! Kamu pasti bisa! ✨";
    }
    
    // ⭐⭐⭐ BAGIAN PENTING: SIMPAN SKOR KE DATABASE ⭐⭐⭐
    console.log("💾 MULAI MENYIMPAN SKOR KE DATABASE...");
    
    // Debug info sebelum save
    if (typeof debugSaveInfo === 'function') {
      debugSaveInfo();
    }
    
    // Simpan skor ke Firebase
    if (typeof saveScoreToFirebase === 'function') {
      console.log("🔥 Memanggil saveScoreToFirebase...");
      
      try {
        const success = await saveScoreToFirebase('angka', earnedStars);
        
        if (success) {
          console.log("✅✅✅ SKOR BERHASIL DISIMPAN KE FIREBASE!");
          
          // Tampilkan notifikasi ke user
          const notification = document.createElement('div');
          notification.textContent = "🎯 Skor berhasil disimpan!";
          notification.style.position = 'fixed';
          notification.style.top = '20px';
          notification.style.left = '50%';
          notification.style.transform = 'translateX(-50%)';
          notification.style.background = '#4CAF50';
          notification.style.color = 'white';
          notification.style.padding = '10px 20px';
          notification.style.borderRadius = '5px';
          notification.style.zIndex = '1000';
          document.body.appendChild(notification);
          
          // Hapus notifikasi setelah 3 detik
          setTimeout(() => {
            notification.remove();
          }, 3000);
          
        } else {
          console.log("⚠️ Skor hanya disimpan di localStorage");
          
          // Tampilkan warning
          const warning = document.createElement('div');
          warning.textContent = "⚠️ Skor disimpan offline";
          warning.style.position = 'fixed';
          warning.style.top = '20px';
          warning.style.left = '50%';
          warning.style.transform = 'translateX(-50%)';
          warning.style.background = '#FF9800';
          warning.style.color = 'white';
          warning.style.padding = '10px 20px';
          warning.style.borderRadius = '5px';
          warning.style.zIndex = '1000';
          document.body.appendChild(warning);
          
          setTimeout(() => {
            warning.remove();
          }, 3000);
        }
      } catch (error) {
        console.error("❌❌❌ ERROR dalam saveScoreToFirebase:", error);
      }
    } else {
      console.error("❌ Fungsi saveScoreToFirebase tidak ditemukan!");
      
      // Coba fallback ke localStorage langsung
      if (typeof saveToLocalStorage === 'function') {
        saveToLocalStorage('angka', earnedStars);
      }
    }
    
    // Tampilkan halaman hasil
    gamePage.classList.remove("active");
    resultPage.classList.add("active");
    
    // Tambahkan CSS untuk animasi
    if (!document.querySelector('#bounce-animation')) {
      const style = document.createElement('style');
      style.id = 'bounce-animation';
      style.textContent = `
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* DRAG FUNCTIONS */
  ball.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", "ball");
    ball.style.opacity = "0.5";
  });

  ball.addEventListener("dragend", () => {
    ball.style.opacity = "1";
  });

  /* DROP FUNCTIONS */
  targets.forEach(target => {
    target.addEventListener("dragover", e => {
      e.preventDefault();
      target.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
    });

    target.addEventListener("dragleave", () => {
      target.style.backgroundColor = "";
    });

    target.addEventListener("drop", (e) => {
      e.preventDefault();
      target.style.backgroundColor = "";
      
      if (!isGameActive) return;
      
      const selectedValue = parseInt(target.dataset.value);
      const correctAnswer = questions[currentQuestion].jawaban;
      
      console.log(`Dipilih: ${selectedValue}, Benar: ${correctAnswer}`);
      
      // Check if answer is correct
      if (selectedValue === correctAnswer) {
        correctAnswers++;
        target.style.boxShadow = "0 0 15px 5px green";
        console.log("✅ Jawaban benar!");
      } else {
        target.style.boxShadow = "0 0 15px 5px red";
        console.log("❌ Jawaban salah!");
      }
      
      // Reset shadow after 500ms
      setTimeout(() => {
        target.style.boxShadow = "";
      }, 500);
      
      // Move to next question after delay
      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
          updateQuestion();
        } else {
          showResult();
        }
      }, 800);
    });
  });

  /* NEXT BUTTON */
  nextBtn.addEventListener("click", () => {
    if (isGameActive) {
      showResult();
    }
  });

  /* RETRY BUTTON */
  retryBtn.addEventListener("click", () => {
    // Reset semua variabel
    currentQuestion = 0;
    correctAnswers = 0;
    earnedStars = 0;
    isGameActive = true;
    
    // Reset tampilan
    starsDiv.innerHTML = '';
    resultText.textContent = '';
    
    // Kembali ke halaman game
    resultPage.classList.remove("active");
    gamePage.classList.add("active");
    
    // Mulai game baru
    updateQuestion();
    
    console.log("🔄 Game dimulai ulang!");
  });

  /* HOME BUTTON */
  homeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Simpan data terakhir sebelum pindah
    localStorage.setItem('kumara_last_game', JSON.stringify({
      game: 'angka',
      stars: earnedStars,
      timestamp: new Date().toISOString()
    }));
    
    window.location.href = "../hewan/halaman awal.html";
  });

  // Initialize game
  updateQuestion();
  console.log("🎮 Game angka dimulai! Total soal:", totalQuestions);
  
  // Debug: tampilkan semua fungsi yang tersedia
  console.log("🔍 Fungsi yang tersedia:");
  console.log("- saveScoreToFirebase:", typeof saveScoreToFirebase);
  console.log("- saveToLocalStorage:", typeof saveToLocalStorage);
  console.log("- debugSaveInfo:", typeof debugSaveInfo);
});