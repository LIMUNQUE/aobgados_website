import { useState } from 'react';

export function useContactForm() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production: call your API here
    setSent(true);
  };

  const resetForm = () => {
    setSent(false);
    setForm({ nombre: '', email: '', mensaje: '' });
  };

  return { form, sent, handleChange, handleSubmit, resetForm };
}
