import { useState } from 'react';
import { profile } from '../data.js';

const EMPTY = { name: '', email: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f) {
  const errors = {};
  if (f.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL.test(f.email)) errors.email = 'Please enter a valid email address.';
  if (f.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

// A controlled form. As the homework asks, a valid message is logged to the console.
function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentBy, setSentBy] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSentBy('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.target.elements[first].focus();
      return;
    }
    console.log('Contact form:', form);
    setSentBy(form.name.trim());
    setForm(EMPTY);
  }

  const field = (name, label, props, Tag = 'input') => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} value={form[name]} onChange={handleChange} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...props} />
      {errors[name] && <p id={`${name}-error`} className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <h1>Get in <span className="marker">touch</span></h1>
      <p className="lead">
        This form is a demonstration: it writes the message to the browser console and sends nothing. To reach me,
        email <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      <form className="card form" onSubmit={handleSubmit} noValidate>
        {field('name', 'Name', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('message', 'Message', { rows: 4 }, 'textarea')}
        <button type="submit">Send</button>
        <p className="success" role="status">{sentBy && `Thank you, ${sentBy}. Your message was logged to the console.`}</p>
      </form>
    </>
  );
}

export default Contact;
