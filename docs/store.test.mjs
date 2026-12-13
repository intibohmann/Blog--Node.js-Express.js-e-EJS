// Teste da lógica de CRUD da demo. Rode com: node docs/store.test.mjs
import assert from 'node:assert/strict';
import { createStore, EXEMPLOS } from './store.js';

const memoria = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };

const storage = memoria();
const s = createStore(storage);

// Primeira carga traz os exemplos, mais recentes primeiro
assert.equal(s.list().length, EXEMPLOS.length);
assert.deepEqual(s.list().map((p) => p.id), [3, 2, 1]);

// Criar
const novo = s.create('  Olá  ', 'Conteúdo <script>alert(1)</script>');
assert.equal(novo.id, 4);
assert.equal(novo.title, 'Olá');
assert.equal(s.list()[0].id, 4);
assert.equal(s.get('4').content, 'Conteúdo <script>alert(1)</script>'); // guardado como texto; a tela escapa
assert.throws(() => s.create('', 'x'));
assert.throws(() => s.create('x', '   '));

// Persistência: outra instância no mesmo storage enxerga os dados
assert.equal(createStore(storage).get(4).title, 'Olá');

// Editar
assert.equal(s.update(4, 'Editado', 'Novo texto').title, 'Editado');
assert.equal(s.get(4).created_at, novo.created_at);
assert.equal(s.update(999, 'a', 'b'), null);

// Excluir
assert.equal(s.remove(4), true);
assert.equal(s.remove(4), false);
assert.equal(s.get(4), null);

// IDs não reaproveitam lacunas no meio
s.remove(2);
assert.equal(s.create('a', 'b').id, 4);

// Restaurar exemplos e recuperar de dado corrompido
s.reset();
assert.equal(s.list().length, 3);
storage.setItem('blog-demo-posts', '{quebrado');
assert.equal(createStore(storage).list().length, 3);

// Exemplos originais não são alterados por edições
s.update(1, 'Mudado', 'x');
assert.equal(EXEMPLOS[0].title, 'Bem-vindo ao blog');

console.log('store.test.mjs: todos os testes passaram');
