// fichier : sahinia/api/send-code.js
// C'est ici que la clé Brevo est cachée, pas dans web/index.html

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Email invalide' });
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      sender: { name: "Crepes", email: process.env.BREVO_FROM_EMAIL },
      to: [{ email: email }],
      subject: "Ton code SAHINIA : " + code,
      htmlContent: "<h1>SAHINIA</h1><p>Salut ! C'est Crepes, voici ton code :</p><h1 style='font-size:45px'>" + code + "</h1>"
    })
  });

  if (!response.ok) {
    return res.status(500).json({ error: 'Erreur Brevo' });
  }

  return res.status(200).json({ ok: true, code: code });
}