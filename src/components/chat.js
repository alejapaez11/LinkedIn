/**
 * Chat window component — simulates a real-time chat session
 */
import { seniorResponses, chatReplies } from '../data/mockData.js';
import { escapeHtml, getTimeString, randomFrom } from '../utils/helpers.js';

export function renderChat() {
  return `
    <div class="chat-overlay" id="chatOverlay">
      <div class="chat-window">
        <div class="chat-header">
          <div class="chat-header-avatar" id="chatAvatar"></div>
          <div class="chat-header-info">
            <h4 id="chatSeniorName">Senior</h4>
            <span><span class="online-dot"></span> En línea — Sesión TandemMatch</span>
          </div>
          <button class="chat-close" id="chatCloseBtn">✕</button>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-area">
          <input
            type="text"
            class="chat-input"
            id="chatInput"
            placeholder="Escribe tu duda aquí..."
          />
          <button class="chat-send" id="chatSendBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M22 2L11 13"/>
              <path d="M22 2L15 22L11 13L2 9L22 2Z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

export function bindChatEvents() {
  const closeBtn = document.getElementById('chatCloseBtn');
  const sendBtn = document.getElementById('chatSendBtn');
  const input = document.getElementById('chatInput');
  const overlay = document.getElementById('chatOverlay');

  if (closeBtn) closeBtn.addEventListener('click', closeChat);
  if (sendBtn) sendBtn.addEventListener('click', sendUserMessage);
  if (input) input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendUserMessage();
  });
  if (overlay) overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeChat();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeChat();
  });
}

export function openChat(senior, area) {
  const overlay = document.getElementById('chatOverlay');
  overlay.classList.add('active');

  // Set header info
  document.getElementById('chatSeniorName').textContent = senior.name;
  document.getElementById('chatAvatar').innerHTML = `
    <div style="width:100%;height:100%;background:${senior.color};display:flex;align-items:center;justify-content:center;color:white;font-size:1rem;font-weight:800;">
      ${senior.initials}
    </div>
  `;

  // Clear and build messages
  const msgs = document.getElementById('chatMessages');
  const timeStr = getTimeString();

  msgs.innerHTML = `
    <div class="chat-msg system">
      🔗 linkedinTandemMatch ha creado esta sesión de mentoría relámpago
    </div>
  `;

  // Auto message after delay
  setTimeout(() => {
    addMessage(
      'sent',
      `Hola ${senior.name}, el sistema de linkedinTandemMatch nos ha conectado. Tengo un bloqueo urgente relacionado con <strong>${area}</strong>. Viendo tu experiencia, ¿tendrías unos minutos para darme una guía rápida?`,
      timeStr
    );
  }, 600);

  // Senior simulated response
  setTimeout(() => {
    addMessage('received', randomFrom(seniorResponses), timeStr);
  }, 2400);

  // Focus input
  setTimeout(() => {
    document.getElementById('chatInput').focus();
  }, 500);
}

export function closeChat() {
  const overlay = document.getElementById('chatOverlay');
  if (overlay) overlay.classList.remove('active');
}

function sendUserMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  const timeStr = getTimeString();
  addMessage('sent', escapeHtml(text), timeStr);
  input.value = '';

  // Simulate typing indicator then reply
  setTimeout(() => {
    const msgs = document.getElementById('chatMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-msg received';
    typing.id = 'typing-indicator';
    typing.innerHTML = '<em style="opacity:0.6;">Escribiendo...</em>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      typing.remove();
      addMessage('received', randomFrom(chatReplies), timeStr);
    }, 1200 + Math.random() * 800);
  }, 600);
}

function addMessage(type, content, time) {
  const msgs = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.className = `chat-msg ${type}`;
  msg.innerHTML = `${content}<div class="msg-time">${time}</div>`;
  msgs.appendChild(msg);
  msgs.scrollTop = msgs.scrollHeight;
}
