const GEMINI_DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

const stripCodeFences = (value) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
};

const extractJsonText = (value) => {
  const stripped = stripCodeFences(value);
  const firstBrace = stripped.indexOf('{');
  const lastBrace = stripped.lastIndexOf('}');

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error('Gemini response did not contain valid JSON');
  }

  return stripped.slice(firstBrace, lastBrace + 1);
};

const parseImageInput = (imageBase64) => {
  if (typeof imageBase64 !== 'string' || imageBase64.length === 0) {
    throw new Error('A valid image payload is required for Gemini classification');
  }

  const dataUrlMatch = imageBase64.match(/^data:([^;]+);base64,(.+)$/i);

  if (dataUrlMatch) {
    return {
      mimeType: dataUrlMatch[1],
      data: dataUrlMatch[2],
    };
  }

  return {
    mimeType: 'image/jpeg',
    data: imageBase64,
  };
};

export const classifyComplaint = async (imageBase64, description) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const { mimeType, data } = parseImageInput(imageBase64);

  const prompt = [
    'You are classifying a college complaint for Green CSJMU AI.',
    'Analyze the image and the description.',
    'Return ONLY valid JSON in this exact shape:',
    '{ "category": "garbage|electricity|water|anti-ragging|hostel|environment", "priority": "low|medium|high", "summary": "one sentence summary" }',
    'No markdown, no code fences, no extra text.',
    `Complaint description: ${description || ''}`,
  ].join(' ');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_DEFAULT_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: prompt,
              },
              {
                inline_data: {
                  mime_type: mimeType,
                  data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API request failed with status ${response.status}: ${errorText}`);
  }

  const payload = await response.json();
  const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part?.text || '').join('') || '';

  if (!text) {
    throw new Error('Gemini API returned an empty response');
  }

  const jsonText = extractJsonText(text);

  let parsed;

  try {
    parsed = JSON.parse(jsonText);
  } catch (error) {
    throw new Error(`Failed to parse Gemini JSON response: ${error.message}`);
  }

  const allowedCategories = ['garbage', 'electricity', 'water', 'anti-ragging', 'hostel', 'environment'];
  const allowedPriorities = ['low', 'medium', 'high'];

  if (!allowedCategories.includes(parsed.category) || !allowedPriorities.includes(parsed.priority) || typeof parsed.summary !== 'string') {
    throw new Error('Gemini response JSON is missing required fields or contains invalid values');
  }

  return {
    category: parsed.category,
    priority: parsed.priority,
    summary: parsed.summary.trim(),
  };
};