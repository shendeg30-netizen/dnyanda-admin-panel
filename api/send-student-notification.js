import { sendFcmToTopic } from './send-notification.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { studentId } = req.body || {};
  if (!studentId || !String(studentId).trim()) {
    return res.status(400).json({ error: 'Missing studentId' });
  }

  const sanitizedId = String(studentId).trim().replace(/[^a-zA-Z0-9-_.~%]/g, '_');
  return sendFcmToTopic(req, res, `student_${sanitizedId}`);
}
