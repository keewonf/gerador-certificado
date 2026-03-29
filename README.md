# Gerador de Certificados

Aplicacao web para criacao, listagem e download de certificados.

Este foi meu primeiro projeto em Angular, desenvolvido durante o curso de Angular da Rocketseat.

## Sobre o projeto

O Gerador de Certificados permite:

- cadastrar nome do aluno e atividades concluidas
- gerar certificado com data de emissao automatica
- salvar historico no navegador com localStorage
- visualizar certificados gerados
- baixar o certificado como imagem PNG

## Tecnologias utilizadas

- Angular 21
- TypeScript
- Bootstrap 5
- Phosphor Icons
- html2canvas
- uuid

## Como executar localmente

1. Clone o repositorio
2. Instale as dependencias
3. Rode o projeto

```bash
npm install
npm start
```

Aplicacao disponivel em:

```bash
http://localhost:4200
```

## Scripts disponiveis

- `npm start`: inicia o servidor de desenvolvimento
- `npm run build`: gera build de producao
- `npm run watch`: build em modo watch
- `npm test`: executa testes

## Rotas da aplicacao

- `/`: lista de certificados
- `/certificates/new`: formulario para gerar certificado
- `/certificates/:id`: visualizacao de certificado com opcao de download

## Screenshots

### Tela inicial sem certificados

![Tela inicial sem certificados](public/docs/screenshots/home_semCertificadoGerado.jpeg)

### Tela de formulario para gerar certificado

![Formulario de geracao](public/docs/screenshots/formGerarCertificado.jpeg)

### Lista de certificados gerados

![Lista de certificados](public/docs/screenshots/home.jpeg)

### Visualizacao e download do certificado

![Visualizacao do certificado](public/docs/screenshots/certifcate-page-download.jpeg)

## Aprendizados

Durante este projeto, pratiquei:

- estrutura de componentes com Angular standalone
- roteamento entre paginas
- formularios com validacao
- gerenciamento de estado simples em servico
- persistencia local com localStorage
- manipulacao de DOM para exportar imagem com html2canvas

## Autor

Lucas Moura
