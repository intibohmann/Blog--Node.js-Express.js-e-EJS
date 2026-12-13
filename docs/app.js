// Telas da demo (lista, ver, criar, editar, excluir) com roteamento por hash.
// Todo texto do usuário entra via textContent/value — nunca via innerHTML.
import { createStore } from './store.js';

const store = createStore(window.localStorage);
const app = document.getElementById('app');

function el(tag, attrs = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const f of filhos) if (f != null) n.append(f);
  return n;
}

const formatarData = (iso) => new Date(iso).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' });
const resumo = (t) => (t.length > 100 ? t.slice(0, 100).trimEnd() + '…' : t);
const paragrafos = (t) => t.split(/\n\s*\n/).map((p) => el('p', {}, p));

function avisar(msg) {
  const a = document.getElementById('aviso');
  a.textContent = msg;
  a.classList.add('visivel');
  clearTimeout(avisar.t);
  avisar.t = setTimeout(() => a.classList.remove('visivel'), 2500);
}

function excluir(post) {
  if (!confirm(`Tem certeza que deseja excluir "${post.title}"?`)) return;
  store.remove(post.id);
  avisar('Post excluído.');
  if (location.hash === '#/' || location.hash === '') render(); else location.hash = '#/';
}

function telaLista() {
  const posts = store.list();
  if (!posts.length) {
    return [el('h1', {}, 'Posts'), el('div', { class: 'vazio' },
      el('p', {}, 'Nenhum post encontrado.'),
      el('a', { href: '#/novo', class: 'btn btn-primario' }, 'Escrever o primeiro post'))];
  }
  return [
    el('h1', {}, 'Posts'),
    el('div', { class: 'lista' }, ...posts.map((p, i) => el('article', { class: 'card', style: `--i:${i}` },
      el('h2', { class: 'card-titulo' }, el('a', { href: `#/post/${p.id}` }, p.title)),
      el('time', { datetime: p.created_at }, formatarData(p.created_at)),
      el('p', { class: 'card-texto' }, resumo(p.content)),
      el('div', { class: 'acoes' },
        el('a', { href: `#/post/${p.id}`, class: 'btn btn-contorno' }, 'Ler mais'),
        el('a', { href: `#/editar/${p.id}`, class: 'btn btn-contorno' }, 'Editar'),
        el('button', { type: 'button', class: 'btn btn-perigo', onclick: () => excluir(p) }, 'Excluir'))))),
  ];
}

function telaPost(id) {
  const p = store.get(id);
  if (!p) return naoEncontrado();
  document.title = `${p.title} - Blog`;
  return [
    el('a', { href: '#/', class: 'voltar' }, '← Voltar'),
    el('article', { class: 'post' },
      el('h1', {}, p.title),
      el('time', { datetime: p.created_at }, 'Publicado em: ' + formatarData(p.created_at)),
      el('div', { class: 'post-conteudo' }, ...paragrafos(p.content)),
      el('div', { class: 'acoes' },
        el('a', { href: `#/editar/${p.id}`, class: 'btn btn-contorno' }, 'Editar'),
        el('button', { type: 'button', class: 'btn btn-perigo', onclick: () => excluir(p) }, 'Excluir'))),
  ];
}

function telaForm(post) {
  const titulo = el('input', { id: 'title', name: 'title', required: '', maxlength: '255', autocomplete: 'off' });
  const conteudo = el('textarea', { id: 'content', name: 'content', required: '', rows: '10' });
  if (post) { titulo.value = post.title; conteudo.value = post.content; }
  const erro = el('p', { class: 'erro', role: 'alert' });
  const form = el('form', { class: 'form', novalidate: '', onsubmit: (e) => {
    e.preventDefault();
    try {
      const salvo = post ? store.update(post.id, titulo.value, conteudo.value) : store.create(titulo.value, conteudo.value);
      avisar(post ? 'Post atualizado.' : 'Post criado.');
      location.hash = `#/post/${salvo.id}`;
    } catch (err) { erro.textContent = err.message; }
  } },
    el('label', { for: 'title' }, 'Título'), titulo,
    el('label', { for: 'content' }, 'Conteúdo'), conteudo,
    el('small', { class: 'dica' }, 'Deixe uma linha em branco para separar parágrafos.'),
    erro,
    el('div', { class: 'acoes' },
      el('button', { type: 'submit', class: 'btn btn-primario' }, post ? 'Atualizar' : 'Salvar'),
      el('a', { href: post ? `#/post/${post.id}` : '#/', class: 'btn btn-fantasma' }, 'Cancelar')));
  setTimeout(() => titulo.focus());
  return [el('h1', {}, post ? 'Editar Post' : 'Novo Post'), form];
}

function naoEncontrado() {
  return [el('div', { class: 'vazio' }, el('h1', {}, 'Post não encontrado'), el('a', { href: '#/', class: 'btn btn-primario' }, 'Voltar ao início'))];
}

function render() {
  document.title = 'Meu Blog — demo';
  const [, rota, id] = (location.hash.replace(/^#/, '') || '/').split('/');
  let tela;
  if (rota === 'post') tela = telaPost(id);
  else if (rota === 'novo') tela = telaForm(null);
  else if (rota === 'editar') { const p = store.get(id); tela = p ? telaForm(p) : naoEncontrado(); }
  else tela = telaLista();
  app.classList.remove('entrar');
  void app.offsetWidth; // reinicia a animação de entrada
  app.replaceChildren(...tela);
  app.classList.add('entrar');
}

document.getElementById('restaurar').addEventListener('click', () => {
  if (!confirm('Apagar seus posts desta demo e restaurar os exemplos?')) return;
  store.reset();
  avisar('Exemplos restaurados.');
  if (location.hash === '#/' || location.hash === '') render(); else location.hash = '#/';
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
