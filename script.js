// O usuário prefere menos movimento? (configuração do sistema dele)
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// O aparelho tem mouse de verdade? (no celular não faz sentido o efeito 3D de mouse)
const temMouse = window.matchMedia("(hover: hover)").matches;

// Cor das partículas do fundo (vem do CSS). Fica aqui no topo porque o tema usa antes do canvas ser criado.
let corRGB = "167, 139, 250";

// ===== 1) Ano automático no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();

// ===== 2) Tema claro/escuro =====
const botaoTema = document.getElementById("botao-tema");
const raiz = document.documentElement; // a tag <html>

let temaSalvo = "escuro";
try { temaSalvo = localStorage.getItem("tema") || "escuro"; } catch (erro) {}
aplicarTema(temaSalvo);

botaoTema.addEventListener("click", () => {
  const novoTema = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  aplicarTema(novoTema);
  try { localStorage.setItem("tema", novoTema); } catch (erro) {}
});

function aplicarTema(tema) {
  raiz.dataset.tema = tema;      // o CSS reage ao data-tema
  lerCorDasParticulas();          // o canvas também precisa da cor nova
}

// ===== 3) Efeito de digitação no hero =====
const frases = [
  "retomando Análise e Desenvolvimento de Sistemas",
  "estudando Java, Spring e SQL",
  "com experiência em rotinas administrativas",
];
const alvoDigitado = document.getElementById("digitado");
let fraseAtual = 0;
let letraAtual = 0;
let apagando = false;

function digitar() {
  const frase = frases[fraseAtual];
  alvoDigitado.textContent = frase.slice(0, letraAtual); // slice(0, n) pega as n primeiras letras

  let espera = apagando ? 35 : 70;

  if (!apagando && letraAtual === frase.length) {
    apagando = true;  // terminou de escrever: espera e começa a apagar
    espera = 1600;
  } else if (apagando && letraAtual === 0) {
    apagando = false; // terminou de apagar: próxima frase
    fraseAtual = (fraseAtual + 1) % frases.length;
    espera = 400;
  } else {
    letraAtual += apagando ? -1 : 1;
  }
  setTimeout(digitar, espera);
}

if (menosMovimento) {
  alvoDigitado.textContent = frases[0];
} else {
  digitar();
}

// ===== 4) Elementos aparecem ao rolar a página (com atraso escalonado) =====
// Em grupos (cartões, passos, números), cada item espera um pouquinho mais que o anterior.
document.querySelectorAll(".grade-cartoes, .trilha, .stats").forEach((grupo) => {
  grupo.querySelectorAll(".revelar").forEach((el, i) => {
    el.style.setProperty("--atraso", `${i * 0.12}s`);
  });
});

// IntersectionObserver avisa quando um elemento entra na tela
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      const el = entrada.target;
      el.classList.add("visivel");
      observador.unobserve(el); // anima só uma vez
      // depois da entrada, tira o atraso para o efeito de hover não ficar "preguiçoso"
      setTimeout(() => el.style.removeProperty("--atraso"), 1500);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// ===== 4.1) Barra de progresso + cabeçalho que some ao rolar para baixo =====
const topo = document.querySelector(".topo");
const barraProgresso = document.getElementById("progresso");
let ultimoScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const atual = window.scrollY;

  // progresso = quanto já rolou / quanto dá para rolar (de 0 a 1)
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barraProgresso.style.transform = `scaleX(${total > 0 ? atual / total : 0})`;

  // cabeçalho: ignora movimentos mínimos; esconde só depois de 80px
  if (Math.abs(atual - ultimoScroll) < 6) return;
  const descendo = atual > ultimoScroll;
  topo.classList.toggle("escondido", descendo && atual > 80);
  ultimoScroll = atual;
}, { passive: true });

// ===== 4.2) Menu: destaca a seção que está na tela =====
const linksMenu = document.querySelectorAll("nav a");
const secoes = document.querySelectorAll("section[id]");

const observadorMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      linksMenu.forEach((link) => {
        link.classList.toggle("ativo", link.getAttribute("href") === `#${entrada.target.id}`);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" }); // "linha de leitura" perto do meio da tela

secoes.forEach((secao) => observadorMenu.observe(secao));

// ===== 4.3) Contadores que sobem até o número final =====
document.querySelectorAll(".num").forEach((num) => {
  const alvo = Number(num.dataset.alvo);

  const observadorNum = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    observadorNum.disconnect();

    if (menosMovimento) { num.textContent = alvo; return; }

    const duracao = 1200; // milissegundos
    const inicio = performance.now();
    function passo(agora) {
      const progresso = Math.min((agora - inicio) / duracao, 1);
      num.textContent = Math.round(alvo * progresso);
      if (progresso < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }, { threshold: 0.6 });

  observadorNum.observe(num);
});

// ===== 4.4) Faixa de tecnologias: duplica a lista para o loop emendar =====
const trilho = document.getElementById("trilho");
if (trilho && !menosMovimento) {
  trilho.innerHTML += trilho.innerHTML; // a segunda cópia faz o movimento parecer infinito
}

// ===== 4.5) Painel do hero inclinando em 3D com o mouse =====
const palco = document.querySelector(".hero-visual");
const cartao3d = document.getElementById("cartao3d");

if (palco && cartao3d && temMouse && !menosMovimento) {
  palco.addEventListener("mousemove", (evento) => {
    const caixa = palco.getBoundingClientRect();
    // x e y vão de -0.5 a 0.5 (0 = centro do painel)
    const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
    const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
    cartao3d.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
  });
  palco.addEventListener("mouseleave", () => {
    cartao3d.style.transform = ""; // volta à posição de descanso do CSS
  });
}

// ===== 4.6) Botões "magnéticos": seguem um pouquinho o cursor =====
if (temMouse && !menosMovimento) {
  document.querySelectorAll(".botao").forEach((botao) => {
    botao.addEventListener("mousemove", (evento) => {
      const caixa = botao.getBoundingClientRect();
      const x = evento.clientX - caixa.left - caixa.width / 2;
      const y = evento.clientY - caixa.top - caixa.height / 2;
      botao.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px)`;
    });
    botao.addEventListener("mouseleave", () => { botao.style.transform = ""; });
  });
}

// ===== 5) Brilho que segue o mouse =====
window.addEventListener("mousemove", (evento) => {
  raiz.style.setProperty("--mx", evento.clientX + "px");
  raiz.style.setProperty("--my", evento.clientY + "px");
});

// ===== 6) Fundo animado: pontos conectados (canvas) =====
const canvas = document.getElementById("fundo");
const ctx = canvas.getContext("2d");
let largura = 0;
let altura = 0;
let particulas = [];

function lerCorDasParticulas() {
  corRGB = getComputedStyle(raiz).getPropertyValue("--particula").trim() || corRGB;
}

function ajustarTela() {
  largura = canvas.width = window.innerWidth;
  altura = canvas.height = window.innerHeight;
  // quantidade proporcional ao tamanho da tela (máx. 70) para não pesar no celular
  const quantidade = Math.min(70, Math.floor((largura * altura) / 20000));
  particulas = Array.from({ length: quantidade }, () => ({
    x: Math.random() * largura,
    y: Math.random() * altura,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
  }));
}

function desenhar() {
  ctx.clearRect(0, 0, largura, altura);

  particulas.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = largura;
    if (p.x > largura) p.x = 0;
    if (p.y < 0) p.y = altura;
    if (p.y > altura) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${corRGB}, 0.9)`;
    ctx.fill();

    // liga com os pontos próximos (quanto mais perto, mais forte a linha)
    for (let j = i + 1; j < particulas.length; j++) {
      const q = particulas[j];
      const distancia = Math.hypot(p.x - q.x, p.y - q.y);
      if (distancia < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(${corRGB}, ${0.35 * (1 - distancia / 130)})`;
        ctx.stroke();
      }
    }
  });

  if (!menosMovimento) requestAnimationFrame(desenhar);
}

lerCorDasParticulas();
ajustarTela();
desenhar();
window.addEventListener("resize", () => { ajustarTela(); if (menosMovimento) desenhar(); });
