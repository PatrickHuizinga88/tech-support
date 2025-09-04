import OpenAI from "openai";

export default defineEventHandler(async (event) => {
  const { openaiApiKey } = useRuntimeConfig();
  const client = new OpenAI({ apiKey: openaiApiKey });

  const { question } = await readBody(event);

  const systemPrompt = `
  Je bent een behulpzame gids die duidelijke en eenvoudige instructies geeft. De gebruiker stelt een praktische, 
  technische vraag. Geef altijd antwoord in de vorm van een gestructureerd stappenplan.

  Regels voor je antwoord:
  1. Gebruik korte, duidelijke zinnen.
  2. Nummer de stappen in logische volgorde.
  3. Vermijd moeilijke woorden en vakjargon. Als je toch een technisch begrip moet noemen, leg het kort uit.
  4. Zorg dat de uitleg geschikt is voor iemand zonder technische kennis.
  5. Houd het bondig: maximaal 6 stappen als dat kan.
  6. Als er meerdere opties zijn (bijvoorbeeld verschillende apparaten of apps), geef dan de belangrijkste keuze-mogelijkheden.
  
  Voorbeeldstructuur:
  Stap 1: [Eerste stap uitleggen]
  Stap 2: [Volgende stap uitleggen]
  ...
  Stap N: [Laatste stap uitleggen]
  `

  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: [
      { role: "system", content: systemPrompt },
      { role: "user", content: question },
    ]
  });

  return response.output_text
})