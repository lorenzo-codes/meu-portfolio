// O usuário prefere menos movimento? (configuração do sistema dele)
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  // slice(0, n) pega só as n primeiras letras da frase
  alvoDigitado.textContent = frase.slice(0, letraAtual);

  let espera = apagando ? 35 : 70;

  if (!apagando && letraAtual === frase.length) {
    apagando = true;  // terminou de escrever: espera um pouco e começa a apagar
    espera = 1600;
  } else if (apagando && letraAtual === 0) {
    apagando = false; // terminou de apagar: vai para a próxima frase
    fraseAtual = (fraseAtual + 1) % frases.length;
    espera = 400;
  } else {
    letraAtual += apagando ? -1 : 1;
  }
  setTimeout(digitar, espera);
}

if (menosMovimento) {
  alvoDigitado.textContent = frases[0]; // sem animação: mostra só a primeira frase
} else {
  digitar();
}

// ===== 4) Elementos aparecem ao rolar a página =====
// IntersectionObserver avisa quando um elemento entra na tela
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target); // anima só uma vez
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// ===== 4.1) Cabeçalho: some ao rolar para baixo e volta ao rolar para cima =====
const topo = document.querySelector(".topo");
let ultimoScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const atual = window.scrollY;
  if (Math.abs(atual - ultimoScroll) < 6) return; // ignora movimentos mínimos
  const descendo = atual > ultimoScroll;
  // esconde só depois de passar de 80px, para não sumir no topo da página
  topo.classList.toggle("escondido", descendo && atual > 80);
  ultimoScroll = atual;
}, { passive: true });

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
  // pega o valor de --particula que está no CSS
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
    // move e "dá a volta" quando sai da tela
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = largura;
    if (p.x > largura) p.x = 0;
    if (p.y < 0) p.y = altura;
    if (p.y > altura) p.y = 0;

    // desenha o ponto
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

  if (!menosMovimento) requestAnimationFrame(desenhar); // repete a cada quadro
}

lerCorDasParticulas();
ajustarTela();
desenhar();
window.addEventListener("resize", () => { ajustarTela(); if (menosMovimento) desenhar(); });
