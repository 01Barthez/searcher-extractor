import { fetchOverpassData } from "./overpass.ts";
import { transformData } from "./transform.ts";
import { exportToCSV } from "./exportCsv.ts";
import { EXPORT_CONFIG } from "./config/config.ts";


(async () => {
  try {
    console.log('Démarrage de l\'extraction des données...\n');
    
    // 1. Récupération des données brutes depuis Overpass
    console.log('Connexion à l\'API Overpass...');
    const rawData = await fetchOverpassData();
    
    // 2. Transformation des données
    console.log('Transformation des données...');
    const structuredData = transformData(rawData);
    
    // 3. Exportation des données
    console.log('Exportation des données...');
    const outputPath = exportToCSV(structuredData, {
      ...EXPORT_CONFIG,
      // On peut surcharger les options ici si nécessaire
      // Par exemple: location: 'Yaounde-Centre',
    });
    
    console.log('Extraction terminée avec succès !');
    console.log(`Fichier enregistré : ${outputPath}\n`);
    
  } catch (error: any) {
    console.error("\nUne erreur est survenue :", error.message);
    process.exit(1);
  }
})();
