# SuppStore

Catálogo interativo de suplementos desenvolvido com HTML, CSS e JavaScript puros.

O projeto permite explorar produtos, filtrar por categoria, realizar buscas em tempo real, consultar detalhes nutricionais e montar uma lista de interesse com cálculo automático do total estimado.

## Funcionalidades

- Catálogo de suplementos com produtos pré-cadastrados
- Filtro por categorias:
  - Proteínas
  - Creatina
  - Pré-Treino
  - Vitaminas
- Busca em tempo real por nome ou descrição
- Modal com detalhes do produto, modo de uso e informações nutricionais
- Lista de interesse em painel lateral
- Controle de quantidade dos produtos
- Cálculo automático do total estimado
- Layout responsivo para desktop e dispositivos móveis

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript moderno

Não são necessárias dependências externas ou ferramentas de build.

## Estrutura do projeto

```text
.
├── index.html   # Estrutura da aplicação
├── style.css    # Estilos e layout responsivo
├── script.js    # Dados, filtros e interações
└── README.md    # Documentação do projeto
```

## Como executar

### Opção 1: Abrir diretamente

Abra o arquivo `index.html` em qualquer navegador moderno.

### Opção 2: Servidor local

Na pasta do projeto, execute:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.

## Uso

1. Selecione uma categoria ou utilize o campo de busca.
2. Clique em **Detalhes** para visualizar informações adicionais e o modo de uso.
3. Clique em **Adicionar** para incluir o suplemento na lista de interesse.
4. Abra **Lista de Interesse** no cabeçalho para ajustar as quantidades ou limpar a lista.

## Dados

Os produtos e suas informações estão armazenados no array `produtos`, localizado em `script.js`. Para adicionar ou alterar itens, edite esse array.

```js
{
  id: 7,
  nome: "Novo suplemento",
  categoria: "Proteínas",
  sigla: "SUPLEMENTO",
  peso: "500g",
  destaque: "",
  preco: 99.90,
  resumo: "Descrição do suplemento.",
  uso: "Modo de uso.",
  macros: [
    { valor: "20g", label: "Proteína" },
    { valor: "2g", label: "Carboidratos" },
    { valor: "100 kcal", label: "Calorias" }
  ]
}
```
