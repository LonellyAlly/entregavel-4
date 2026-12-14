# Entregável 4 - Gerenciador de Tarefas

## Como rodar

```bash
npm install
npm run dev
```

## O que foi implementado

- **Parte 1:** o estado do filtro foi elevado para o `App` (ver abaixo).
- **Parte 2:** `App` guarda as tarefas, `Formulario` recebe a função e `Lista` recebe o array. Um `useEffect` atualiza o título da aba.
- **Parte 3:** `Cronometro` usa `setInterval` e limpa o timer no cleanup.

### Parte 1: antes e depois

Antes, o filtro ficava dentro do componente filho, e a `Lista` (sua irmã) não tinha acesso a ele:

```jsx
function Filtro() {
  const [filtro, setFiltro] = useState('todas')
  // ...
}
```

Depois, o estado fica no pai e é distribuído por props:

```jsx
const [filtro, setFiltro] = useState('todas')
<Filtro filtro={filtro} onMudar={setFiltro} />
<Lista tarefas={visiveis} />
```

## Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`?**

O efeito roda depois de **toda** renderização do componente. Isso gera trabalho desnecessário e, se o efeito atualizar um estado com um valor sempre novo, pode causar um loop infinito. No cronômetro, o intervalo seria cancelado e recriado a cada renderização, e a contagem do tempo recomeçaria do zero. Com `[]`, o efeito roda na montagem (duas vezes em desenvolvimento, por causa do `StrictMode`); com `[valor]`, roda na montagem e quando `valor` muda.

**Como funciona o fluxo de dados no lifting state up?**

Quando componentes irmãos precisam da mesma informação, o estado sobe para o pai comum mais próximo. Os **dados descem** para os filhos por props, e os **eventos sobem** quando um filho chama uma função recebida do pai. O pai atualiza o estado, e o React renderiza novamente os componentes com os novos valores. Assim existe uma única fonte de verdade.
