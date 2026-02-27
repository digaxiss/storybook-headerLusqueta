import { Badge } from './Badge';

export default {
  title: 'Componentes/Badge',
  component: Badge,
  argTypes: {
    children: {
      control: 'text',
      description: 'Texto do badge'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'success', 'warning', 'info', 'light', 'dark'],
      description: 'Estilo do badge'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamanho do badge'
    }
  }
};

const Template = (args) => <Badge {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  children: 'Primary',
  variant: 'primary',
  size: 'md'
};

export const Secondary = Template.bind({});
Secondary.args = {
  children: 'Secondary',
  variant: 'secondary',
  size: 'md'
};

export const Danger = Template.bind({});
Danger.args = {
  children: 'Danger',
  variant: 'danger',
  size: 'md'
};

export const Success = Template.bind({});
Success.args = {
  children: 'Success',
  variant: 'success',
  size: 'md'
};

export const Warning = Template.bind({});
Warning.args = {
  children: 'Warning',
  variant: 'warning',
  size: 'md'
};

export const Info = Template.bind({});
Info.args = {
  children: 'Info',
  variant: 'info',
  size: 'md'
};

export const Light = Template.bind({});
Light.args = {
  children: 'Light',
  variant: 'light',
  size: 'md'
};

export const Dark = Template.bind({});
Dark.args = {
  children: 'Dark',
  variant: 'dark',
  size: 'md'
};

export const Todos = () => (
  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', padding: '2rem' }}>
    <Badge variant="primary">Primary</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="danger">Danger</Badge>
    <Badge variant="success">Success</Badge>
    <Badge variant="warning">Warning</Badge>
    <Badge variant="info">Info</Badge>
    <Badge variant="light">Light</Badge>
    <Badge variant="dark">Dark</Badge>
  </div>
);

export const Tamanhos = () => (
  <div style={{
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: '2rem'
  }}>
    <div>
      <h4>Pequeno</h4>
      <Badge size="sm" variant="primary">Small</Badge>
    </div>
    <div>
      <h4>Médio</h4>
      <Badge size="md" variant="primary">Medium</Badge>
    </div>
    <div>
      <h4>Grande</h4>
      <Badge size="lg" variant="primary">Large</Badge>
    </div>
  </div>
);

export const EmTexto = () => (
  <p style={{ padding: '2rem', fontSize: '1.05rem', lineHeight: '1.8' }}>
    Este é um exemplo de badge integrado <Badge variant="success">Novo</Badge> em um parágrafo de texto. Você pode usar badges para destacar <Badge variant="warning">informações importantes</Badge> ou status de <Badge variant="info">elementos</Badge>.
  </p>
);
