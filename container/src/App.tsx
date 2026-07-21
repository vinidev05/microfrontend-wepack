import './App.css';

import Cardapio from 'cardapio/Cardapio';
import Pedido from 'pedido/Pedido';

const App = () => {
  return (
    <div className="content">
      <h1>Sistema de Pedidos 🍽️</h1>

      <div className="container">
        <div className="coluna">
          <Cardapio />
        </div>

        <div className="coluna">
          <Pedido />
        </div>
      </div>
    </div>
  );
};

export default App;