import React, { useEffect, useState } from 'react';
import './ProviderComponent.css';

interface Prato {
  id: number;
  nome: string;
  descricao: string;
}

const Provider: React.FC = () => {
  const [pedido, setPedido] = useState<Prato[]>([]);

  useEffect(() => {
    const adicionarItem = (event: Event) => {
      const customEvent = event as CustomEvent<Prato>;

      setPedido((pedidoAtual) => [
        ...pedidoAtual,
        customEvent.detail,
      ]);
    };

    window.addEventListener('adicionar-pedido', adicionarItem);

    return () => {
      window.removeEventListener('adicionar-pedido', adicionarItem);
    };
  }, []);

  return (
    <div className="container">
      <h1>🛒 Pedido</h1>

      {pedido.length === 0 ? (
        <p>Nenhum item adicionado.</p>
      ) : (
        pedido.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Provider;