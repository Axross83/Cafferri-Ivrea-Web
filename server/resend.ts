// Resend Integration for Cafferri Store contact form emails
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email};
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
// Always call this function again to get a fresh client.
export async function getUncachableResendClient() {
  const {apiKey, fromEmail} = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail
  };
}

export async function sendContactEmail(name: string, email: string, message: string) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  // Use verified domain email or fallback to Resend test domain
  // Once you verify capsulecaffeivrea.com in Resend, change this to: info@capsulecaffeivrea.com
  const senderEmail = fromEmail && fromEmail.includes('@') && fromEmail.split('@')[1] 
    ? fromEmail 
    : 'onboarding@resend.dev';
  
  await client.emails.send({
    from: senderEmail,
    to: 'caffescorpione@live.it',
    replyTo: email, // So you can reply directly to the customer
    subject: `Nuovo messaggio da ${name} - Cafferri Store`,
    text: `Nome: ${name}\nEmail: ${email}\n\nMessaggio:\n${message}`,
    html: `
      <h2>Nuovo messaggio dal sito Cafferri Store</h2>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <hr />
      <p><strong>Messaggio:</strong></p>
      <p>${message.replace(/\n/g, '<br />')}</p>
    `
  });
}
