import { Card } from './Card';
import { Button } from './Button';

export default {
  title: 'Componentes/Card',
  component: Card,
  argTypes: {
    title: {
      control: 'text',
      description: 'Título do card'
    },
    description: {
      control: 'text',
      description: 'Descrição do card'
    },
    image: {
      control: 'text',
      description: 'URL da imagem'
    },
    badge: {
      control: 'text',
      description: 'Texto do badge'
    },
    variant: {
      control: 'select',
      options: ['default', 'elevated', 'outlined', 'gradient'],
      description: 'Estilo do card'
    },
    hover: {
      control: 'boolean',
      description: 'Ativar efeito de hover'
    }
  }
};

const Template = (args) => <Card {...args} />;

const placeholderImage = 'https://images.unsplash.com/photo-1579546180322-c5b1ba25b924?w=400&h=200&fit=crop';

export const Default = Template.bind({});
Default.args = {
  title: 'Card Padrão',
  description: 'Esta é uma descrição simples do card com design moderno.',
  image: placeholderImage,
  variant: 'default',
  hover: true
};

export const Elevated = Template.bind({});
Elevated.args = {
  title: 'Card Elevado',
  description: 'Este card tem uma sombra mais pronunciada para destaque.',
  image: placeholderImage,
  variant: 'elevated',
  hover: true
};

export const Outlined = Template.bind({});
Outlined.args = {
  title: 'Card com Borda',
  description: 'Este card possui uma borda colorida em destaque.',
  image: placeholderImage,
  variant: 'outlined',
  hover: true
};

export const Gradient = Template.bind({});
Gradient.args = {
  title: 'Card Gradiente',
  description: 'Este card tem um fundo com gradiente moderno.',
  image: placeholderImage,
  variant: 'gradient',
  hover: true
};

export const ComBadge = Template.bind({});
ComBadge.args = {
  title: 'Produto em Destaque',
  description: 'Este produto está em promoção especial com preço reduzido.',
  image: placeholderImage,
  badge: 'Promoção',
  variant: 'elevated',
  hover: true
};

export const ComFooter = Template.bind({});
ComFooter.args = {
  title: 'Card com Ação',
  description: 'Este card possui um footer com botão de ação.',
  image: placeholderImage,
  footer: (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button size="sm" variant="primary" style={{ flex: 1 }}>Saiba Mais</Button>
      <Button size="sm" variant="secondary" style={{ flex: 1 }}>Favoritar</Button>
    </div>
  ),
  variant: 'default',
  hover: true
};

export const Grade = () => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    padding: '2rem'
  }}>
    <Card
      title="Card 1"
      description="Primeira coluna de cards com design moderno."
      image={placeholderImage}
      badge="Novo"
      variant="default"
      hover={true}
    />
    <Card
      title="Card 2"
      description="Segunda coluna com um card elevado para destaque."
      image={placeholderImage}
      variant="elevated"
      hover={true}
    />
    <Card
      title="Card 3"
      description="Terceira coluna com card outlined em estilo moderno."
      image={placeholderImage}
      variant="outlined"
      hover={true}
    />
    <Card
      title="Card 4"
      description="Quarta coluna com gradiente e efeito hover."
      image={placeholderImage}
      badge="Popular"
      variant="gradient"
      hover={true}
    />
    <Card
      title="Card 5"
      description="Quinta coluna com footer e botão de ação."
      image={placeholderImage}
      footer={<Button size="sm" variant="primary" style={{ width: '100%' }}>Ver Mais</Button>}
      variant="default"
      hover={true}
    />
    <Card
      title="Card 6"
      description="Sexta coluna com todos os elementos combinados."
      image={placeholderImage}
      badge="Destaque"
      footer={<Button size="sm" variant="success" style={{ width: '100%' }}>Adicionar</Button>}
      variant="elevated"
      hover={true}
    />
  </div>
);

export const SemImagem = Template.bind({});
SemImagem.args = {
  title: 'Card sem Imagem',
  description: 'Este card não possui imagem, apenas conteúdo textual em um design limpo.',
  variant: 'default',
  footer: <Button size="sm" variant="primary" style={{ width: '100%' }}>Ação</Button>,
  hover: true
};
