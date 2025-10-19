# Wallet Test

Aplicação mobile construída com **React Native (Expo)** para gerenciamento de cartões.  
Inclui integração com uma API fake (`json-server`), testes unitários com Jest e suporte a emuladores Android/iOS ou execução via QR Code.

---

## Tecnologias

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/)
- [Styled Components](https://styled-components.com/)
- [Jest + Testing Library](https://testing-library.com/)
- [JSON Server](https://github.com/typicode/json-server)

---

## Pré-requisitos

Antes de começar, instale:

- [Node.js](https://nodejs.org/en/) (v20+ recomendado)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Git](https://git-scm.com/)
- Emulador Android/iOS **ou** o app **Expo Go** (para rodar via QR Code)

---

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/seu-usuario/wallet-test.git
cd wallet-test
npm install
# ou
yarn install
```

---

## Configurando o servidor local (JSON Server)

O projeto utiliza o **JSON Server** para simular uma API REST local que armazena os cartões.

O arquivo db.json na raiz do projeto contém os dados de exemplo:

```json
{
  "cards": [
    {
      "id": "4b26b964-3eab-439e-b79a-d48f716de258",
      "number": "6362 9700 0045 7013",
      "expirationDate": "11/35",
      "holderName": "John Doe"
    }
  ]
}
```

Para iniciar o servidor local, execute:

```bash
npm server
# ou
yarn server
```

O servidor ficará disponível em:

```
http://localhost:3000/cards
```



### Configuração do arquivo src/services/api.ts

Antes de rodar a aplicação, configure seu IP local como baseURL para que o app consiga se comunicar com o json-server.

Exemplo de configuração:

```ts
// src/services/api.ts
import axios from "axios";

// Substitua pelo IP local da sua máquina
// Para descobrir seu IP, execute: ipconfig (Windows) ou ifconfig (Mac/Linux)
export const api = axios.create({
  baseURL: "http://192.168.0.10:3000", // exemplo
});
```

_Certifique-se de que o dispositivo físico (ou emulador) e o computador estão na mesma rede Wi-Fi._



--- 


## Rodando o projeto

Após configurar o servidor e o IP no arquivo api.ts, inicie o app:

```bash
npm run start
# ou
yarn start
```

Isso abrirá o Expo Dev Tools no navegador e exibirá um QR Code.
Escaneie o código com o aplicativo Expo Go no seu dispositivo físico.

**O dispositivo físico deve estar conectado à mesma rede que o computador.**


### Outras opções para rodar o projeto

Rodar no emulador Android:
```bash
npm run android
# ou
yarn android
```

Rodar no simulador iOS:
```bash
npm run ios
# ou
yarn ios
```

--- 

## Estrutura do projeto

```
src/
 ├─ components/        → Componentes reutilizáveis
 ├─ context/           → Context API (CardsProvider)
 ├─ screens/           → Telas da aplicação
 ├─ theme/             → Tema e estilos globais
 ├─ utils/             → Funções utilitárias e helpers
 ├─ routes/            → Rotas com React Navigation
 └─ services/          → Configuração de API (axios)
 ```

 --- 

 ## Arquitetura

O projeto segue uma arquitetura modular baseada em **Context API, componentização funcional e isolamento de responsabilidades**:
- **Context API**: gerenciamento de estado global (ex: CardsProvider)
- **Components**: componentes desacoplados e reutilizáveis, estilizados com Styled Components
- **Screens**: telas organizadas por módulo e função
- **Utils**: funções auxiliares (UUID, formatações, validações, etc.)
- **Services**: abstração de chamadas HTTP com Axios
- **Tests**: camada de testes unitários organizada por componente e contexto


  --- 

  ## Testes

Para executar os testes unitários:

```bash
npm run test
# ou
yarn test
```

Os testes utilizam:
- **Jest** como test runner
- **React Native Testing Library** para renderização de componentes
- **Mocks** para navegação, contexto e temas
- **Helper renderWithTheme**, que adiciona automaticamente o ThemeProvider e NavigationContainer


--- 


## Script Disponíveis

|       Comando      |                 Descrição                |
|:------------------:|:----------------------------------------:|
|   npm run start    |   Inicia o aplicativo com o Expo         |
|   npm run android  |   Executa no emulador Android            |
|   npm run ios      |   Executa no simulador iOS               |
|   npm run server   |   Inicia o JSON Server (localhost:3000)  |
|   npm run test     |   Executa os testes unitários com Jest   |


--- 


## Licença

Este projeto está licenciado sob os termos da licença MIT.
Desenvolvido por **Arthur Bittencourt**.