const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEFAULT_MODEL = 'deepseek-chat';

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, statusCode, payload) {
  setCors(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

module.exports = async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { message: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.DEEPSEEK_API_KEY;
  const expectedAccessCode = process.env.ACCESS_CODE;

  if (!apiKey) {
    sendJson(res, 500, { message: '服务端未配置 DEEPSEEK_API_KEY' });
    return;
  }

  if (!expectedAccessCode) {
    sendJson(res, 500, { message: '服务端未配置 ACCESS_CODE' });
    return;
  }

  const { prompt, accessCode } = req.body || {};

  if (!prompt || typeof prompt !== 'string') {
    sendJson(res, 400, { message: '缺少 prompt' });
    return;
  }

  if (!accessCode || accessCode !== expectedAccessCode) {
    sendJson(res, 401, { message: '部门口令不正确' });
    return;
  }

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || DEFAULT_MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1200,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      sendJson(res, response.status, {
        message: data.error?.message || data.message || 'DeepSeek 请求失败',
      });
      return;
    }

    sendJson(res, 200, {
      text: data.choices?.[0]?.message?.content || '',
    });
  } catch (error) {
    sendJson(res, 500, { message: error.message || '代理服务异常' });
  }
};
