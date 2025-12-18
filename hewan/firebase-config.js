// firebase-config.js - Simpan file ini di root folder
console.log("🔥 Loading Firebase Config...");

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCLKm0aIWoGzjExMfKO76FuPbud817HbL8",
    authDomain: "kumara-53bb1.firebaseapp.com",
    projectId: "kumara-53bb1",
    storageBucket: "kumara-53bb1.appspot.com",
    messagingSenderId: "888424573775",
    appId: "1:888424573775:web:7dd032b68b5670da85733a",
    measurementId: "G-KMB6V21ENT"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
        console.log("✅ Firebase initialized");
    } else {
        console.log("ℹ️ Firebase already initialized");
    }
} else {
    console.error("❌ Firebase library not loaded!");
}

// Helper function untuk save score
async function saveScoreToFirebase(gameType, stars) {
    console.log(`💾 Attempting to save ${stars} stars for ${gameType}...`);
    
    try {
        if (typeof firebase === 'undefined') {
            console.error("Firebase not available");
            return false;
        }
        
        const auth = firebase.auth();
        const db = firebase.firestore();
        
        const user = auth.currentUser;
        if (!user) {
            console.log("User not logged in, saving to localStorage only");
            saveToLocalStorage(gameType, stars);
            return false;
        }

        const userRef = db.collection('users').doc(user.uid);
        
        // Update data achievements
        await userRef.set({
            [`achievements.${gameType}.score`]: stars,
            [`achievements.${gameType}.last_played`]: firebase.firestore.FieldValue.serverTimestamp(),
            updated_at: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        
        console.log(`✅ Score ${stars} stars for game ${gameType} saved successfully!`);
        
        // Also save to localStorage as backup
        saveToLocalStorage(gameType, stars);
        
        return true;
    } catch (error) {
        console.error("❌ Error saving score to Firebase:", error);
        
        // Fallback to localStorage
        saveToLocalStorage(gameType, stars);
        
        return false;
    }
}

// Fallback to localStorage
function saveToLocalStorage(gameType, stars) {
    try {
        let achievements = JSON.parse(localStorage.getItem('kumara_achievements')) || {};
        achievements[gameType] = { 
            score: stars, 
            last_played: new Date().toISOString() 
        };
        localStorage.setItem('kumara_achievements', JSON.stringify(achievements));
        console.log(`✅ Score ${stars} saved to localStorage for ${gameType}`);
        return true;
    } catch (error) {
        console.error("❌ localStorage error:", error);
        return false;
    }
}

// Function to get achievements
async function getAchievementsFromFirebase() {
    try {
        if (typeof firebase === 'undefined') return null;
        
        const auth = firebase.auth();
        const db = firebase.firestore();
        
        const user = auth.currentUser;
        if (!user) return null;

        const userDoc = await db.collection('users').doc(user.uid).get();
        if (userDoc.exists) {
            return userDoc.data().achievements || null;
        }
        return null;
    } catch (error) {
        console.error("Error getting achievements:", error);
        return null;
    }
}

// Check if user is logged in
function checkAuth() {
    if (typeof firebase === 'undefined') return false;
    
    const auth = firebase.auth();
    return auth.currentUser ? true : false;
}

console.log("✅ Firebase Config Loaded");