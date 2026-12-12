import { FormEvent, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Role = 'ai' | 'user';
type Message = { id: number; role: Role; text: string };

const INSTAGRAM_URL = 'https://www.instagram.com/agenciacriare.online/';

const starterMessages: Message[] = [
  { id: 1, role: 'ai', text: 'Oi! 👋✨ Eu sou a Criare IA.' },
  { id: 2, role: 'ai', text: 'Me conta uma coisa...' },
  { id: 3, role: 'ai', text: 'Qual é o personagem ou universo que faz os olhos do seu pequeno brilharem? 🥰' },
];

const themes = ['🦸 Super-heróis', '👑 Princesas', '🧙 Fantasia', '🚀 Espaço', '🦖 Dinossauros', '🧜 Fundo do mar'];

function App() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [input, setInput] = useState('');
  const [showThemes, setShowThemes] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const reply = (newMessages: Message[], delay = 420) => {
    setIsTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, ...newMessages]);
      setIsTyping(false);
    }, delay);
  };

  const sendMessage = (event?: FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text }]);
    setInput('');
    reply([
      { id: Date.now() + 1, role: 'ai', text: 'Amei essa ideia! ✨ Esse universo pode virar uma aventura incrível.' },
      { id: Date.now() + 2, role: 'ai', text: 'Quer ver alguns temas ou prefere saber como funciona?' },
    ]);
  };

  const choose = (label: string, answer: Message[]) => {
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: label }]);
    setShowThemes(false);
    reply(answer);
  };

  const showThemeList = () => {
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: '🦸 Ver os temas' }]);
    setShowThemes(true);
    reply([{ id: Date.now() + 1, role: 'ai', text: 'Temos ideias para todos os tipos de aventura. Qual combina mais com seu pequeno?' }]);
  };

  const showHow = () => choose('📸 Quero saber como funciona', [
    { id: Date.now() + 1, role: 'ai', text: 'É simples: você escolhe um universo e envia algumas fotos.' },
    { id: Date.now() + 2, role: 'ai', text: 'A nossa equipe cria um ensaio temático exclusivo, com inteligência artificial e muito carinho. ✨' },
  ]);

  const showQuestion = () => choose('💬 Tenho uma dúvida', [
    { id: Date.now() + 1, role: 'ai', text: 'Claro! Escreva sua dúvida aqui embaixo que eu te ajudo.' },
  ]);

  const restart = () => {
    setMessages(starterMessages);
    setInput('');
    setShowThemes(false);
    setIsTyping(false);
  };

  return (
    <main className="site-shell">
      <div className="confetti confetti-a" /><div className="confetti confetti-b" /><div className="confetti confetti-c" /><div className="confetti confetti-d" /><div className="confetti confetti-e" /><div className="confetti confetti-f" />
      <div className="blob blob-purple" /><div className="blob blob-coral" /><div className="blob blob-blue" />
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="brand-pill">✧ <span>AGÊNCIA CRIARE</span></div>
          <h1>O aniversário do seu<br className="desktop-break" /> filho <span>está chegando?</span></h1>
          <p className="hero-lead">Transformamos seu momento simples em uma <span>história real.</span></p>
          <p className="hero-description">Ensaios temáticos criados com inteligência artificial: seu filho dentro do universo que ele mais ama, sem sair de casa.</p>
          <div className="hero-actions">
            <a className="primary-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><span>✨ Quero criar essa aventura</span><b>↗</b></a>
          </div>
        </div>

        <div className="chat-column">
          <section className="chat-card" aria-label="Atendimento Criare IA">
            <div className="chat-head">
              <div className="chat-avatar">✦</div>
              <div className="chat-title"><strong>Criare IA</strong><span><i /> Online agora&nbsp;&nbsp; Atendimento Agência Criare</span></div>
              <button className="restart-button" onClick={restart} aria-label="Reiniciar conversa">↻</button>
            </div>
            <div className="chat-body" aria-live="polite">
              {messages.map((message) => <div key={message.id} className={`message-row ${message.role}`}><div className="message-bubble">{message.text}</div></div>)}
              {isTyping && <div className="message-row ai"><div className="message-bubble typing"><span /><span /><span /></div></div>}
              {showThemes && !isTyping && <div className="theme-grid">{themes.map((theme) => <button key={theme} onClick={() => choose(theme, [{ id: Date.now() + 1, role: 'ai', text: `${theme} é uma escolha maravilhosa! Vou te explicar como podemos criar essa aventura. ✨` }])}>{theme}</button>)}</div>}
              {!isTyping && <div className="quick-actions"><button onClick={showThemeList}>🦸 Ver os temas</button><button onClick={showHow}>📸 Quero saber como funciona</button><button onClick={showQuestion}>💬 Tenho uma dúvida</button></div>}
            </div>
            <form className="chat-input" onSubmit={sendMessage}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Escreva sua mensagem..." aria-label="Escreva sua mensagem" /><button type="submit" aria-label="Enviar" disabled={!input.trim() || isTyping}>➤</button></form>
          </section>
        </div>
      </section>

      <footer className="footer"><div><strong>Agência Criare</strong><span>Agência Matriz: Josué Ferreira Pereira dos Santos</span><span>CNPJ: 63.665.794/0001-22</span></div><div className="footer-right"><a href="#top">agenciacriare.online</a><nav><a href="#termos">Termos de Uso</a><a href="#privacidade">Política de Privacidade</a><a href="#reembolso">Política de Reembolso</a></nav><small>© 2026 Agência Criare. Todos os direitos reservados.</small></div></footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
