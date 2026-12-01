const rotas = [
  { nome: "Bosque Maia", categoria: "parque", local: "Centro, Guarulhos", detalhe: "Pista de 3 km para caminhada e corrida, ideal para rodagens leves e para quem está começando." },
  { nome: "Parque Estadual da Cantareira", categoria: "trilha", local: "Guarulhos", detalhe: "Trilhas em meio à Mata Atlântica para variar o terreno. Confira as regras e os horários de visita antes de ir." },
  { nome: "Lago dos Patos", categoria: "parque", local: "Guarulhos", detalhe: "Parque com pista de caminhada e corrida, boa opção para treinar em um ambiente mais tranquilo." },
  { nome: "Parque da Saúde", categoria: "parque", local: "Guarulhos", detalhe: "Parque com pista para caminhada e corrida, próximo de áreas residenciais." }
];

const eventos = [
  { nome: "Treino coletivo de domingo", categoria: "treino", data: "2027-01-10", local: "Bosque Maia", distancia: "5 a 8 km" },
  { nome: "Treino de intervalados", categoria: "treino", data: "2027-01-24", local: "Lago dos Patos", distancia: "6 km" },
  { nome: "Corrida do Clube", categoria: "prova", data: "2027-02-07", local: "Bosque Maia", distancia: "5 km" },
  { nome: "Treino de trilha", categoria: "treino", data: "2027-02-21", local: "Parque Estadual da Cantareira", distancia: "8 km" },
  { nome: "Desafio de 10 km", categoria: "prova", data: "2027-03-14", local: "Bosque Maia", distancia: "10 km" }
];

const formatarData = (texto) => new Date(`${texto}T12:00:00`).toLocaleDateString("pt-BR", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});

function alternarMenu() {
  const aberto = document.querySelector("#navegacao").classList.toggle("aberto");
  document.querySelector("#menu").setAttribute("aria-expanded", aberto);
}

function preencherRodape() {
  document.querySelector("#ano").textContent = new Date().getFullYear();
  document.querySelector("#modificacao").textContent = document.lastModified;
}

function mostrarRotas(categoria) {
  const saida = document.querySelector("#rotas");
  const limite = Number(saida.dataset.limite) || rotas.length;
  const lista = rotas.filter((rota) => categoria === "todas" || rota.categoria === categoria).slice(0, limite);
  saida.innerHTML = lista.map((rota) => `
    <article class="cartao">
      <img src="imagens/${rota.categoria}.svg" alt="" width="64" height="64" loading="lazy">
      <h3>${rota.nome}</h3>
      <p><strong>${rota.local}</strong></p>
      <p>${rota.detalhe}</p>
    </article>`).join("");
}

function mostrarEventos(categoria) {
  const saida = document.querySelector("#eventos");
  const limite = Number(saida.dataset.limite) || eventos.length;
  const lista = eventos
    .filter((evento) => new Date(`${evento.data}T23:59:59`) >= new Date())
    .filter((evento) => categoria === "todos" || evento.categoria === categoria)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(0, limite);
  saida.innerHTML = lista.length
    ? lista.map((evento) => `
    <article class="cartao">
      <h3>${evento.nome}</h3>
      <p>${evento.categoria === "prova" ? "Prova do clube" : "Treino coletivo"}</p>
      <p><time datetime="${evento.data}">${formatarData(evento.data)}</time></p>
      <p>${evento.local}, ${evento.distancia}</p>
    </article>`).join("")
    : `<p>Nenhum evento agendado no momento. Volte em breve.</p>`;
}

function filtrar(evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;
  const grupo = evento.currentTarget;
  grupo.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", item === botao));
  const mostrar = grupo.dataset.alvo === "rotas" ? mostrarRotas : mostrarEventos;
  mostrar(botao.dataset.categoria);
}

function enviarInscricao(evento) {
  evento.preventDefault();
  const formulario = evento.target;
  const dados = new FormData(formulario);
  const dias = dados.getAll("dias");
  const total = Number(localStorage.getItem("inscricoes") ?? 0) + 1;
  localStorage.setItem("inscricoes", total);
  const treinos = dias.length ? dias.join(", ") : "sem dias definidos";
  document.querySelector("#retorno").textContent = `Bem-vindo(a) ao clube, ${dados.get("nome")}! Nível ${dados.get("nivel")}, distância de ${dados.get("distancia")} e treinos: ${treinos}. Inscrição número ${total} neste navegador.`;
  formulario.reset();
}

preencherRodape();
document.querySelector("#menu").addEventListener("click", alternarMenu);

if (document.querySelector("#rotas")) {
  mostrarRotas("todas");
}
if (document.querySelector("#eventos")) {
  mostrarEventos("todos");
}
document.querySelectorAll(".filtros").forEach((grupo) => grupo.addEventListener("click", filtrar));

if (document.querySelector("#inscricao")) {
  document.querySelector("#inscricao").addEventListener("submit", enviarInscricao);
}