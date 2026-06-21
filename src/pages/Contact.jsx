function Contact() {
  return (
    <section className="contact">

      <div className="contact-container">

        <h1>📡 Centro de Contacto</h1>

        <p>
          ¿Tenés consultas sobre figuras,
          preventas, envíos o productos?
          Nuestro equipo está listo para ayudarte.
        </p>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Nombre"
          />

          <input
            type="email"
            placeholder="Email"
          />

          <textarea
            rows="6"
            placeholder="Escribí tu mensaje..."
          />

          <button type="submit">
            Enviar Mensaje
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;