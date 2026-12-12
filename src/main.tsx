import { FormEvent, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Role = 'ai' | 'user';
type Message = { id: number; role: Role; text: string };

const INSTAGRAM_URL = 'https://www.instagram.com/agenciacriare.online/';

const themeOptions = [
  { label: 'Princesas & contos', value: 'princesas' },
  { label: 'Super-heróis', value: 'herois' },
  { label: 'Fundo do mar', value: 'mar' },
  { label: 'Outro universo', value: 'outro' },
];

const starterMessages: Message[] = [
  { id: 1, role: 'ai', text: 'Oi! 👋✨ Eu sou a Criare IA.' },
  { id: 2, role: 'ai', text: 'Antes de começar, qual é o seu nome?' },
];

function App() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [name, setName] = useState('');
  const [input, setInput] = useState('');
  const [hasName, setHasName] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const lastMessage = messages[messages.length - 1];
  const isWaitingForName = !hasName;
  const placeholder = isWaitingForName ? 'Digite seu nome...' : 'Escreva sua dúvida...';

  const addMessages = (next: Message[], delay = 260) => {
    setIsTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, ...next]);
      setIsTyping(false);
    }, delay);
  };

  const submitText = (event?: FormEvent) => {
    event?.preventDefault();
    const value = input.trim();
    if (!value || isTyping) return;

    const userMessage: Message = { id: Date.now(), role: 'user', text: value };
    setMessages((current) => [...current, userMessage]);
    setInput('');

    if (!hasName) {
      setName(value.split(' ')[0]);
      setHasName(true);
      addMessages([
        { id: Date.now() + 1, role: 'ai', text: `Que bom te conhecer, ${value.split(' ')[0]}! ✨` },
        { id: Date.now() + 2, role: 'ai', text: 'Qual é o personagem ou universo que faz os olhos do seu pequeno brilharem?' },
      ]);
      return;
    }

    addMessages([
      { id: Date.now() + 1, role: 'ai', text: `Anotei sua dúvida, ${name}. A gente vai cuidar de cada detalhe com carinho.` },
      { id: Date.now() + 2, role: 'ai', text: 'Enquanto isso, você pode escolher um tema ou falar com a nossa equipe pelo Instagram.' },
    ]);
  };

  const chooseTheme = (theme: string) => {
    const selected = themeOptions.find((item) => item.value === theme)?.label ?? theme;
    setShowThemes(false);
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: selected }]);
    addMessages([
      { id: Date.now() + 1, role: 'ai', text: `${selected} é uma escolha linda! 💫` },
      { id: Date.now() + 2, role: 'ai', text: 'Criamos cenas personalizadas com inteligência artificial, a partir das referências e do jeitinho da sua família.' },
      { id: Date.now() + 3, role: 'ai', text: 'Quer continuar? Posso te explicar como funciona ou te levar para falar com a Agência Criare.' },
    ]);
  };

  const showHowItWorks = () => {
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: 'Quero saber como funciona' }]);
    addMessages([
      { id: Date.now() + 1, role: 'ai', text: 'É simples: você escolhe um universo, envia algumas fotos e a nossa equipe transforma tudo em um ensaio temático exclusivo.' },
      { id: Date.now() + 2, role: 'ai', text: 'Depois, você recebe as imagens prontinhas para guardar e compartilhar. Sem sair de casa. ✨' },
    ]);
  };

  const showQuestionPath = () => {
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: 'Tenho uma dúvida' }]);
    addMessages([
      { id: Date.now() + 1, role: 'ai', text: 'Claro! Escreva sua dúvida aqui embaixo. Se preferir, a equipe também responde pelo Instagram.' },
    ]);
  };

  const restart = () => {
    setMessages(starterMessages);
    setName('');
    setHasName(false);
    setInput('');
    setShowThemes(false);
  };

  const quickActions = useMemo(() => {
    if (isWaitingForName || isTyping) return [];
    return [
      { label: '✦  Ver os temas', onClick: () => setShowThemes(true) },
      { label: '▱  Como funciona', onClick: showHowItWorks },
      { label: '⊙  Tenho uma dúvida', onClick: showQuestionPath },
    ];
  }, [isWaitingForName, isTyping, name]);

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Agência Criare, início">
          <span className="brand-kicker">AGÊNCIA</span>
          <span className="brand-name">Criare<span className="brand-tail">↗</span></span>
        </a>
        <div className="topbar-note"><span className="mini-dot" /> ATENDIMENTO CRIATIVO · 24H</div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ENSAIOS TEMÁTICOS COM IA</div>
          <h1>O aniversário do seu filho está chegando<span className="question-mark">?</span></h1>
          <p className="hero-lead">Transformamos um momento simples em uma história real<span className="asterisk">*</span></p>
          <p className="hero-description">Seu pequeno dentro do universo que ele mais ama — criado com inteligência artificial, sem sair de casa.</p>
          <div className="hero-actions">
            <a className="primary-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <span>Quero criar essa aventura</span><span className="cta-arrow">↗</span>
            </a>
            <span className="cta-caption">Fale com a gente no Instagram <span>·</span> @agenciacriare.online</span>
          </div>
          <div className="hero-meta">
            <span><strong>01</strong> ideia que vira memória</span>
            <span><strong>02</strong> feito do seu jeito</span>
          </div>
        </div>

        <div className="chat-column">
          <div className="chat-orbit orbit-one" />
          <div className="chat-orbit orbit-two" />
          <section className="chat-card" aria-label="Atendimento Criare IA">
            <div className="chat-head">
              <div className="chat-avatar"><span>✦</span></div>
              <div className="chat-title"><strong>Criare IA</strong><span><i /> Online agora · Atendimento Agência Criare</span></div>
              <button className="restart-button" onClick={restart} aria-label="Reiniciar conversa" title="Reiniciar conversa">↻</button>
            </div>
            <div className="chat-body" aria-live="polite">
              <div className="chat-date">HOJE, AGORA</div>
              {messages.map((message) => (
                <div key={message.id} className={`message-row ${message.role}`}>
                  {message.role === 'ai' && <div className="tiny-avatar">✦</div>}
                  <div className="message-bubble">{message.text}</div>
                </div>
              ))}
              {isTyping && <div className="message-row ai"><div className="tiny-avatar">✦</div><div className="message-bubble typing"><span /><span /><span /></div></div>}
              {showThemes && <div className="theme-picker"><span className="picker-label">ESCOLHA UM UNIVERSO</span><div className="theme-grid">{themeOptions.map((theme) => <button key={theme.value} onClick={() => chooseTheme(theme.value)}>{theme.label}<span>↗</span></button>)}</div></div>}
            </div>
            <div className="chat-actions">
              {quickActions.map((action) => <button key={action.label} onClick={action.onClick}>{action.label}</button>)}
            </div>
            <form className="chat-input" onSubmit={submitText}>
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={placeholder} aria-label={placeholder} />
              <button type="submit" aria-label="Enviar mensagem" disabled={!input.trim() || isTyping}>↗</button>
            </form>
          </section>
          <div className="chat-footnote"><span className="pulse-dot" /> A Criare IA te ajuda a encontrar o começo da sua história.</div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand"><span>AGÊNCIA CRIARE</span><small>Histórias que começam com uma ideia.</small></div>
        <div className="footer-info"><span>AGÊNCIA MATRIZ · JOSUÉ FERREIRA PEREIRA DOS SANTOS</span><span>CNPJ 63.665.794/0001-22</span></div>
        <div className="footer-links"><a href="#termos">Termos de Uso</a><a href="#privacidade">Privacidade</a><a href="#reembolso">Reembolso</a></div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
