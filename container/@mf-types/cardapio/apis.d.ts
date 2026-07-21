
    export type RemoteKeys = 'cardapio/Cardapio';
    type PackageType<T> = T extends 'cardapio/Cardapio' ? typeof import('cardapio/Cardapio') :any;