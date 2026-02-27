import { Header } from './Header';

export default {
  title: 'Componentes/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Logo/nome do site'
    },
    color: {
      control: 'select',
      options: ['olive', 'dark', 'light', 'blue'],
      description: 'Tema do header'
    },
    sticky: {
      control: 'boolean',
      description: 'Fixar no topo ao rolar'
    },
    hasMenu: {
      control: 'boolean',
      description: 'Mostrar menu de navegação'
    },
    hasIcons: {
      control: 'boolean',
      description: 'Mostrar ícones (busca, favoritos)'
    },
    hasButton: {
      control: 'boolean',
      description: 'Mostrar botão de ação'
    },
    buttonText: {
      control: 'text',
      description: 'Texto do botão'
    }
  }
};

const Template = (args) => <Header {...args} />;

export const Padrão = Template.bind({});
Padrão.args = {
  title: 'VizinhoVirtual',
  color: 'olive',
  hasMenu: true,
  hasIcons: true,
  hasButton: true,
  buttonText: 'Entrar'
};

export const TemaClaro = Template.bind({});
TemaClaro.args = {
  title: 'Loja Online',
  color: 'light',
  hasMenu: true,
  hasIcons: true,
  hasButton: true,
  buttonText: 'Cadastrar'
};

export const TemaAzul = Template.bind({});
TemaAzul.args = {
  title: 'VizinhoVirtual',
  color: 'blue',
  hasMenu: true,
  hasIcons: true,
  hasButton: true,
  buttonText: 'Assinar'
};

export const SemMenu = Template.bind({});
SemMenu.args = {
  title: 'VizinhoVirtual',
  color: 'olive',
  hasMenu: false,
  hasIcons: true,
  hasButton: true
};

export const SemÍcones = Template.bind({});
SemÍcones.args = {
  title: 'VizinhoVirtual',
  color: 'light',
  hasMenu: true,
  hasIcons: false,
  hasButton: true
};

export const ApenasLogo = Template.bind({});
ApenasLogo.args = {
  title: 'VizinhoVirtual',
  color: 'olive',
  hasMenu: false,
  hasIcons: false,
  hasButton: false
};

export const StickyComScroll = () => (
  <div>
    <Header
      title="VizinhoVirtual"
      color="olive"
      sticky={true}
      hasMenu={true}
      hasIcons={true}
      hasButton={true}
    />
    <div style={{ height: '2000px', padding: '2rem', background: '#f5f5f5' }}>
      <h2>📜 Role para baixo para ver o header ficar fixo!</h2>
      <p>
        Este é um exemplo interativo onde você pode ver o header sticky funcionando.
        Observe como ele fica "grudado" no topo da página conforme você rola.
      </p>
      <div style={{ marginTop: '2rem' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              background: 'white',
              padding: '2rem',
              marginBottom: '1rem',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <h3>Seção {i + 1}</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
StickyComScroll.parameters = {
  layout: 'fullscreen'
};
