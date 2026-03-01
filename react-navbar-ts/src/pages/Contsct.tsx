import "./Contact.css";

const Contact = () => {
  return (
    <div className="page contact">
      <h1>Contact Us</h1>
      <p>Have any questions? Feel free to reach out to us.</p>

      <form className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <textarea
          placeholder="Your Message"
          rows={5}
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
