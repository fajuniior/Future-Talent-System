# FTS Professional Network - Future Talent System

## 📋 Resumo do Projeto

O **FTS Professional Network** é uma Single Page Application (SPA) desenvolvida para a Global Solution 2025 da FIAP, com foco no tema **"O Futuro do Trabalho"**. A plataforma simula uma rede profissional colaborativa, conectando talentos de diferentes áreas e promovendo o desenvolvimento de competências para o futuro do trabalho.

A aplicação permite visualizar perfis profissionais completos, incluindo experiências, formação acadêmica, habilidades técnicas, soft skills, projetos, certificações e áreas de interesse, com sistema de busca e filtros avançados.

---

## 🎯 Objetivo

Desenvolver uma aplicação web interativa utilizando **HTML**, **Tailwind CSS** e **React**, que simule uma rede profissional voltada ao futuro do trabalho, permitindo exibir e explorar perfis de profissionais cadastrados, com informações pessoais, acadêmicas, profissionais e comportamentais.

---

## 🚀 Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Tailwind CSS 4** - Framework CSS utility-first
- **Vite** - Build tool e dev server
- **Wouter** - Roteamento client-side minimalista
- **shadcn/ui** - Componentes UI reutilizáveis
- **Lucide React** - Ícones SVG
- **Sonner** - Sistema de notificações toast

---

## ✨ Funcionalidades Implementadas

### Interface Principal
- ✅ **Grid de Cards Responsivo** - Exibição de 60 perfis profissionais em cards organizados
- ✅ **Sistema de Busca** - Busca por nome do profissional em tempo real
- ✅ **Filtros Avançados** - Filtros por área/setor, cidade e tecnologia
- ✅ **Contador de Resultados** - Exibição dinâmica da quantidade de perfis encontrados
- ✅ **Dark Mode** - Alternância entre tema claro e escuro com persistência

### Cards de Perfil
- Foto do profissional (com fallback para avatar gerado)
- Nome completo
- Cargo atual
- Resumo profissional
- Localização (cidade/estado)
- Área de atuação
- Principais habilidades técnicas (com indicador de quantidade adicional)
- Efeito hover com transições suaves

### Modal de Detalhes
Ao clicar em um card, abre-se um modal completo com:

- **Informações Pessoais**
  - Foto, nome, cargo, resumo
  - Localização e área de atuação
  
- **Ações Interativas**
  - Botão "Recomendar profissional" (com toast de confirmação)
  - Botão "Enviar mensagem" (com toast informativo)

- **Experiências Profissionais**
  - Empresa, cargo, período (início - fim)
  - Descrição das atividades

- **Formação Acadêmica**
  - Curso, instituição, ano de conclusão

- **Habilidades Técnicas**
  - Lista completa de tecnologias e ferramentas

- **Soft Skills**
  - Competências comportamentais

- **Projetos**
  - Título, link externo e descrição

- **Certificações**
  - Lista de certificações relevantes

- **Idiomas**
  - Idioma e nível de proficiência

- **Áreas de Interesse**
  - Tópicos de interesse profissional

---

## 📊 Estrutura de Dados (JSON)

O arquivo `client/public/profiles.json` contém **60 perfis fictícios** com a seguinte estrutura:

```json
{
  "id": 1,
  "nome": "Nome Completo",
  "foto": "./images/foto1.jpg",
  "cargo": "Cargo/Título Profissional",
  "resumo": "Bio curta / headline profissional",
  "localizacao": "Cidade/Estado",
  "area": "Área/Setor",
  "habilidadesTecnicas": ["Python", "React", "..."],
  "softSkills": ["Comunicação", "Liderança", "..."],
  "experiencias": [
    {
      "empresa": "Nome da Empresa",
      "cargo": "Cargo",
      "inicio": "2022-01-01",
      "fim": "Atual",
      "descricao": "Descrição das atividades"
    }
  ],
  "formacao": [
    {
      "curso": "Nome do Curso",
      "instituicao": "FIAP",
      "ano": 2024
    }
  ],
  "projetos": [
    {
      "titulo": "Nome do Projeto",
      "link": "https://github.com/...",
      "descricao": "Descrição do projeto"
    }
  ],
  "certificacoes": ["AWS Certified", "..."],
  "idiomas": [
    {
      "idioma": "Inglês",
      "nivel": "Avançado"
    }
  ],
  "areasInteresse": ["IA Ética", "Sustentabilidade", "..."]
}
```

---

## 🎨 Design e UX

### Paleta de Cores
- **Tema Claro**: Fundo branco com acentos em azul (#3B82F6)
- **Tema Escuro**: Fundo escuro (#0F172A) com acentos em azul claro

### Responsividade
- **Mobile**: 1 coluna (< 768px)
- **Tablet**: 2 colunas (768px - 1024px)
- **Desktop**: 3-4 colunas (> 1024px)

### Acessibilidade
- Navegação por teclado completa
- Labels semânticos em todos os inputs
- Contraste adequado entre texto e fundo
- Foco visível em elementos interativos

---

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 18+ instalado
- npm (ou pnpm/yarn)

### Passo a Passo

1. **Clone ou extraia o projeto**
```bash
cd fts_professional_network
```

2. **Instale as dependências**
Para evitar problemas de compatibilidade com as dependências, utilize o comando com a flag `--legacy-peer-deps`:
```bash
npm install --legacy-peer-deps
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:3000
```

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `client/dist/`

---

## 📁 Estrutura do Projeto

```
fts_professional_network/
├── client/
│   ├── public/
│   │   ├── images/           # 60 imagens de perfil
│   │   └── profiles.json     # Dados dos 60 perfis
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/           # Componentes shadcn/ui
│   │   │   ├── ProfileCard.tsx
│   │   │   ├── ProfileModal.tsx
│   │   │   └── SearchFilters.tsx
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   └── NotFound.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── index.html
├── README.md
├── todo.md
└── package.json
```

---

## 👥 Integrantes do Grupo

| Nome Completo | RM |
|---------------|-----|
| Fábio Pereira Rogério Júnior | 564005 |
| Matheus Tonsa Martini | 564454 |
| Sebastian Iriarte Gonzales | 563619 |

> **⚠️ IMPORTANTE:** Preencha a tabela acima com os nomes completos e RMs de todos os integrantes do grupo.

---

## 🔗 Links

- **Repositório Git**: [PREENCHER COM LINK DO GITHUB]
- **Deploy**: [OPCIONAL - Link do deploy se houver]
- **Vídeo de Apresentação**: [PREENCHER COM LINK DO VÍDEO]

> **⚠️ IMPORTANTE:** Atualize os links acima após criar o repositório e o vídeo de apresentação.

---

## 📝 Observações

### Usuários e Senhas
Este projeto é uma aplicação estática (frontend-only) e **não possui sistema de autenticação**. Todos os dados são fictícios e carregados do arquivo JSON local.

### Commits
O projeto foi desenvolvido com controle de versão Git. Certifique-se de realizar **no mínimo 10 commits** ao longo do desenvolvimento, documentando as principais etapas:

Exemplo de commits sugeridos:
1. `feat: inicialização do projeto com React e Tailwind`
2. `feat: criação do arquivo JSON com 60 perfis`
3. `feat: implementação do componente ProfileCard`
4. `feat: implementação do componente ProfileModal`
5. `feat: adição do sistema de busca`
6. `feat: implementação dos filtros (área, cidade, tecnologia)`
7. `feat: configuração do Dark Mode`
8. `feat: ajustes de responsividade`
9. `style: melhorias visuais e animações`
10. `docs: criação do README e documentação`

---

## 🎓 Contexto Acadêmico

**Disciplina**: Web Development / Front-End Design  
**Curso**: Engenharia de Software  
**Instituição**: FIAP  
**Projeto**: Global Solution 2025  
**Tema**: O Futuro do Trabalho - Conectando pessoas, competências e propósito por meio da tecnologia

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos como parte da Global Solution 2025 da FIAP.

---

## 🙏 Agradecimentos

- **FIAP** - Pela proposta desafiadora da Global Solution
- **Professor(a)** - Pela orientação durante o desenvolvimento
- **Equipe** - Pela colaboração e dedicação ao projeto

---

**Desenvolvido com ❤️ para a Global Solution 2025**
