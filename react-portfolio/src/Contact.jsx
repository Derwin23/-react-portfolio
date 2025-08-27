import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const confirmSubmit = window.confirm("Are you sure you want to send this message?");
    if (confirmSubmit) {
      alert("Thank you for your message! I'll get back to you soon.");
      e.target.reset();
    }
  };

  return (
    <section className="contact-container" id="contactSection">
      <h2 className="section-title">Get In Touch</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" id="name" name="name" className="form-input" placeholder="Your name" required />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" id="email" name="email" className="form-input" placeholder="Your email address" required />
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea id="message" name="message" className="form-input" placeholder="How can I help you?" required></textarea>
        </div>

        <div>
          <button type="submit" className="submit-btn">Send Message</button>
        </div>
      </form>
    </section>
  );
};

export default Contact;