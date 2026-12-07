import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { contents, systemInstruction, generationConfig, model } = body || {};

    if (!contents) {
      return NextResponse.json(
        { error: "Missing 'contents' in request payload." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const config = {};

    const systemText =
      typeof systemInstruction === "string"
        ? systemInstruction
        : systemInstruction?.parts?.map((p) => p.text).filter(Boolean).join("\n");

    if (systemText) {
      config.systemInstruction = systemText;
    }
    if (generationConfig?.responseMimeType) {
      config.responseMimeType = generationConfig.responseMimeType;
    }
    if (generationConfig?.responseSchema) {
      config.responseSchema = generationConfig.responseSchema;
    }

    const response = await ai.models.generateContent({
      model: model || "gemini-3.5-flash-lite",
      contents,
      ...(Object.keys(config).length > 0 ? { config } : {}),
    });

    const text = response?.text;
    if (!text) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ text });
  } catch (err) {
    const status =
      typeof err?.status === "number"
        ? err.status
        : typeof err?.statusCode === "number"
        ? err.statusCode
        : 500;

    return NextResponse.json(
      { error: err?.message || "Failed to generate content from Gemini." },
      { status }
    );
  }
}

