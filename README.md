# 🖥️ Catálogo Tech - React Filter

Um projeto simples e eficiente desenvolvido em **React** para demonstrar a funcionalidade de filtragem dinâmica de dados. O catálogo permite visualizar produtos de tecnologia e filtrá-los por categorias em tempo real.

## 🚀 Funcionalidades

* **Listagem de Produtos:** Exibição dinâmica de itens a partir de um array de objetos.
* **Filtro por Categoria:** Alternância rápida entre categorias (Periféricos, Telas, Áudio, Hardware, etc.).
* **Contador Dinâmico:** Mostra a quantidade de itens encontrados para cada filtro aplicado.
* **Interface Responsiva:** Estilização via CSS Modules para um visual limpo e organizado.

## 🛠️ Tecnologias Utilizadas

* **React.js** (Hooks: `useState`)
* **JavaScript (ES6+)** (Métodos: `.filter()` e `.map()`)
* **CSS Modules** (Estilização isolada)

## 📦 Como rodar o projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/catalogo-tech.git](https://github.com/seu-usuario/catalogo-tech.git)
    ```

2.  **Entre na pasta do projeto:**
    ```bash
    cd catalogo-tech
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    O projeto abrirá automaticamente em `http://localhost:3000`.

## 📂 Estrutura do Código Principal

O coração do projeto reside na lógica de filtragem dentro do componente `App.js`:

```javascript
const produtosFiltrados = todosOsProdutos.filter((produto) => {
    if (categoriaAtiva === 'Todos') {
        return true;
    }
    return produto.categoria === categoriaAtiva;
});
