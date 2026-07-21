
    export type RemoteKeys = 'pedido/Pedido';
    type PackageType<T> = T extends 'pedido/Pedido' ? typeof import('pedido/Pedido') :any;