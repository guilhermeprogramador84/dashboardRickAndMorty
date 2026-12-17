
# Rick and Morty Dashboard

## Identificação do aluno

- Nome: Guilherme Barbosa Arcanjo da Silva
- Matrícula: 01828660
- Disciplina: Frontend
- Atividade: Extra - Segunda Chamada

## Descrição e objetivo

Aplicação frontend desenvolvida com React para consultar
e visualizar personagens e episódios da série Rick and Morty,
utilizando dados reais disponibilizados pela Rick and Morty API.

O objetivo é proporcionar uma interface organizada,
responsiva e de fácil utilização.

## Tecnologias utilizadas

- React 18.3.1
- React DOM 18.3.1
- Vite 6.4.6
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3
- Fetch API
- JSON
- Git e GitHub

## Funcionalidades

### Personagens

- Listagem de personagens.
- Imagem, nome, status, espécie e gênero.
- Origem e localização atual.
- Busca por nome.
- Filtro por status.
- Paginação.

### Episódios

- Listagem de episódios.
- Nome e código do episódio.
- Data de exibição.
- Número da temporada e do episódio.
- Busca por nome.
- Filtro por código.
- Paginação.

### Recursos gerais

- Interface responsiva.
- Navegação entre as duas telas.
- Indicador de carregamento.
- Tratamento de ausência de resultados.
- Tratamento de falhas de comunicação.
- Botão para tentar novamente.

## Requisitos para execução

Ambiente de desenvolvimento utilizado:

- Sistema operacional: Windows.
- Node.js: 24.12.0.
- NPM: 11.6.2.
- Git: 2.55.0.
- Navegador web atualizado.
- Conexão com a internet.

O VS Code é opcional.

## Instalação e execução

### 1. Clonar o repositório

Abra um terminal e execute:

```bash
git clone https://github.com/guilhermeprogramador84/dashboardRickAndMorty.git
```

### 2. Acessar a pasta do projeto

```bash
cd dashboardRickAndMorty
```

### 3. Instalar as dependências

```bash
npm ci
```

### 4. Iniciar a aplicação

```bash
npm run dev
```

### 5. Acessar a aplicação

Abra o navegador no endereço:

http://127.0.0.1:5173/

A aplicação utiliza a porta 5173, que deve estar disponível.

## Compilação para produção

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos compilados serão gerados na pasta dist.

## API utilizada

Rick and Morty API.

- Site oficial: https://rickandmortyapi.com/
- Documentação: https://rickandmortyapi.com/documentation
- Personagens: https://rickandmortyapi.com/api/character
- Episódios: https://rickandmortyapi.com/api/episode

A aplicação realiza requisições HTTP diretamente à API
e utiliza respostas no formato JSON.

É obrigatória uma conexão com a internet para instalar
as dependências e consultar os dados da API.

Não é necessário configurar um backend próprio,
banco de dados ou chave de acesso à API.

## Licença

Este projeto está licenciado sob a licença MIT.
Consulte o arquivo LICENSE para mais informações.
