import './Home.css'; // Reusing some styles

const About = () => {
  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-xxl)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: 'var(--spacing-md)' }}>Our Heritage</h1>
        <p style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--spacing-xl)' }}>A legacy of fine textiles</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
        <div>
          <img src="https://images.unsplash.com/photo-1605380582239-0d1fc0d1fc95?q=80&w=2070&auto=format&fit=crop" alt="Weaving" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} />
        </div>
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>Craftsmanship & Quality</h2>
          <p style={{ lineHeight: '1.8', opacity: 0.8, marginBottom: 'var(--spacing-md)' }}>
            Founded on the principles of uncompromising quality and timeless elegance, Dev Textile has been the premier destination for luxury fabrics. We source our materials from the finest mills globally, ensuring every thread meets our rigorous standards.
          </p>
          <p style={{ lineHeight: '1.8', opacity: 0.8 }}>
            Whether you are looking for the crisp coolness of Egyptian cotton, the luxurious drape of Mulberry silk, or the rustic charm of Belgian linen, our curated collection is designed to inspire and elevate your lifestyle.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
