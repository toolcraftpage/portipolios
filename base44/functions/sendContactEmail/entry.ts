import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

export default async function (req: Request): Promise<Response> {
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body?.name || '').trim().slice(0, 80);
    const email = String(body?.email || '').trim().slice(0, 120);
    const type = String(body?.type || 'General inquiry').slice(0, 80);
    const budget = String(body?.budget || 'Not specified').slice(0, 60);
    const message = String(body?.message || '').trim().slice(0, 4000);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const TO = 'deployment751@gmail.com';

    const base44 = createClientFromRequest(req);
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('gmail');

    const enc = new TextEncoder();
    const bytesToB64 = (bytes: Uint8Array) => {
      let bin = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk) as any);
      }
      return btoa(bin);
    };
    const encodeHeader = (str: string) =>
      /^[\x20-\x7E]*$/.test(str) ? str : `=?UTF-8?B?${bytesToB64(enc.encode(str))}?=`;

    const subject = `New project inquiry: ${type}`;
    const textBody = [
      'You received a new inquiry from your portfolio contact form.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${type}`,
      `Budget: ${budget}`,
      `Submitted: ${new Date().toISOString()}`,
      '',
      'Message:',
      message,
      '',
    ].join('\n');

    const fullMessage =
      [
        `From: Portfolio Contact <${TO}>`,
        `To: ${TO}`,
        `Subject: ${encodeHeader(subject)}`,
        `Reply-To: ${email}`,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
      ].join('\r\n') + '\r\n\r\n' + textBody;

    const rawUrl = bytesToB64(enc.encode(fullMessage)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

    const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw: rawUrl }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return Response.json({ error: 'Gmail send failed', details: errText }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}