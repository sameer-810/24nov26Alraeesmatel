// Validation for the contact form, shared by the browser form and the API route.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

const text = (value) => (typeof value === 'string' ? value.trim() : '');

export const emptyEnquiry = { name: '', company: '', phone: '', email: '', product: '', message: '' };

// Returns { data, errors } where errors maps field name -> message (empty object when valid).
export function validateEnquiry(input) {
  const data = {
    name: text(input?.name),
    company: text(input?.company),
    phone: text(input?.phone),
    email: text(input?.email).toLowerCase(),
    product: text(input?.product),
    message: text(input?.message),
  };
  const errors = {};

  if (data.name.length < 2) errors.name = 'Please enter your name.';
  else if (data.name.length > 80) errors.name = 'Name is too long (80 characters max).';

  if (data.company.length > 120) errors.company = 'Company name is too long (120 characters max).';

  if (!PHONE.test(data.phone) || data.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (data.email && (!EMAIL.test(data.email) || data.email.length > 120)) {
    errors.email = 'Please enter a valid email address, or leave it empty.';
  }

  if (data.product.length > 120) errors.product = 'Please choose a product from the list.';

  if (data.message.length < 10) errors.message = 'Please tell us a little about your project (10 characters min).';
  else if (data.message.length > 2000) errors.message = 'Message is too long (2000 characters max).';

  return { data, errors };
}
