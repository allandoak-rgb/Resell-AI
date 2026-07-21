// Gemini API client for Resell AI listing generation.
// Uses the multimodal Gemini 1.5 Flash model to analyze product photos
// and generate listing details.
//
// Requires: GOOGLE_API_KEY env var (sign up via the card in the dashboard)

const GEMINI_API =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

export interface ListingResult {
  title: string;
  description: string;
  category: string;
  condition: string;
  tags: string[];
  sellFast: number;
  maxCash: number;
}

function getApiKey(): string | null {
  return process.env.GOOGLE_API_KEY || null;
}

/**
 * Convert a File (from photo upload) to a base64 data URL.
 */
async function fileToBase64(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Call Gemini to analyze a product photo and generate listing data.
 * Returns structured listing data, or null if the API key isn't set
 * (caller should fall back to mock data).
 */
export async function generateListing(photo: File): Promise<ListingResult | null> {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const mimeType = photo.type || "image/jpeg";
  const base64 = await fileToBase64(photo);

  const prompt = `You are a reselling expert. Analyze this product photo and generate a complete listing optimized to sell on platforms like Vinted, Depop, and eBay.

Return your response as a valid JSON object with these exact fields:
- title: A catchy, search-optimized title (max 80 chars). Include brand, model, key features.
- description: A detailed description (3-5 sentences). Describe condition, features, style, and selling points. Use casual, friendly language that sounds human.
- category: One of "Women's Clothing", "Men's Clothing", "Shoes", "Accessories", "Electronics", "Phones", "Laptops"
- condition: One of "Brand new with tags", "Like new", "Very good", "Good", "Fair"
- tags: Array of 5-8 relevant hashtag-style tags (lowercase, no # symbol, e.g. "vintage", "y2k", "iphone")
- sellFast: A number — the price in USD that would sell this item within 7-14 days
- maxCash: A number — the maximum price in USD you could reasonably get (may take 14-30 days)

Respond ONLY with the JSON object, no markdown, no explanation.`;

  const response = await fetch(`${GEMINI_API}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType, data: base64 } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${err}`);
  }

  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No response from Gemini");

  // Extract JSON from the response (handle possible markdown wrapping)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Could not parse Gemini response");

  const result = JSON.parse(jsonMatch[0]) as ListingResult;

  // Validate required fields
  if (!result.title || !result.description || !result.category) {
    throw new Error("Incomplete listing data from Gemini");
  }

  return {
    title: String(result.title),
    description: String(result.description),
    category: String(result.category),
    condition: String(result.condition || "Very good"),
    tags: Array.isArray(result.tags) ? result.tags.map(String) : [],
    sellFast: Number(result.sellFast) || 0,
    maxCash: Number(result.maxCash) || 0,
  };
}
