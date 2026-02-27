# 🎨 Design System Moderno - Storybook React

Um design system completo e moderno construído com React e Storybook, apresentando uma paleta de cores vibrante com gradientes, tipografia limpa e componentes reutilizáveis.

## ✨ Características

### 🎭 Design Moderno
- **Paleta de Cores Vibrante**: Gradientes e cores modernas (Azul-Roxo, Rosa, Ciano, etc.)
- **Tipografia Contemporânea**: Utiliza a fonte `Inter` para um visual limpo e profissional
- **Componentes Reutilizáveis**: Header, Button, Card, e Badge com múltiplas variantes
- **Efeitos Interativos**: Transições suaves e feedback visual em hover

### 🎨 Paleta de Cores

#### Gradientes Primários
- **Primary**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` (Azul para Roxo)
- **Danger**: `linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)` (Vermelho)
- **Success**: `linear-gradient(135deg, #51cf66 0%, #40c057 100%)` (Verde)
- **Warning**: `linear-gradient(135deg, #ffd93d 0%, #ffb700 100%)` (Amarelo)
- **Info**: `linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)` (Ciano)

#### Cores Neutras
- **Text Primary**: `#2d3436` (Cinza escuro)
- **Text Secondary**: `#636e72` (Cinza médio)
- **Background**: `#ffffff` (Branco)
- **Background Secondary**: `#f8f9fa` (Cinza claro)
- **Border**: `#e9ecef` (Cinza muito claro)

### 📝 Tipografia

- **Font Family**: Inter (sans-serif moderna)
- **Tamanhos**: XS (0.75rem) até 2XL (1.65rem)
- **Pesos**: Light (300) até Extrabold (800)
- **Espaçamento** com `letter-spacing` otimizado para legibilidade

### 🧩 Componentes

#### Header
- Logotipo com texto configurável
- Navegação responsiva
- Ícones de ação (busca, favoritos)
- Botão de chamada para ação
- 4 temas incluídos (olive, dark, light, blue)
- Suporte sticky

#### Button
- 5 variantes principais (primary, secondary, danger, success, warning)
- 3 tamanhos (sm, md, lg)
- Estados disabled e fullWidth
- Efeitos de hover e active

#### Card
- Suporte a imagem com zoom effect
- Badge de destaque
- Conteúdo flexível (título, descrição)
- Footer customizável
- 4 variantes visuais (default, elevated, outlined, gradient)
- Efeitos de hover

#### Badge
- 8 variantes de cor (primary, secondary, danger, success, warning, info, light, dark)
- 3 tamanhos (sm, md, lg)
- Perfeito para tags e status indicators

## 🚀 Como Iniciar

### Instalação

```bash
npm install
```

### Executar Storybook

```bash
npm run storybook
```

O Storybook será aberto em `http://localhost:6006`

### Build Storybook

```bash
npm run build-storybook
```

## 📁 Estrutura do Projeto

```
src/
├── assets/
│   └── logo_vizinhovirtual.svg
├── components/
│   ├── Header.jsx
│   ├── Header.css
│   ├── Header.stories.jsx
│   ├── Button.jsx
│   ├── Button.css
│   ├── Button.stories.jsx
│   ├── Card.jsx
│   ├── Card.css
│   ├── Card.stories.jsx
│   ├── Badge.jsx
│   ├── Badge.css
│   ├── Badge.stories.jsx
│   ├── DesignSystem.stories.jsx
│   └── global.css
```

## 🎯 Variáveis CSS Globais

O projeto inclui um conjunto completo de variáveis CSS para facilitar a customização:

```css
:root {
  /* Tipografia */
  --font-family-base: 'Inter', sans-serif;
  --font-size-base: 1rem;
  --font-weight-bold: 700;
  
  /* Cores */
  --color-primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --color-text-primary: #2d3436;
  
  /* Espaçamento */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* Sombras */
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.12);
  
  /* Transições */
  --transition-base: 0.2s ease;
}
```

## 🌐 Temas

### Header Themes
- **Olive**: Gradiente azul-roxo (padrão)
- **Dark**: Fundo escuro com destaque ciano
- **Light**: Fundo claro com texto escuro
- **Blue**: Gradiente ciano-azul

Todos os temas foram redesenhados com uma paleta moderna e vibrante!

## 🎪 Stories Disponíveis

### Header
- Padrão
- Tema Claro
- Tema Azul
- Sem Menu
- Sem Ícones
- Apenas Logo
- Sticky com Scroll

### Button
- Primary
- Secondary
- Danger
- Success
- Warning
- Tamanhos (sm, md, lg)
- Desabilitado
- Full Width
- Todos (showcase)

### Card
- Default
- Elevated
- Outlined
- Gradient
- Com Badge
- Com Footer
- Grade (6 cards)
- Sem Imagem

### Badge
- Todas as variantes
- Todos os tamanhos
- Exemplo em texto

### Design System
- Paleta de Cores (completa)
- Tipografia (tamanhos e pesos)
- Componentes (overview)

## 🎨 Customização

Para customizar o design system, edite as variáveis CSS em `src/components/global.css`:

```css
:root {
  --color-primary-start: #667eea;
  --color-primary-end: #764ba2;
  --font-family-base: 'Inter', sans-serif;
  /* ... mais variáveis */
}
```

Ou customize os componentes diretamente:

```jsx
<Button variant="primary" size="lg">
  Clique em mim
</Button>
```

## 📦 Dependências

- **React**: ^19.2.0
- **Storybook**: ^10.2.12
- **Vite**: ^7.3.1

## 🔧 Tecnologias

- React 19
- Storybook 10
- Vite 7
- CSS3 com Gradientes e Variáveis
- Google Fonts (Inter)

## 📱 Responsivo

Todos os componentes são totalmente responsivos e se adaptam a diferentes tamanhos de tela:
- Desktop (1200px+)
- Tablet (768px - 900px)
- Mobile (até 520px)

## 🎯 Próximos Passos

Ideias para expandir este design system:
- [ ] Componentes de Form (Input, Select, Checkbox)
- [ ] Componentes de Modal
- [ ] Componentes de Dropdown/Menu
- [ ] Componentes de Alert/Toast
- [ ] Componentes de Pagination
- [ ] Modo Dark Theme completo
- [ ] Animações avançadas

---

**Desenvolvido com ❤️ e ☕**

Paleta de cores moderna, tipografia limpa e componentes bem estruturados para seu próximo projeto!
