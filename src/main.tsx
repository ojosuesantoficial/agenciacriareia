import { FormEvent, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Role = 'ai' | 'user';
type Message = { id: number; role: Role; text: string };
type Theme = { title: string; description: string; image: string };
type Category = { id: string; label: string; themes: Theme[] };
type PackageOption = { id: string; photos: number; price: string; description: string; featured?: boolean };

const WHATSAPP_NUMBER = '5561920091277';
const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const WHATSAPP_QUOTE_URL = whatsappUrl('Olá, estou na Agência Criare. Quero fazer um orçamento.');
const WHATSAPP_PROOF_URL = whatsappUrl('Olá, estou no site Agência Criare. Quero enviar comprovante.');
const WHATSAPP_QUESTION_URL = whatsappUrl('Olá, estou no site Agência Criare. Quero tirar uma dúvida.');
const IMG = 'https://base44.app/api/apps/6ab4217d58387529925fb329/files/mp/public/6ab4217d58387529925fb329/';
const HERO_IMG = 'https://media.base44.com/images/public/user_6ab1c216e96b1f831eae7c95/';

const categories: Category[] = [
  {
    id: 'birthday', label: '🎉 Aniversário Infantil', themes: [
      { title: 'Mesversário 🎂', description: 'Cada mês do seu bebê vira uma cena encantada, com bolo, balões e muito carinho.', image: `${IMG}d3e45a05dbf8249f3c3473cd7ce2c452_image-1797013627859.jpg` },
      { title: 'Aniversário 🎈', description: 'A idade que ele tanto esperou ganha cenário de festa, luzes e muita alegria.', image: `${IMG}205a6922b68cee4efda0f4f2c8d23921_image-1797013633618.jpg` },
      { title: 'Aniversário Encantado 🎉', description: 'Uma celebração colorida para transformar o aniversário em uma lembrança inesquecível.', image: '/catalog/catalog-7.png' },
      { title: 'Natal 🎄', description: 'Um Natal mágico, com árvore iluminada, presentes e o primeiro Natal do seu bebê.', image: `${IMG}0c0db3f70d161f933fb2be2201c45bf9_image-1797013632090.jpg` },
      { title: 'Mesversário Lilás 💜', description: 'Um cenário lilás, delicado e cheio de luz para guardar essa fase.', image: `${IMG}bc7e9ec6ddb7ce9ac514736614e39f29_image-1797013628628.jpg` },
      { title: 'Mesversário Rosa 🎀', description: 'Festa cor-de-rosa, com bolo e balões para celebrar mais um mês.', image: `${IMG}ff8862e14cc312b3bec1fa141ca9c0c9_image-1797013629260.jpg` },
      { title: 'Meu Primeiro Natal 🎁', description: 'O primeiro Natal do bebê registrado como um conto de fadas.', image: `${IMG}74e678506a91db41d37ab22fb7e9b756_image-1797013629827.jpg` },
      { title: 'Natal Encantado ✨', description: 'Gorro do Papai Noel, luzes quentinhas e o clima de festa de Natal.', image: `${IMG}e90ee0906ec39c37ea9b21c96c77397b_image-1797013630477.jpg` },
      { title: 'Meu Primeiro Natal Bebê 🌟', description: 'A carinha do bebê transformada em uma cena de Natal inesquecível.', image: `${IMG}d9f738a6aeaafa8b981d4dc0498b4f2c_image-1797013632667.jpg` },
      { title: 'Mesversário Bebê 🍼', description: 'Bolo, balões e muita fofura para celebrar mais um mês de vida.', image: `${IMG}b5ec8f798d835e910151510533ee1d0a_image-1797013633154.jpg` },
      { title: 'Natal Bebê 🎅', description: 'O bebê em uma cena natalina cheia de ternura e brilho.', image: `${IMG}bb54242b5f507cd19429ec66b3e3c909_image-1797013634091.jpg` },
      { title: 'Natal Tradicional 🎄', description: 'Verde e vermelho, árvore iluminada e o clima clássico do Natal.', image: `${IMG}feb9024e946f3e3d124f4fd40fbf4f09_image-1797013635608.jpg` },
      { title: 'Mesversário Dourado 👑', description: 'Detalhes dourados, luz suave e um cenário elegante.', image: `${IMG}c1e4d2f4821fb7bbe0cd9a8e5b37fdd1_image-1797013636395.jpg` },
      { title: 'Mesversário Luxo 🕯️', description: 'Um ensaio sofisticado, com dourado e muito charme.', image: `${IMG}b608d9e822584089e2c010b6b05c10d2_image-1797013637425.jpg` },
      { title: 'Meu Primeiro Natal Menina 🎀', description: 'Um Natal delicado, com vestido de festa e muita doçura.', image: `${IMG}43c67634da47321cd4d32e4bf01536e4_image-1797013637868.jpg` },
    ],
  },
  {
    id: 'heroes', label: '🦸 Super-Heróis', themes: [
      { title: 'Capitão América 🛡️', description: 'Escudo em mãos e coragem de sobra para viver a aventura ao lado do herói.', image: `${HERO_IMG}d576889a2_1.png/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/d576889a2_1.webp` },
      { title: 'Homem-Aranha 🕷️', description: 'Uma festa no alto dos prédios, entre teias, luzes da cidade e muita emoção.', image: `${HERO_IMG}46bfe4baa_1.png/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/46bfe4baa_1.webp` },
      { title: 'Thor ⚡', description: 'O poder do trovão e uma selfie inesquecível com o Deus do Trovão.', image: `${HERO_IMG}7bd07413a_1.png/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/7bd07413a_1.webp` },
      { title: 'Wolverine 💛', description: 'Garras, coragem e a família inteira no mesmo uniforme de herói.', image: `${HERO_IMG}fb23c15bc_1.png/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/fb23c15bc_1.webp` },
      { title: 'Família Capitão América ⭐', description: 'A família toda unida no mesmo time, pronta para salvar o dia.', image: `${HERO_IMG}61e2b9032_People_posing_in_costumes_20260916121829.jpeg/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/61e2b9032_People_posing_in_costumes_20260916121829.webp` },
      { title: 'Hulk 💚', description: 'Força, alegria e um abraço gigante do herói mais verde de todos.', image: `${HERO_IMG}85eb4db92_People_posing_with_Hulk_20260916122306.jpeg/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/85eb4db92_People_posing_with_Hulk_20260916122306.webp` },
      { title: 'Pequena Sereia 🧜‍♀️', description: 'Uma tarde mágica à beira-mar, entre conchas, ondas e muito brilho.', image: `${HERO_IMG}0fc729dc6_People_posing_with_mermaid_20260916094411.jpeg/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/0fc729dc6_People_posing_with_mermaid_20260916094411.webp` },
      { title: 'Mickey e Minnie 🎀', description: 'Um jardim encantado com a turminha mais querida de todos os tempos.', image: `${HERO_IMG}16768b6b7_People_posing_with_Mickey_Mouse_20260916094616.jpeg/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/16768b6b7_People_posing_with_Mickey_Mouse_20260916094616.webp` },
      { title: 'Homem de Ferro 🦾', description: 'Armadura brilhando e uma festa no topo da cidade ao lado do herói.', image: `${HERO_IMG}fed11fb85_People_wearing_Iron_Man_costumes_20260916121734.jpeg/v1/fill/w_232,h_290,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/fed11fb85_People_wearing_Iron_Man_costumes_20260916121734.webp` },
    ],
  },
  {
    id: 'christmas', label: '🎄 Natal', themes: [
      { title: 'Natal 🎄', description: 'Um Natal mágico, com árvore iluminada, presentes e o primeiro Natal do seu bebê.', image: `${IMG}0c0db3f70d161f933fb2be2201c45bf9_image-1797013632090.jpg` },
      { title: 'Meu Primeiro Natal 🎁', description: 'O primeiro Natal do bebê registrado como um conto de fadas.', image: `${IMG}74e678506a91db41d37ab22fb7e9b756_image-1797013629827.jpg` },
      { title: 'Natal Encantado ✨', description: 'Gorro do Papai Noel, luzes quentinhas e o clima de festa de Natal.', image: `${IMG}e90ee0906ec39c37ea9b21c96c77397b_image-1797013630477.jpg` },
      { title: 'Meu Primeiro Natal Bebê 🌟', description: 'A carinha do bebê transformada em uma cena de Natal inesquecível.', image: `${IMG}d9f738a6aeaafa8b981d4dc0498b4f2c_image-1797013632667.jpg` },
      { title: 'Natal Bebê 🎅', description: 'O bebê em uma cena natalina cheia de ternura e brilho.', image: `${IMG}bb54242b5f507cd19429ec66b3e3c909_image-1797013634091.jpg` },
      { title: 'Natal Tradicional 🎄', description: 'Verde e vermelho, árvore iluminada e o clima clássico do Natal.', image: `${IMG}feb9024e946f3e3d124f4fd40fbf4f09_image-1797013635608.jpg` },
      { title: 'Natal do Menino 🎅', description: 'Um ensaio natalino cheio de carinho, presentes e magia para guardar para sempre.', image: '/catalog/catalog-12313123.png' },
      { title: 'Natal da Menina 🎄', description: 'Uma cena encantadora de Natal com luzes, árvore e muita delicadeza.', image: '/catalog/catalog-3.png' },
      { title: 'Meu Primeiro Natal Especial 🎁', description: 'O primeiro Natal registrado em uma imagem doce e inesquecível.', image: '/catalog/catalog-menino.png' },
      { title: 'Meu Primeiro Natal Menina 🎀', description: 'Um Natal delicado, com vestido de festa e muita doçura.', image: `${IMG}43c67634da47321cd4d32e4bf01536e4_image-1797013637868.jpg` },
    ],
  },
  {
    id: 'months', label: '🎂 Mesversário', themes: [
      { title: 'Mesversário 🎂', description: 'Cada mês do seu bebê vira uma cena encantada, com bolo, balões e muito carinho.', image: `${IMG}d3e45a05dbf8249f3c3473cd7ce2c452_image-1797013627859.jpg` },
      { title: 'Mesversário Lilás 💜', description: 'Um cenário lilás, delicado e cheio de luz para guardar essa fase.', image: `${IMG}bc7e9ec6ddb7ce9ac514736614e39f29_image-1797013628628.jpg` },
      { title: 'Mesversário Rosa 🎀', description: 'Festa cor-de-rosa, com bolo e balões para celebrar mais um mês.', image: `${IMG}ff8862e14cc312b3bec1fa141ca9c0c9_image-1797013629260.jpg` },
      { title: 'Mesversário Bebê 🍼', description: 'Bolo, balões e muita fofura para celebrar mais um mês de vida.', image: `${IMG}b5ec8f798d835e910151510533ee1d0a_image-1797013633154.jpg` },
      { title: 'Mesversário Dourado 👑', description: 'Detalhes dourados, luz suave e um cenário elegante.', image: `${IMG}c1e4d2f4821fb7bbe0cd9a8e5b37fdd1_image-1797013636395.jpg` },
      { title: 'Mesversário Luxo 🕯️', description: 'Um ensaio sofisticado, com dourado e muito charme.', image: `${IMG}b608d9e822584089e2c010b6b05c10d2_image-1797013637425.jpg` },
      { title: 'Mesversário Menina 🎀', description: 'Um cenário delicado e cor-de-rosa para celebrar mais um mês de vida.', image: '/catalog/catalog-menina.png' },
    ],
  },
];

const starterMessages: Message[] = [
  { id: 1, role: 'ai', text: 'Oi! 👋✨ Eu sou a Criare IA.' },
  { id: 2, role: 'ai', text: 'Me conta uma coisa...' },
  { id: 3, role: 'ai', text: 'Qual é o personagem ou universo que faz os olhos do seu pequeno brilharem? 🥰' },
];

const themeDisplayName = (theme: Theme) => theme.title.replace(/\s[^\p{L}\p{N}].*$/u, '');

const packageOptions: PackageOption[] = [
  { id: '4', photos: 4, price: 'R$ 17,90', description: 'Uma seleção especial para guardar esse momento. ❤️' },
  { id: '10', photos: 10, price: 'R$ 29,90', description: 'Mais cenas, mais aventuras e mais lembranças. ✨', featured: true },
  { id: '20', photos: 20, price: 'R$ 49,90', description: 'Para transformar a festa em uma verdadeira coleção de aventuras. 🦸' },
];

const PIX_CNPJ = '63.665.794/0001-22';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [showCatalog, setShowCatalog] = useState(false);
  const [hasCatalogHistory, setHasCatalogHistory] = useState(false);
  const [activeCategory, setActiveCategory] = useState('birthday');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PackageOption | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);
  const [quickActionSet, setQuickActionSet] = useState<'initial' | 'faq' | 'postHow' | 'postFaq' | 'payment' | 'photo'>('initial');
  const [showPackagesStandalone, setShowPackagesStandalone] = useState(false);
  const [hasPackageHistory, setHasPackageHistory] = useState(false);
  const [packageAfterMessageId, setPackageAfterMessageId] = useState<number | null>(null);
  const [catalogAfterMessageId, setCatalogAfterMessageId] = useState<number | null>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const activeThemes = categories.find((category) => category.id === activeCategory)?.themes ?? [];

  useEffect(() => {
    const body = chatBodyRef.current;
    if (!body) return;
    window.requestAnimationFrame(() => {
      body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
    });
  }, [messages, isTyping, showCatalog, selectedTheme, selectedPackage, showPayment, pixCopied]);

  const delayedReply = (next: Message[], after?: () => void) => {
    setIsTyping(true);
    const deliver = (index: number) => {
      if (index >= next.length) {
        setIsTyping(false);
        after?.();
        return;
      }
      setMessages((current) => [...current, next[index]]);
      if (index + 1 < next.length) {
        setIsTyping(true);
        const typingDelay = 2000;
        window.setTimeout(() => deliver(index + 1), typingDelay);
      } else {
        setIsTyping(false);
        after?.();
      }
    };
    const firstTypingDelay = next.length ? 2000 : 420;
    window.setTimeout(() => deliver(0), firstTypingDelay);
  };

  useEffect(() => {
    delayedReply(starterMessages);
  }, []);

  const sendMessage = (event?: FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text }]);
    setInput('');
    delayedReply([
      { id: Date.now() + 1, role: 'ai', text: 'Ahhh, então já consigo imaginar a carinha dele vendo uma foto assim. 😍🎀' },
      { id: Date.now() + 2, role: 'ai', text: 'Agora imagina ele aparecendo em uma cena de aventura, como se tivesse acabado de entrar nesse universo...' },
      { id: Date.now() + 3, role: 'ai', text: 'Quer ver os temas que podemos criar?' },
    ], () => setQuickActionSet('postFaq'));
  };

  const showThemeList = () => {
    const baseId = Date.now();
    setMessages((current) => [...current,
      { id: baseId, role: 'user', text: '🦸 Ver os temas' },
      { id: baseId + 1, role: 'ai', text: 'Agora vem a parte divertida. 😍' },
      { id: baseId + 2, role: 'ai', text: 'Escolha uma categoria e deslize para ver os temas que mais combinam com a festa:' },
    ]);
    setQuickActionSet('initial');
    setShowCatalog(false);
    delayedReply([], () => { setCatalogAfterMessageId(baseId + 2); setHasCatalogHistory(true); setShowCatalog(true); });
  };

  const chooseTheme = (theme: Theme) => {
    setSelectedTheme(theme);
    setQuickActionSet('initial');
    const baseId = Date.now();
    const selectedThemeName = themeDisplayName(theme);
    setMessages((current) => [...current, { id: baseId, role: 'user', text: `🦸 Quero o tema ${selectedThemeName}` }]);
    delayedReply([
      { id: baseId + 1, role: 'ai', text: 'Aí sim! 😍' },
      { id: baseId + 2, role: 'ai', text: `Você escolheu o tema ${selectedThemeName}.` },
    ], () => setPackageAfterMessageId(baseId + 2));
  };

  const choosePackage = (option: PackageOption) => {
    setSelectedPackage(option);
    setHasPackageHistory(true);
    setQuickActionSet('payment');
    if (!selectedTheme) {
      setSelectedPackage(null);
      setShowPackagesStandalone(false);
      setMessages((current) => [...current, { id: Date.now(), role: 'user', text: `📸 ${option.photos ? `Quero ${option.photos} fotos` : 'Quero personalizar'}` }]);
      delayedReply([
        { id: Date.now() + 1, role: 'ai', text: 'Ótima escolha! ✨' },
        { id: Date.now() + 2, role: 'ai', text: 'Agora me conta: qual dessas aventuras você consegue imaginar seu pequeno vivendo?' },
      ], () => { setHasCatalogHistory(true); setShowCatalog(true); });
      return;
    }
    const baseId = Date.now();
    setMessages((current) => [...current, { id: baseId, role: 'user', text: `📸 Quero ${option.photos} fotos` }]);
    setShowPayment(false);
    setPhotoUploaded(false);
    setPixCopied(false);
    delayedReply([
      { id: baseId + 1, role: 'ai', text: 'Perfeito! ❤️' },
      { id: baseId + 2, role: 'ai', text: 'Agora falta só uma coisa para começarmos a transformar esse momento em fotos incríveis...' },
      { id: baseId + 3, role: 'ai', text: 'A foto da criança. 🥰' },
    ], () => setQuickActionSet('photo'));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !selectedPackage) return;
    const baseId = Date.now();
    setPhotoUploaded(true);
    setQuickActionSet('payment');
    setMessages((current) => [...current, { id: baseId, role: 'user', text: `📸 Foto enviada: ${file.name}` }]);
    delayedReply([
      { id: baseId + 1, role: 'ai', text: 'Perfeito! 🥰' },
      { id: baseId + 2, role: 'ai', text: 'Recebi a foto da criança. Agora vamos confirmar seu pedido. ❤️' },
      { id: baseId + 3, role: 'ai', text: 'Assim que realizar o pagamento, envie o comprovante aqui para continuarmos. ❤️' },
      { id: baseId + 4, role: 'ai', text: `Para confirmar seu pedido, faça o PIX no valor de ${selectedPackage.price}.` },
    ], () => setShowPayment(true));
  };

  const copyPix = async () => {
    try { await navigator.clipboard.writeText(PIX_CNPJ); } catch { /* fallback visual para navegadores sem clipboard */ }
    setPixCopied(true);
    setQuickActionSet('payment');
  };

  const sendProof = () => window.open(WHATSAPP_PROOF_URL, '_blank', 'noopener,noreferrer');

  const sendQuestion = () => window.open(WHATSAPP_QUESTION_URL, '_blank', 'noopener,noreferrer');

  const showHow = () => {
    setQuickActionSet('postHow');
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: '📸 Quero saber como funciona' }]);
    delayedReply([{ id: Date.now() + 1, role: 'ai', text: 'É simples! Você escolhe o tema, escolhe seu pacote, envia uma foto da criança e nós criamos as imagens com inteligência artificial, colocando a criança em cenas incríveis relacionadas ao tema escolhido. ✨' }]);
  };

  const showQuestion = () => {
    setQuickActionSet('faq');
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: '💬 Tenho uma dúvida' }]);
    delayedReply([
      { id: Date.now() + 1, role: 'ai', text: 'Claro! Pode perguntar. 😊' },
      { id: Date.now() + 2, role: 'ai', text: 'Separei as dúvidas mais comuns por aqui:' },
    ]);
  };

  const answerFaq = (question: string, answer: string) => {
    setQuickActionSet('postFaq');
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: question }]);
    delayedReply([{ id: Date.now() + 1, role: 'ai', text: answer }]);
  };
  const showPrices = () => {
    const baseId = Date.now();
    setQuickActionSet('postFaq');
    setMessages((current) => [...current, { id: baseId, role: 'user', text: 'Quanto custa?' }]);
    delayedReply([
      { id: baseId + 1, role: 'ai', text: 'Temos pacotes para todos os tamanhos de aventura, todos pensados com muito carinho. ❤️' },
      { id: baseId + 2, role: 'ai', text: 'Quantas aventuras você quer guardar desse dia?' },
    ], () => { setPackageAfterMessageId(baseId + 2); setShowPackagesStandalone(true); });
  };

  const showThemesFromAction = () => {
    const baseId = Date.now();
    setMessages((current) => [...current,
      { id: baseId, role: 'user', text: '✨ Ver temas' },
      { id: baseId + 1, role: 'ai', text: 'Agora vem a parte divertida. 😍' },
      { id: baseId + 2, role: 'ai', text: 'Escolha uma categoria e deslize para ver os temas que mais combinam com a festa:' },
    ]);
    setQuickActionSet('initial');
    setShowCatalog(false);
    delayedReply([], () => { setCatalogAfterMessageId(baseId + 2); setHasCatalogHistory(true); setShowCatalog(true); });
  };

  const restart = () => {
    setMessages([]);
    setInput('');
    setShowCatalog(false);
    setHasCatalogHistory(false);
    setCatalogAfterMessageId(null);
    setActiveCategory('birthday');
    setIsTyping(false);
    setSelectedTheme(null);
    setSelectedPackage(null);
    setShowPayment(false);
    setPixCopied(false);
    setPhotoUploaded(false);
    setShowPackagesStandalone(false);
    setHasPackageHistory(false);
    setPackageAfterMessageId(null);
    setQuickActionSet('initial');
    delayedReply(starterMessages);
  };

  return (
    <main className="site-shell">
      <div className="blob blob-purple" /><div className="blob blob-coral" /><div className="blob blob-blue" />
      <div className="balloon-field" aria-hidden="true"><span className="balloon balloon-purple" /><span className="balloon balloon-blue" /><span className="balloon balloon-yellow" /><span className="balloon balloon-pink" /><span className="balloon balloon-green" /><span className="balloon balloon-orange" /><span className="balloon balloon-cyan" /><span className="balloon balloon-purple balloon-second" /><span className="balloon balloon-blue balloon-second" /><span className="balloon balloon-yellow balloon-second" /><span className="balloon balloon-pink balloon-second" /><span className="balloon balloon-green balloon-second" /><span className="balloon balloon-orange balloon-second" /><span className="balloon balloon-cyan balloon-second" /></div>
      <section className="hero" id="top">
        <div className="hero-copy"><div className="brand-pill">✧ <span>AGÊNCIA CRIARE</span></div><h1><span className="headline-first-line">E o aniversário do seu</span><span className="headline-second-line">filho <span>está chegando?</span></span></h1><p className="hero-lead">Transforme seus momentos simples em uma <span>história real.</span></p><p className="hero-description">Ensaios temáticos criados com inteligência artificial: seu filho dentro do universo que ele mais ama, sem sair de casa.</p><div className="hero-actions"><a className="primary-cta" href={WHATSAPP_QUOTE_URL} target="_blank" rel="noreferrer"><span>✨ Quero criar essa aventura</span><b>↗</b></a></div></div>
        <div className="chat-column"><section className="chat-card" aria-label="Atendimento Criare IA"><div className="chat-head"><div className="chat-avatar">✦</div><div className="chat-title"><strong>Criare IA</strong><span><i /> Online agora&nbsp;&nbsp; Atendimento Agência Criare</span></div><button className="restart-button" onClick={restart} aria-label="Reiniciar conversa">↻</button></div><div className="chat-body" ref={chatBodyRef} aria-live="polite">{messages.map((message) => <div key={message.id} className={`message-row ${message.role}`}><div className="message-bubble">{message.text}</div>{hasCatalogHistory && message.id === catalogAfterMessageId && <div className="catalog"><div className="category-tabs">{categories.map((category) => <button className={activeCategory === category.id ? 'active' : ''} key={category.id} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}</div><div className="theme-carousel">{activeThemes.map((theme) => <article className={`theme-card ${selectedTheme?.title === theme.title ? 'chosen' : ''}`} key={theme.title}><img src={theme.image} alt={theme.title} /><div className="theme-copy"><h3>{theme.title}</h3><p>{theme.description}</p><button onClick={() => chooseTheme(theme)}>{selectedTheme?.title === theme.title ? '✓ Tema escolhido' : '🦸 Quero esse tema'}</button></div></article>)}</div><div className="carousel-hint">‹ <span>deslize para ver mais temas</span> ›</div></div>}{(hasPackageHistory || (!isTyping && (selectedTheme || showPackagesStandalone))) && message.id === packageAfterMessageId && <div className="package-flow"><div className="package-grid">{packageOptions.map((option) => <article className={`package-card ${option.featured ? 'featured' : ''} ${selectedPackage?.id === option.id ? 'chosen' : ''}`} key={option.id}>{option.featured && <span className="package-badge">Mais escolhido</span>}<strong>{option.photos}</strong><small>fotos</small><b>{option.price}</b><p>{option.description}</p><button onClick={() => choosePackage(option)}>{selectedPackage?.id === option.id ? '✓ Escolhido' : `Quero ${option.photos} fotos`}</button></article>)}</div><button className="custom-package" onClick={() => showQuestion()}>🛠️ Quero personalizar</button></div>}</div>)}{isTyping && <div className="message-row ai"><div className="message-bubble typing"><span /><span /><span /></div></div>}{showPayment && selectedPackage && !isTyping && <div className="payment-flow"><div className="payment-card"><div className="payment-label">PIX — CNPJ <strong>{selectedPackage.price}</strong></div><b className="payment-cnpj">{PIX_CNPJ}</b><small>Titular: Josué Ferreira Pereira dos Santos</small><button onClick={copyPix}>{pixCopied ? 'PIX copiado! ✅' : '▣ Copiar PIX'}</button></div>{pixCopied && quickActionSet === 'payment' && <><div className="quick-actions payment-actions"><button onClick={sendProof}>📎 Enviar comprovante</button><button onClick={sendQuestion}>💬 Tenho uma dúvida</button></div></>}</div>}{!isTyping && selectedPackage && quickActionSet === 'photo' && !photoUploaded && <div className="quick-actions photo-actions"><button onClick={() => photoInputRef.current?.click()}>📸 Enviar foto da criança</button><input ref={photoInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} hidden /></div>}{!isTyping && !showCatalog && !selectedTheme && !selectedPackage && !showPackagesStandalone && quickActionSet === 'initial' && <div className="quick-actions"><button onClick={showThemeList}>🦸 Ver os temas</button><button onClick={showHow}>📸 Quero saber como funciona</button><button onClick={sendQuestion}>💬 Tenho uma dúvida</button></div>}
{!isTyping && !showCatalog && !selectedTheme && !selectedPackage && !showPackagesStandalone && quickActionSet === 'postFaq' && <div className="quick-actions"><button onClick={showThemesFromAction}>✨ Ver temas</button></div>}
{!isTyping && !showCatalog && !selectedTheme && !selectedPackage && !showPackagesStandalone && quickActionSet === 'postHow' && <div className="quick-actions"><button onClick={showThemesFromAction}>✨ Ver temas</button><button onClick={sendQuestion}>💬 Tenho outra dúvida</button></div>}
{!isTyping && !showCatalog && !selectedTheme && !selectedPackage && !showPackagesStandalone && quickActionSet === 'faq' && <div className="quick-actions faq-actions"><button onClick={() => answerFaq('Como funciona?', 'É simples! Você escolhe o tema, escolhe seu pacote, envia uma foto da criança e nós criamos as imagens com inteligência artificial, colocando a criança em cenas incríveis relacionadas ao tema escolhido. ✨')}>Como funciona?</button><button onClick={() => answerFaq('Precisa ser foto profissional?', 'Não! 😊 Uma foto nítida, com o rosto visível e boa iluminação já pode funcionar muito bem.')}>Precisa ser foto profissional?</button><button onClick={() => answerFaq('Posso escolher o personagem?', 'Sim! ❤️ Você pode escolher entre os temas disponíveis no nosso catálogo.')}>Posso escolher o personagem?</button><button onClick={showPrices}>Quanto custa?</button><button onClick={() => answerFaq('Qual é o PIX?', `PIX — CNPJ: ${PIX_CNPJ}`)}>Qual é o PIX?</button><button onClick={() => answerFaq('Posso fazer mais de um tema?', 'Cada pedido é feito com um tema. 😊 Se quiser outro universo, é só fazer um novo pedido aqui mesmo na conversa. ❤️')}>Posso fazer mais de um tema?</button><button onClick={() => { setMessages((current) => [...current, { id: Date.now(), role: 'user', text: 'Falar com uma pessoa' }]); delayedReply([{ id: Date.now() + 1, role: 'ai', text: 'Claro! ❤️ Vou te encaminhar para nossa equipe continuar seu atendimento.' }]); window.open(WHATSAPP_QUESTION_URL, '_blank', 'noopener,noreferrer'); }}>Falar com uma pessoa</button></div>}</div><form className="chat-input" onSubmit={sendMessage}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Escreva sua mensagem..." aria-label="Escreva sua mensagem" /><button type="submit" aria-label="Enviar" disabled={!input.trim() || isTyping}>➤</button></form></section></div>
      </section>
      <footer className="footer"><div><strong>Agência Criare</strong><span>Agência Matriz: Josué Ferreira Pereira dos Santos</span><span>CNPJ: 63.665.794/0001-22</span></div><div className="footer-right"><a href="#top">agenciacriare.online</a><nav><a href="#termos">Termos de Uso</a><a href="#privacidade">Política de Privacidade</a><a href="#reembolso">Política de Reembolso</a></nav><small>© 2026 Agência Criare. Todos os direitos reservados.</small></div></footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
