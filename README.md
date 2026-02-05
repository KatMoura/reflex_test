# Reflexo — App mobile com sensores

Aplicativo mobile feito com Expo/React Native para experimentos e testes com sensores, incluindo leitura de reflexo e visualização de dados. O projeto usa **Expo Router** e organização por pastas.

## Requisitos

- Node.js 18+ recomendado
- npm (ou outro gerenciador compatível)
- Expo CLI via `npx expo`

## Como rodar

1. Instale as dependências

    ```bash
    npm install
    ```

2. Inicie o app

    ```bash
    npx expo start
    ```

No terminal, escolha abrir no Android, iOS ou Expo Go.

## Estrutura do projeto

```
app/
   index.js
   style/
      style.js
assets/
   images/
constants/
   theme.ts
hooks/
   use-color-scheme.ts
   use-color-scheme.web.ts
   use-theme-color.ts
scripts/
   reset-project.js
```

## Scripts úteis

- `npm run reset-project` — limpa o template padrão do Expo.

## Tecnologias

- Expo
- React Native
- Expo Router
- TypeScript (configurado)

## Notas

- As telas ficam em `app/` e seguem o roteamento por arquivos.
- Estilos globais estão em `app/style/style.js`.
- Tema e cores em `constants/theme.ts`.

## Licença

Defina a licença aqui, se necessário.
