import React from 'react';
import './ProviderComponent.css';

const pratos = [
  {
    id: 1,
    nome: '🍕 Pizza Calabresa',
    descricao: 'Molho, queijo e calabresa',
  },
  {
    id: 2,
    nome: '🍔 Hambúrguer',
    descricao: 'Pão, carne e queijo',
  },
  {
    id: 3,
    nome: '🍝 Macarrão',
    descricao: 'Ao molho bolonhesa',
  },
];

const Provider: React.FC = () => {
  const adicionarAoPedido = (prato: typeof pratos[number]) => {
    window.dispatchEvent(
      new CustomEvent('adicionar-pedido', {
        detail: prato,
      })
    );
  };

 return (
  <div className="container">
    <h1>🍽️ Cardápio</h1>

    <div className="lista-pratos">
      {pratos.map((prato) => (
        <div key={prato.id} className="card">
          <h3>{prato.nome}</h3>
          <p>{prato.descricao}</p>

          <button onClick={() => adicionarAoPedido(prato)}>
            Adicionar ao pedido
          </button>
        </div>
      ))}
    </div>
  </div>
);
};

export default Provider;