# 🏥 Remédios - Assistente para Terceira Idade

Um aplicativo web desenvolvido especialmente para usuários da terceira idade, focado em facilitar o gerenciamento de medicamentos, consultas médicas e contatos de emergência.

## ✨ Características

### 🎯 **Interface Amigável**

- **Ícones grandes** (8x8) para fácil visualização
- **Tema azul suave** e agradável aos olhos
- **Botões grandes** e espaçados para facilitar o toque
- **Navegação simples** na parte inferior da tela
- **Texto legível** com tamanhos apropriados

### 📱 **Funcionalidades Principais**

#### 🏠 **Tela Inicial**

- Saudação personalizada
- Lista de remédios do dia com horários
- Botões para marcar medicamentos como "tomado"
- Próximas consultas médicas agendadas

#### 💊 **Gerenciamento de Remédios**

- Lista completa de medicamentos cadastrados
- Horários específicos para cada remédio
- Controle de medicação tomada/não tomada
- Opção para adicionar novos medicamentos

#### 📅 **Consultas Médicas**

- Lista de consultas agendadas
- Informações do médico e especialidade
- Data e horário das consultas
- Funcionalidade para agendar novas consultas

#### 🚨 **Contatos de Emergência**

- Lista de contatos importantes (família, SAMU, hospital)
- Botões diretos para fazer ligações
- Números de emergência destacados
- Opção para adicionar novos contatos

#### 👤 **Perfil do Usuário**

- Informações pessoais
- Acesso a configurações
- Histórico de saúde
- Opções de segurança

## 🛠 **Tecnologias Utilizadas**

- **Next.js 15** - Framework React com App Router
- **React 19** - Biblioteca de interface de usuário
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework de CSS utilitário
- **shadcn/ui** - Componentes de interface
- **Lucide React** - Biblioteca de ícones

## 🚀 **Como Executar**

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]
cd remedios

# Instale as dependências
npm install

# Execute o projeto em modo de desenvolvimento
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

### Scripts Disponíveis

```bash
npm run dev     # Executa em modo de desenvolvimento
npm run build   # Cria build de produção
npm run start   # Executa build de produção
npm run lint    # Executa o linter
```

## 🎨 **Design System**

### Cores

- **Azul Principal:** `#2563eb` (blue-600)
- **Azul Claro:** `#dbeafe` (blue-100)
- **Verde:** `#22c55e` (green-500) - Para ações positivas
- **Vermelho:** `#ef4444` (red-500) - Para emergências
- **Roxo:** `#a855f7` (purple-500) - Para consultas
- **Laranja:** `#f97316` (orange-500) - Para perfil

### Tipografia

- **Títulos:** 24px-32px, font-weight: bold
- **Subtítulos:** 18px-20px, font-weight: semibold
- **Texto:** 16px, font-weight: normal
- **Botões:** 16px-18px, font-weight: semibold

### Espaçamento

- **Padding padrão:** 16px-24px
- **Margem entre elementos:** 12px-24px
- **Altura mínima de botões:** 48px

## ♿ **Acessibilidade**

O aplicativo foi desenvolvido seguindo as melhores práticas de acessibilidade:

- **Contraste adequado** entre texto e fundo
- **Botões grandes** (mínimo 48px) para facilitar o toque
- **Navegação por teclado** suportada
- **Labels descritivos** para screen readers
- **Ícones acompanhados de texto** para melhor compreensão
- **Cores não são o único meio** de transmitir informação

## 📱 **Responsividade**

O aplicativo é totalmente responsivo e otimizado para:

- **Dispositivos móveis** (320px+)
- **Tablets** (768px+)
- **Desktops** (1024px+)

## 🔧 **Estrutura do Projeto**

```
src/
├── app/
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Página principal
├── components/
│   └── ui/
│       ├── accessibility-button.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── label.tsx
└── lib/
    └── utils.ts             # Utilitários
```

## 🤝 **Contribuição**

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 **Licença**

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 **Equipe**

Desenvolvido com ❤️ para melhorar a qualidade de vida da terceira idade.

---

**Nota:** Este aplicativo foi desenvolvido especificamente para usuários da terceira idade, priorizando simplicidade, clareza e facilidade de uso em todos os aspectos da interface.
