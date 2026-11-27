# RideHub

Hub de voltas de mota: vê as voltas feitas e as que podes fazer, com estatísticas de km.

## Como usar estes ficheiros
1. Copia `App.tsx` para a raiz do teu projeto Expo (substitui o existente).
2. Copia a pasta `src/` para a raiz do projeto (junto ao `App.tsx`).
3. Instala as dependências de navegação:
   npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
4. Corre: npx expo start

Nota: se o teu projeto Expo usa a pasta `app/` (Expo Router), tens de usar o template sem Expo Router
ou apontar o `main` do package.json para `App.tsx`.
