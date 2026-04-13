import React, { useState } from 'react';
import styles from './App.module.css';

function App() {
    const todosOsProdutos = [
        { id: 1, nome: 'Teclado Mecânico', categoria: 'Periféricos', preco: 250.0 },
        { id: 2, nome: 'Mouse Gamer', categoria: 'Periféricos', preco: 120.0 },
        { id: 3, nome: 'Monitor 24 polegadas', categoria: 'Telas', preco: 800.0 },
        { id: 4, nome: 'Headset Bluetooth', categoria: 'Áudio', preco: 180.0 },
        { id: 5, nome: 'Microfone Condensador', categoria: 'Áudio', preco: 300.0 },
        { id: 6, nome: 'Placa de Vídeo RTX', categoria: 'Hardware', preco: 2500.0 },
        { id: 7, nome: 'SSD NVMe 1TB', categoria: 'Armazenamento', preco: 450.0 },
        { id: 8, nome: 'Webcam 4K', categoria: 'Vídeo', preco: 550.0 },
        { id: 9, nome: 'Cadeira Ergonômica', categoria: 'Móveis', preco: 1200.0 },
        { id: 10, nome: 'Memória RAM 16GB', categoria: 'Hardware', preco: 350.0 },
        { id: 11, nome: 'Mousepad Extra Large', categoria: 'Periféricos', preco: 80.0 },
        { id: 12, nome: 'Suporte para Monitor', categoria: 'Acessórios', preco: 150.0 },
    ];

    const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

    const produtosFiltrados = todosOsProdutos.filter((produto) => {
        if (categoriaAtiva === 'Todos') {
            return true;
        }

        return produto.categoria === categoriaAtiva;
    });

    return (
        <div className={styles.container}>
            <h1>Catálogo Tech 🖥️</h1>

            <div className={styles.botoesFiltro}>
                <button
                    className={categoriaAtiva === 'Todos' ? styles.botaoAtivo : ''}
                    onClick={() => setCategoriaAtiva('Todos')}>
                    Todos
                </button>
                <button
                    className={categoriaAtiva === 'Periféricos' ? styles.botaoAtivo : ''}
                    onClick={() => setCategoriaAtiva('Periféricos')}>
                    Periféricos
                </button>
                <button
                    className={categoriaAtiva === 'Telas' ? styles.botaoAtivo : ''}
                    onClick={() => setCategoriaAtiva('Telas')}>
                    Telas
                </button>
                <button
                    className={categoriaAtiva === 'Áudio' ? styles.botaoAtivo : ''}
                    onClick={() => setCategoriaAtiva('Áudio')}>
                    Áudio
                </button>
            </div>

            <p className={styles.avisoCategoria}>
                Exibindo: <strong>{categoriaAtiva}</strong> ({produtosFiltrados.length} itens)
            </p>

            <div className={styles.gradeProdutos}>
                {produtosFiltrados.map((produto) => (
                    <div key={produto.id} className={styles.card}>
                        <h3>{produto.nome}</h3>

                        <span className={styles.badge}>{produto.categoria}</span>
                        <p className={styles.preco}>R$ {produto.preco.toFixed(2)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
