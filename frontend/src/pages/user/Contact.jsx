const Contact = () => {
  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-xxl)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: 'var(--spacing-md)' }}>Get in Touch</h1>
        <p style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--spacing-xl)' }}>We'd love to hear from you</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-xl)' }}>
        <div style={{ backgroundColor: 'var(--color-white)', padding: 'var(--spacing-xl)', border: '1px solid var(--color-border)' }}>
          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>Send Message</button>
          </form>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>Studio</h3>
            <p style={{ opacity: 0.8, lineHeight: '1.6' }}>123 Textile Avenue<br/>Fashion District<br/>New York, NY 10001</p>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>Contact</h3>
            <p style={{ opacity: 0.8, lineHeight: '1.6' }}>hello@devtextile.com<br/>+1 (555) 123-4567</p>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>Hours</h3>
            <p style={{ opacity: 0.8, lineHeight: '1.6' }}>Monday - Friday: 9am - 6pm<br/>Weekend: By appointment only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
