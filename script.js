// 🔁 Paste your Firebase config below:
const firebaseConfig = {
  apiKey: "AIzaSyDJHg3iBkRDAvMbuXy6RpIy7DnBaE5n40M",
  authDomain: "whatsapp-2c3ac.firebaseapp.com",
  databaseURL: "httpshttps://whatsapp-2c3ac-default-rtdb.firebaseio.com://",
  projectId: "whatsapp-2c3ac",
  storageBucket: "whatsapp-2c3ac.firebasestorage.app",
  messagingSenderId: "386060137724",
  appId: "1:386060137724:web:f6a97a6b4cc64dbfa75379"
};

// 🔌 Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

function sendMessage() {
  const username = document.getElementById("username").value;
  const message = document.getElementById("message").value;

  if (username && message) {
    db.ref("messages").push({
      name: username,
      text: message
    });
    document.getElementById("message").value = "";
  }
}

// 🔁 Listen for new messages
db.ref("messages").on("child_added", function(snapshot) {
  const msg = snapshot.val();
  const msgBox = document.getElementById("messages");
  const div = document.createElement("div");
  div.textContent = `${msg.name}: ${msg.text}`;
  msgBox.appendChild(div);
  msgBox.scrollTop = msgBox.scrollHeight;
});
