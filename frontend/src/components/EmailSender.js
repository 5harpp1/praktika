import React, { useState } from 'react';
import './EmailSender.css';

function EmailSender({ type, inputData, resultData }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const sendEmail = async () => {
    if (!email) return setStatus('Введите email');
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type, inputData, resultData })
      });
      if (response.ok) {
        setStatus('✅ Письмо отправлено!');
        setEmail('');
      } else {
        setStatus('❌ Ошибка отправки');
      }
    } catch {
      setStatus('❌ Ошибка соединения');
    }
  };

  return (
    <div className="email-sender">
      <input
        type="email"
        placeholder="your@email.ru"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={sendEmail}>Отправить результаты</button>
      {status && <p className="status">{status}</p>}
    </div>
  );
}

export default EmailSender;