export default {
  title: 'Design System/Paleta de Cores',
  parameters: {
    layout: 'fullscreen',
  },
};

const ColorBox = ({ color, name, code }) => (
  <div style={{ marginBottom: '2rem' }}>
    <div
      style={{
        width: '100%',
        height: '120px',
        background: color,
        borderRadius: '8px',
        marginBottom: '1rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    />
    <h4 style={{ margin: '0 0 0.5rem 0' }}>{name}</h4>
    <code style={{ 
      background: '#f5f7fa', 
      padding: '0.4rem 0.8rem', 
      borderRadius: '4px',
      display: 'inline-block',
      fontFamily: 'monospace',
      fontSize: '0.85rem'
    }}>
      {code}
    </code>
  </div>
);

const GradientBox = ({ gradient, name, code }) => (
  <div style={{ marginBottom: '2rem' }}>
    <div
      style={{
        width: '100%',
        height: '120px',
        background: gradient,
        borderRadius: '8px',
        marginBottom: '1rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    />
    <h4 style={{ margin: '0 0 0.5rem 0' }}>{name}</h4>
    <code style={{ 
      background: '#f5f7fa', 
      padding: '0.4rem 0.8rem', 
      borderRadius: '4px',
      display: 'inline-block',
      fontFamily: 'monospace',
      fontSize: '0.85rem'
    }}>
      {code}
    </code>
  </div>
);

export const Palete = () => (
  <div style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
    <h1 style={{ marginBottom: '3rem' }}>Paleta de Cores - Design System Moderno</h1>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Gradientes Primários</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem'
      }}>
        <GradientBox
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          name="Primary Gradient"
          code="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        />
        <GradientBox
          gradient="linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)"
          name="Danger Gradient"
          code="linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)"
        />
        <GradientBox
          gradient="linear-gradient(135deg, #51cf66 0%, #40c057 100%)"
          name="Success Gradient"
          code="linear-gradient(135deg, #51cf66 0%, #40c057 100%)"
        />
        <GradientBox
          gradient="linear-gradient(135deg, #ffd93d 0%, #ffb700 100%)"
          name="Warning Gradient"
          code="linear-gradient(135deg, #ffd93d 0%, #ffb700 100%)"
        />
        <GradientBox
          gradient="linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)"
          name="Info Gradient"
          code="linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)"
        />
      </div>
    </div>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Cores Sólidas</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem'
      }}>
        <ColorBox
          color="#667eea"
          name="Primary Blue"
          code="#667eea"
        />
        <ColorBox
          color="#764ba2"
          name="Primary Purple"
          code="#764ba2"
        />
        <ColorBox
          color="#ff6b9d"
          name="Secondary Pink"
          code="#ff6b9d"
        />
        <ColorBox
          color="#2d3436"
          name="Text Primary"
          code="#2d3436"
        />
        <ColorBox
          color="#636e72"
          name="Text Secondary"
          code="#636e72"
        />
        <ColorBox
          color="#ffffff"
          name="White"
          code="#ffffff"
          style={{ border: '1px solid #e9ecef' }}
        />
        <ColorBox
          color="#f8f9fa"
          name="Background Secondary"
          code="#f8f9fa"
        />
        <ColorBox
          color="#e9ecef"
          name="Border"
          code="#e9ecef"
        />
      </div>
    </div>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Nuances de Status</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem'
      }}>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Danger</h4>
          <ColorBox color="#ff6b6b" name="Lighter" code="#ff6b6b" />
          <ColorBox color="#ff5252" name="Darker" code="#ff5252" />
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Success</h4>
          <ColorBox color="#51cf66" name="Lighter" code="#51cf66" />
          <ColorBox color="#40c057" name="Darker" code="#40c057" />
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Warning</h4>
          <ColorBox color="#ffd93d" name="Lighter" code="#ffd93d" />
          <ColorBox color="#ffb700" name="Darker" code="#ffb700" />
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Info</h4>
          <ColorBox color="#00d4ff" name="Lighter" code="#00d4ff" />
          <ColorBox color="#0099ff" name="Darker" code="#0099ff" />
        </div>
      </div>
    </div>
  </div>
);

export const Tipografia = () => (
  <div style={{ padding: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
    <h1 style={{ marginBottom: '3rem' }}>Tipografia</h1>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Font Family</h2>
      <p style={{ 
        fontSize: '1.05rem',
        lineHeight: '1.8',
        color: '#636e72'
      }}>
        A tipografia do design system utiliza <strong>Inter</strong>, uma fonte sans-serif moderna,
        limpa e legível. Inter foi escolhida por sua excelente legibilidade em diferentes tamanhos
        e sua capacidade de funcionamento em qualquer dispositivo.
      </p>
      <div style={{
        background: '#f8f9fa',
        padding: '2rem',
        borderRadius: '8px',
        marginTop: '1.5rem',
        fontFamily: '"Inter", sans-serif',
      }}>
        <p style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600 }}>
          "Uma boa tipografia passa despercebida, mas uma ruim é imediatamente notada."
        </p>
      </div>
    </div>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Tamanhos</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>2XL / 1.65rem</p>
          <h1 style={{ fontSize: '1.65rem', margin: 0 }}>Heading 1 - Tamanho 2XL</h1>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>XL / 1.35rem</p>
          <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Heading 2 - Tamanho XL</h2>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>LG / 1.15rem</p>
          <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Heading 3 - Tamanho Large</h3>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>Base / 1rem (Padrão)</p>
          <p style={{ fontSize: '1rem', margin: 0 }}>Parágrafo normal - Tamanho Base</p>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>SM / 0.85rem</p>
          <p style={{ fontSize: '0.85rem', margin: 0 }}>Texto pequeno - Tamanho Small</p>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.5rem' }}>XS / 0.75rem</p>
          <p style={{ fontSize: '0.75rem', margin: 0 }}>Texto extra pequeno - Tamanho XS</p>
        </div>
      </div>
    </div>

    <div style={{ marginBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Font Weights</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <p style={{ fontWeight: 300, fontSize: '1.05rem' }}>Light - Font Weight 300</p>
        <p style={{ fontWeight: 400, fontSize: '1.05rem' }}>Normal - Font Weight 400</p>
        <p style={{ fontWeight: 500, fontSize: '1.05rem' }}>Medium - Font Weight 500</p>
        <p style={{ fontWeight: 600, fontSize: '1.05rem' }}>Semibold - Font Weight 600</p>
        <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>Bold - Font Weight 700</p>
        <p style={{ fontWeight: 800, fontSize: '1.05rem' }}>Extrabold - Font Weight 800</p>
      </div>
    </div>
  </div>
);

export const Componentes = () => (
  <div style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
    <h1 style={{ marginBottom: '3rem' }}>Componentes do Design System</h1>
    
    <div style={{ display: 'grid', gap: '2rem' }}>
      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '12px',
        border: '2px solid #e9ecef'
      }}>
        <h3 style={{ marginTop: 0 }}>Header</h3>
        <p>Componente de cabeçalho com navegação, logotipo e ações. Suporta múltiplos temas com gradientes modernos.</p>
      </div>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '12px',
        border: '2px solid #e9ecef'
      }}>
        <h3 style={{ marginTop: 0 }}>Button</h3>
        <p>Botões com múltiplas variantes (primary, secondary, danger, success, warning), tamanhos e estados.</p>
      </div>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '12px',
        border: '2px solid #e9ecef'
      }}>
        <h3 style={{ marginTop: 0 }}>Card</h3>
        <p>Componente de cartão com suporte a imagem, badge, conteúdo e footer. Múltiplas variantes visuais.</p>
      </div>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '12px',
        border: '2px solid #e9ecef'
      }}>
        <h3 style={{ marginTop: 0 }}>Badge</h3>
        <p>Pequenos indicadores visuais para status, tags e notificações com múltiplas variantes de cor.</p>
      </div>
    </div>
  </div>
);
