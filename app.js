// 🔥 替换为你的 Firebase 配置（从 Firebase 控制台获取）
const firebaseConfig = {
  // 请替换为你自己的 Firebase 配置
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

const authDiv = document.getElementById('auth');
const chatDiv = document.getElementById('chat');
const messagesDiv = document.getElementById('messages');
const errorEl = document.getElementById('error');

auth.onAuthStateChanged(user => {
  if (user) {
    authDiv.style.display = 'none';
    chatDiv.style.display = 'flex';
    loadMessages();
  } else {
    authDiv.style.display = 'block';
    chatDiv.style.display = 'none';
    messagesDiv.innerHTML = '';
  }
});

async function handleLogin() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    await auth.signInWithEmailAndPassword(email, password);
    clearForm();
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

async function handleRegister() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    await auth.createUserWithEmailAndPassword(email, password);
    clearForm();
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

async function sendMessage() {
  const input = document.getElementById('message-input');
  const text = input.value.trim();
  if (!text) return;

  const user = auth.currentUser;
  if (!user) return;

  const otherUserId = 'test_user_123';
  const chatId = [user.uid, otherUserId].sort().join('-');

  await db.collection('chats').doc(chatId).collection('messages').add({
    text,
    senderId: user.uid,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });

  input.value = '';
}

function loadMessages() {
  const user = auth.currentUser;
  if (!user) return;

  const otherUserId = 'test_user_123';
  const chatId = [user.uid, otherUserId].sort().join('-');

  const messagesRef = db.collection('chats').doc(chatId).collection('messages').orderBy('timestamp');

  messagesRef.onSnapshot(snapshot => {
    messagesDiv.innerHTML = '';
    snapshot.forEach(doc => {
      const msg = doc.data();
      const isSent = msg.senderId === user.uid;
      const div = document.createElement('div');
      div.className = isSent ? 'message sent' : 'message received';
      div.textContent = msg.text;
      messagesDiv.appendChild(div);
    });
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  });
}

function logout() {
  auth.signOut();
}

function clearForm() {
  document.getElementById('email').value = '';
  document.getElementById('password').value = '';
  errorEl.textContent = '';
}