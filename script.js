// ===== Seleção de elementos =====
// Seleciona todos os itens do menu de navegação
const navItems = document.querySelectorAll('.nav-item');
// Seleciona o botão do menu mobile 
const mobileBtn = document.querySelector('.mobile-btn');
// Seleciona a lista de navegação
const navList = document.querySelector('.nav-list');
// Seleciona o header da página
const header = document.querySelector('header');

// ===== Menu Mobile =====
// Adiciona um evento de clique ao botão mobile
mobileBtn.addEventListener('click', () => {
  // Alterna a classe 'active' na lista de navegação para mostrar/ocultar o menu no mobile
  navList.classList.toggle('active');
});

// ===== Ativar item do menu =====
// Para cada item do menu de navegação
navItems.forEach(item => {
  // Adiciona um evento de clique
  item.addEventListener('click', () => {
    // Remove a classe 'active' de todos os itens
    navItems.forEach(el => el.classList.remove('active'));
    // Adiciona a classe 'active' apenas ao item clicado
    item.classList.add('active');
  });
});

// ===== Efeito ao rolar a página =====
// Adiciona um evento ao rolar a página
window.addEventListener('scroll', () => {
  // Calcula a posição do scroll em relação ao topo do header
  const scrollPosition = window.scrollY - header.offsetHeight;

  if (scrollPosition <= 0) {
    // Remove a sombra do header quando está no topo
    header.style.boxShadow = 'none';
  } else {
    // Adiciona uma sombra ao header quando a página é rolada
    header.style.boxShadow = '5px 1px 5px rgba(0, 0, 0, 0.1)';
  }
});

// ===== ScrollReveal Animations =====
// Usa a biblioteca ScrollReveal para animar as sections ao aparecerem na tela
ScrollReveal().reveal('section', {
  duration: 2000,      // Duração da animação em milissegundos
  origin: 'left',      // Origem da animação (da esquerda)
  distance: '20%',     // Distância que o elemento se move durante a animação
});