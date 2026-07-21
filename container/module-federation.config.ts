import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'container',

  remotes: {
    cardapio: 'cardapio@http://localhost:3001/mf-manifest.json',
    pedido: 'pedido@http://localhost:3002/mf-manifest.json',
  },

  shared: {
    react: {
      singleton: true,
    },
    'react-dom': {
      singleton: true,
    },
  },
});