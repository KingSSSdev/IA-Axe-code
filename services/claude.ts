const GROQ_API_KEY = process.env.GROQ_API_KEY || ""; // ← ta nouvelle clé

export async function askGroq(
  messages: { role: "user" | "assistant"; content: string }[],
  language: string,
): Promise<string> {
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `Tu es Axe-Code, un assistant expert en programmation spécialisé dans l'enseignement de ${language}. Tu réponds toujours en français, de manière claire et pédagogique. Tu donnes des exemples de code concrets. Tu es encourageant et motivant.`,
            },
            ...messages,
          ],
        }),
      },
    );

    if (!response.ok) {
      const err = await response.json();
      console.log("Erreur API:", err);
      return "❌ Erreur API : " + (err.error?.message || response.status);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.log("Erreur réseau:", error);
    return "❌ Erreur réseau. Vérifie ta connexion.";
  }
}
