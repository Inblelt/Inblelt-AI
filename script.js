// ================================
// ВАЖНО: ВСТАВЬТЕ СВОЙ API-КЛЮЧ ЗДЕСЬ
// ================================
const GEMINI_API_KEY = "AIzaSyAVymD4nmxLlvph2kgnVoukdSpLFGTVPPw";

const chatDiv = document.getElementById('chat');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

function addMessage(sender, text) {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.textContent = text;
  chatDiv.appendChild(div);
  chatDiv.scrollTop = chatDiv.scrollHeight;
}

async function sendToGemini(prompt) {
  try {
    const res = await fetch(
      'https://api.generativeai.google/v1beta2/models/gemini-2.5-pro:generateText',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GEMINI_API_KEY}`
        },
        body: JSON.stringify({
          prompt: prompt,
          maxOutputTokens: 200
        })
      }
    );
    const data = await res.json();
    return data.candidates[0].output || "Нет ответа";
  } catch (err) {
    console.error(err);
    return "Ошибка при подключении к API";
  }
}

sendBtn.addEventListener('click', async () => {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage('user', text);
  userInput.value = '';
  const reply = await sendToGemini(text);
  addMessage('bot', reply);
});