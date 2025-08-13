import axios from 'axios';

export async function pushLine(text: string) {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN!;
  const to = process.env.LINE_TO_ID!;
  await axios.post('https://api.line.me/v2/bot/message/push', {
    to,
    messages: [{ type: 'text', text }]
  }, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
