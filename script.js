import profile from './profile-data.js';

(() => {
  const skills = document.getElementById('skill-list');
  profile.skills.forEach((skill, index) => {
    const item = document.createElement('article');
    item.className = 'skill-card';
    item.innerHTML = `<span class="skill-index">0${index + 1}</span><span class="skill-name"></span><span class="skill-arrow" aria-hidden="true">↗</span>`;
    item.querySelector('.skill-name').textContent = skill;
    skills.append(item);
  });

  const contacts = document.getElementById('contact-links');
  const email = document.createElement('a');
  email.className = 'contact-link'; email.href = `mailto:${profile.email}`;
  email.innerHTML = '<span>Email</span><span class="contact-value"></span><span aria-hidden="true">↗</span>';
  email.querySelector('.contact-value').textContent = profile.email;
  const linkedin = document.createElement('a');
  linkedin.className = 'contact-link'; linkedin.href = profile.linkedin;
  linkedin.target = '_blank'; linkedin.rel = 'noopener noreferrer';
  linkedin.innerHTML = '<span>LinkedIn</span><span class="contact-value">Connect on LinkedIn</span><span aria-hidden="true">↗</span>';
  const github = document.createElement('a');
  github.className = 'contact-link'; github.href = profile.github;
  github.target = '_blank'; github.rel = 'noopener noreferrer';
  github.innerHTML = '<span>GitHub</span><span class="contact-value">github.com/aiwithaayan</span><span aria-hidden="true">↗</span>';
  contacts.append(email, linkedin, github);
  document.getElementById('year').textContent = new Date().getFullYear();

  const launcher = document.getElementById('chat-launcher');
  const panel = document.getElementById('chat-panel');
  const closeButton = document.getElementById('chat-close');
  const resetButton = document.getElementById('chat-reset');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  const conversation = [];
  let greeted = false;

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    if (!greeted) {
      addMessage('Hi! I can answer questions about Ayan’s education, interests, skills, and learning goals. What would you like to know?', 'assistant');
      greeted = true;
    }
    input.focus();
  }
  function closeChat() { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); launcher.focus(); }
  function addMessage(text, sender) {
    const bubble = document.createElement('p');
    bubble.className = `message message-${sender}`;
    bubble.textContent = text;
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  }
  async function submitQuestion(value) {
    const question = value.trim();
    if (!question) return;
    addMessage(question, 'visitor');
    conversation.push({ role: 'user', content: question });
    input.value = '';
    const sendButton = form.querySelector('button');
    sendButton.disabled = true;
    const bubble = document.createElement('p');
    bubble.className = 'message message-assistant';
    bubble.textContent = '';
    messages.append(bubble);
    let pending = '';
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation.slice(-8) })
      });
      if (!response.ok) {
        let detail = '';
        try { detail = (await response.json()).error || ''; } catch { /* keep the safe fallback below */ }
        throw new Error(detail || `Chat service returned error ${response.status}. Please try again shortly.`);
      }
      if (!response.body) throw new Error('Chat service returned no response. Please try again shortly.');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop();
        for (const event of events) {
          const line = event.split('\n').find(part => part.startsWith('data: '));
          if (!line) continue;
          const payload = JSON.parse(line.slice(6));
          if (payload.error) throw new Error(payload.error);
          if (payload.text) { pending += payload.text; bubble.textContent = pending; messages.scrollTop = messages.scrollHeight; }
        }
      }
      if (!pending) throw new Error('The assistant returned an empty answer. Please try another question.');
      conversation.push({ role: 'assistant', content: pending });
    } catch (error) {
      bubble.textContent = error.message || 'Chat is unavailable. Please try again later.';
      bubble.className = 'message message-assistant message-error';
      conversation.pop();
    } finally {
      sendButton.disabled = false;
      input.focus();
    }
  }
  launcher.addEventListener('click', () => panel.hidden ? openChat() : closeChat());
  closeButton.addEventListener('click', closeChat);
  resetButton.addEventListener('click', () => {
    conversation.length = 0;
    messages.replaceChildren();
    greeted = false;
    openChat();
  });
  form.addEventListener('submit', event => { event.preventDefault(); submitQuestion(input.value); });
  document.getElementById('quick-questions').addEventListener('click', event => {
    if (event.target.matches('button')) { openChat(); submitQuestion(event.target.textContent); }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) closeChat(); });
})();
