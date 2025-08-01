import axios from "axios";
import { overpassQuery } from "./query/overpassQuery";

export async function fetchOverpassData(): Promise<any[]> {
  console.log('Lancement de la requête Overpass API...');
  const startTime = Date.now();

  try {
    console.log('Envoi de la requête...');

    const response = await axios.post("https://overpass-api.de/api/interpreter", overpassQuery, {
      headers: { "Content-Type": "text/plain" },
      timeout: 60_000,
    });

    if (response.status !== 200 && response.status !== 201) {
      console.error(`Erreur HTTP : ${response.status} ${response.statusText}`);
      process.exit(1);
    }

    const data = response.data;
    if (!data.elements || !Array.isArray(data.elements)) {
      console.error('Réponse invalide : absence de la clé "elements" ou format incorrect.');
      process.exit(1);
    }

    console.log(`Succès : ${data.elements.length} éléments reçus.`);
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`Durée de la requête : ${duration} secondes.`);


    return response.data.elements;

  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.error(
        `Erreur lors de la requête HTTP : ${error.response?.status ?? 'N/A'} - ${error.response?.statusText ?? error.message
        }`,
      );
    } else {
      console.error(`Erreur inattendue : ${error.message}`);
    }
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}
