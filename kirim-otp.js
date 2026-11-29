export default async function handler(req) {
  // Ganti dengan TOKEN BARU kamu
  const TOKEN = "7369020772:AAHDY1cM6sIlsLZ7LfzJLnh0TQCJnWuvkpA";
  const CHAT_ID = "7431131436";

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false }), { status: 405 });
  }

  const { text } = await req.json();
  
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT_ID, text: text })
  });

  const hasil = await res.json();
  return Response.json(hasil);
}
