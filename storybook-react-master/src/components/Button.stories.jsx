import { Button } from './Button';

export default {
  title: 'Componentes/Button',
  component: Button,
  argTypes: {
    children: {
      control: 'text',
      description: 'Text do botão'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'success', 'warning'],
      description: 'Estilo visual do botão'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamanho do botão'
    },
    fullWidth: {
      control: 'boolean',
      description: 'Ocupar largura completa do container'
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilitar botão'
    }
  }
};

const Template = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  children: 'Clique em mim',
  variant: 'primary',
  size: 'md'
};

export const Secondary = Template.bind({});
Secondary.args = {
  children: 'Botão Secundário',
  variant: 'secondary',
  size: 'md'
};

export const Danger = Template.bind({});
Danger.args = {
  children: 'Deletar',
  variant: 'danger',
  size: 'md'
};

export const Success = Template.bind({});
Success.args = {
  children: 'Confirmar',
  variant: 'success',
  size: 'md'
};

export const Warning = Template.bind({});
Warning.args = {
  children: 'Atenção',
  variant: 'warning',
  size: 'md'
};

export const Tamanhos = () => (
  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
    <Button size="sm" variant="primary">Pequeno</Button>
    <Button size="md" variant="primary">Médio</Button>
    <Button size="lg" variant="primary">Grande</Button>
  </div>
);

export const Desabilitado = Template.bind({});
Desabilitado.args = {
  children: 'Desabilitado',
  variant: 'primary',
  disabled: true
};

export const FullWidth = Template.bind({});
FullWidth.args = {
  children: 'Largura Completa',
  variant: 'primary',
  fullWidth: true
};

export const Todos = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '2rem' }}>
    <div>
      <h3>Variantes</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="success">Success</Button>
        <Button variant="warning">Warning</Button>
      </div>
    </div>
    <div>
      <h3>Tamanhos</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
    </div>
    <div>
      <h3>Estados</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button>Normal</Button>
        <Button disabled>Desabilitado</Button>
      </div>
    </div>
  </div>
);
