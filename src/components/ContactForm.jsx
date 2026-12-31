import { useState } from 'react';

const INITIAL_FORM = {
  nombre: '',
  email: '',
  mensaje: '',
  website: '', // honeypot anti-spam
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        // Si no devuelve JSON (por ejemplo al probar sin vercel dev)
      }

      if (!response.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            'No pudimos enviar el mensaje en este momento. Verificá que el backend esté activo en Vercel.'
        );
        return;
      }

      setStatus('success');
      setFeedback(
        '¡Gracias por escribirme! Tu mensaje fue enviado correctamente y te responderé a la brevedad.'
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        'Hubo un problema de conexión al enviar tu mensaje. Intentá nuevamente en unos instantes.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate={false}>
      {/* Campo oculto anti-spam (honeypot): no completar */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="website">Sitio web</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          placeholder="Tu nombre"
          required
          maxLength={120}
          value={form.nombre}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Correo Electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="tu@email.com"
          required
          maxLength={160}
          value={form.email}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
      </div>

      <div className="form-group">
        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          placeholder="Cuéntame sobre tu proyecto o idea..."
          required
          maxLength={4000}
          value={form.mensaje}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
      </div>

      <button
        type="submit"
        className="btn submit"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
      </button>

      {feedback && (
        <div
          className={`form-feedback ${status === 'success' ? 'success' : 'error'}`}
          role={status === 'error' ? 'alert' : 'status'}
        >
          {feedback}
        </div>
      )}
    </form>
  );
}
