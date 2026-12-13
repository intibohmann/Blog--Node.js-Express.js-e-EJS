// Lógica de CRUD da demo: equivale à tabela `posts` do MySQL, mas guardada num Storage (localStorage).
const KEY = 'blog-demo-posts';

export const EXEMPLOS = [
  {
    id: 1,
    title: 'Bem-vindo ao blog',
    content: 'Este é um blog simples feito com Node.js, Express.js e EJS, com os posts guardados em MySQL.\n\nNesta demo estática, tudo roda no seu navegador: crie, edite e exclua posts à vontade.',
    created_at: '2025-01-10T12:00:00.000Z',
  },
  {
    id: 2,
    title: 'Como funcionam as rotas',
    content: 'No app original, cada tela é uma rota do Express: / lista os posts, /post/:id mostra um post, /create e /edit/:id exibem formulários.\n\nAqui o roteamento é feito pelo hash da URL, como #/post/2.',
    created_at: '2025-01-12T15:30:00.000Z',
  },
  {
    id: 3,
    title: 'Templates com EJS',
    content: 'O EJS permite misturar HTML com JavaScript para gerar as páginas no servidor.\n\nCom <%= %> o conteúdo é escapado; com <%- %> ele é inserido como HTML.',
    created_at: '2025-01-15T09:45:00.000Z',
  },
];

export function createStore(storage) {
  const load = () => {
    const raw = storage.getItem(KEY);
    if (raw === null) return reset();
    try {
      const posts = JSON.parse(raw);
      if (Array.isArray(posts)) return posts;
    } catch {}
    return reset(); // dado corrompido: volta aos exemplos
  };
  const save = (posts) => { storage.setItem(KEY, JSON.stringify(posts)); return posts; };
  const reset = () => save(EXEMPLOS.map((p) => ({ ...p })));
  const clean = (title, content) => {
    title = String(title ?? '').trim();
    content = String(content ?? '').trim();
    if (!title || !content) throw new Error('Título e conteúdo são obrigatórios.');
    return { title: title.slice(0, 255), content };
  };

  return {
    // Mais recentes primeiro, como o ORDER BY created_at DESC do app.js
    list: () => load().slice().sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id),
    get: (id) => load().find((p) => p.id === Number(id)) ?? null,
    create(title, content) {
      const posts = load();
      const post = { id: Math.max(0, ...posts.map((p) => p.id)) + 1, ...clean(title, content), created_at: new Date().toISOString() };
      save([...posts, post]);
      return post;
    },
    update(id, title, content) {
      const posts = load();
      const i = posts.findIndex((p) => p.id === Number(id));
      if (i < 0) return null;
      posts[i] = { ...posts[i], ...clean(title, content) };
      save(posts);
      return posts[i];
    },
    remove(id) {
      const posts = load();
      const rest = posts.filter((p) => p.id !== Number(id));
      save(rest);
      return rest.length < posts.length;
    },
    reset,
  };
}
