<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Kumara - Dashboard</title>
  
  <!-- Font -->
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
  
  <!-- Font Awesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

  <!-- Firebase -->
  <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>

  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body { 
      font-family: 'Poppins', sans-serif; 
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
      min-height: 100vh; 
      padding: 20px;
      color: #333;
    }
    
    .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .header {
      background: white;
      padding: 20px 30px;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .welcome { 
      text-align: center; 
      flex: 1;
    }
    
    .welcome h1 {
      color: #667eea;
      margin-bottom: 5px;
      font-size: 2rem;
    }
    
    .user-info { 
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      margin-bottom: 20px;
    }
    
    .user-info h3 {
      color: #667eea;
      margin-bottom: 15px;
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 10px;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
      margin-top: 15px;
    }
    
    .info-item {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 10px;
      border-left: 4px solid #667eea;
    }
    
    .info-item strong {
      color: #555;
      display: block;
      margin-bottom: 5px;
      font-size: 0.9rem;
    }
    
    .info-item span {
      color: #333;
      font-size: 1.1rem;
    }
    
    .btn { 
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
      color: white; 
      border: none; 
      padding: 12px 25px; 
      border-radius: 10px; 
      cursor: pointer; 
      margin: 5px; 
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s ease;
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }
    
    .btn-logout {
      background: #dc3545;
    }
    
    .btn-logout:hover {
      background: #c82333;
      box-shadow: 0 5px 15px rgba(220, 53, 69, 0.4);
    }
    
    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }
    
    .game-card {
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      text-align: center;
      transition: transform 0.3s ease;
    }
    
    .game-card:hover {
      transform: translateY(-5px);
    }
    
    .game-icon {
      font-size: 3rem;
      color: #667eea;
      margin-bottom: 15px;
    }
    
    .game-card h4 {
      margin-bottom: 10px;
      color: #333;
    }
    
    .game-card p {
      color: #666;
      margin-bottom: 15px;
      font-size: 0.9rem;
    }
    
    .loading {
      text-align: center;
      padding: 50px;
      color: white;
      font-size: 1.2rem;
    }
    
    .spinner {
      border: 4px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top: 4px solid white;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="welcome">
        <h1>🎉 Selamat Datang di Kumara!</h1>
        <p>Mari mulai petualangan belajar yang menyenangkan!</p>
      </div>
      <button class="btn btn-logout" onclick="logout()">
        <i class="fas fa-sign-out-alt"></i> Logout
      </button>
    </div>
    
    <div class="user-info">
      <h3>📊 Informasi Akun Anda</h3>
      <div id="userData" class="loading">
        <div class="spinner"></div>
        <p>Memuat data...</p>
      </div>
    </div>

    <div class="user-info">
      <h3>🎮 Pilih Permainan Edukasi</h3>
      <div class="games-grid">
        <div class="game-card">
          <div class="game-icon">🔤</div>
          <h4>Belajar Huruf</h4>
          <p>Kenali huruf A sampai Z dengan cara yang menyenangkan</p>
          <button class="btn" onclick="startGame('huruf')">Mulai Belajar</button>
        </div>
        
        <div class="game-card">
          <div class="game-icon">🔢</div>
          <h4>Berhitung</h4>
          <p>Belajar angka dan berhitung dengan gambar yang menarik</p>
          <button class="btn" onclick="startGame('angka')">Mulai Belajar</button>
        </div>
        
        <div class="game-card">
          <div class="game-icon">🎨</div>
          <h4>Mewarnai</h4>
          <p>Kembangkan kreativitas dengan mewarnai gambar</p>
          <button class="btn" onclick="startGame('warna')">Mulai Belajar</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    // 🔥🔥🔥 GANTI DENGAN CONFIG FIREBASE ANDA 🔥🔥🔥
    // HARUS SAMA DENGAN DI index.html
    const firebaseConfig = {
  apiKey: "AIzaSyCLKm0aIWoGzjExMfKO76FuPbud817HbL8",
  authDomain: "kumara-53bb1.firebaseapp.com",
  projectId: "kumara-53bb1",
  storageBucket: "kumara-53bb1.firebasestorage.app",
  messagingSenderId: "888424573775",
  appId: "1:888424573775:web:7dd032b68b5670da85733a",
  measurementId: "G-KMB6V21ENT"
};

    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

    // Check auth status
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        // User logged in - get user data
        try {
          const userDoc = await db.collection('users').doc(user.uid).get();
          
          if (userDoc.exists) {
            const userData = userDoc.data();
            
            document.getElementById('userData').innerHTML = `
              <div class="info-grid">
                <div class="info-item">
                  <strong>Nama Lengkap Anak</strong>
                  <span>${userData.fullname}</span>
                </div>
                <div class="info-item">
                  <strong>Umur Anak</strong>
                  <span>${userData.age || 'Belum diisi'} tahun</span>
                </div>
                <div class="info-item">
                  <strong>Email Orang Tua</strong>
                  <span>${userData.parent_email}</span>
                </div>
                <div class="info-item">
                  <strong>Login dengan</strong>
                  <span>${userData.auth_provider === 'google' ? 'Google' : 'Email'}</span>
                </div>
                <div class="info-item">
                  <strong>Tanggal Daftar</strong>
                  <span>${userData.created_at ? new Date(userData.created_at.toDate()).toLocaleDateString('id-ID') : 'Tidak tersedia'}</span>
                </div>
                <div class="info-item">
                  <strong>User ID</strong>
                  <span style="font-size: 0.8rem;">${user.uid.substring(0, 8)}...</span>
                </div>
              </div>
            `;
          } else {
            document.getElementById('userData').innerHTML = '<p>Data user tidak ditemukan</p>';
          }
        } catch (error) {
          console.error('Error getting user data:', error);
          document.getElementById('userData').innerHTML = '<p>Error memuat data</p>';
        }
      } else {
        // User not logged in - redirect to login
        window.location.href = 'index.html';
      }
    });

    function logout() {
      auth.signOut().then(() => {
        window.location.href = 'index.html';
      }).catch((error) => {
        console.error('Logout error:', error);
        alert('Error saat logout: ' + error.message);
      });
    }

    function startGame(gameType) {
      alert(`🎮 Memulai permainan: ${gameType}\n\n(Fitur permainan akan dikembangkan selanjutnya!)`);
    }
  </script>
</body>
</html>