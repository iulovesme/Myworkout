/* Myworkout 雲端設定
   把 Firebase 控制台「專案設定 → 你的應用程式 → SDK 設定」裏的 firebaseConfig 貼到下面 firebase: 之後。
   例子：
   window.MW_CONFIG = { firebase: { apiKey: "AIza...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", storageBucket: "xxx.appspot.com", messagingSenderId: "123", appId: "1:123:web:abc" } };
   未設定時，App 只會把記錄儲存在手機內。 */
window.MW_CONFIG = { firebase: null };
