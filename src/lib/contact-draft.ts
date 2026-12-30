export type ContactDraft = { name: string; email: string; subject: string; message: string };

export function prepareContactDraft(recipient: string, data: ContactDraft) {
  const name = data.name.trim();
  const email = data.email.trim();
  const subject = data.subject.trim().replace(/[\r\n]+/g, ' ') || 'Portfolio Contact';
  const message = data.message.trim();
  if (!name || !/^[^\s@]+@[^\s@]+$/.test(email) || !message) return null;
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  return {
    text: `To: ${recipient}\nSubject: ${subject}\n\n${body}`,
    url: `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
