import { writeFileSync } from "fs";
import { join } from "path";
import { generateFilename, getDataDirectory } from "./utils/fileUtils";
import type { HealthFacility } from "./types/HealthFacility";

// Fonction utilitaire pour échapper les chaînes pour le format CSV
const escapeCsvValue = (value: any): string => {
  if (value === null || value === undefined) {
    return '';
  }
  
  // Convertir les tableaux en chaîne JSON
  if (Array.isArray(value)) {
    value = JSON.stringify(value);
  }
  
  // Convertir les objets en chaîne JSON
  if (typeof value === 'object') {
    value = JSON.stringify(value);
  }
  
  // Convertir en chaîne et échapper les guillemets
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

type ExportOptions = {
  prefix?: string;
  location?: string;
  queryType?: string;
};

export function exportToCSV(
  data: HealthFacility[], 
  options: ExportOptions = {}
): string {
  if (!data || data.length === 0) {
    console.warn('Aucune donnée à exporter.');
    return '';
  }

  try {
    // Configuration des options
    const {
      prefix = 'export',
      location = 'Yaounde',
      queryType = 'hopitaux'
    } = options;

    // Obtenir les en-têtes de colonnes
    const headers = new Set<string>();
    data.forEach(item => {
      Object.keys(item).forEach(key => headers.add(key));
    });
    
    const headerArray = Array.from(headers);
    
    // Créer les lignes du CSV
    const csvRows = [
      headerArray.join(','), // En-tête
      ...data.map(row => 
        headerArray.map(field => 
          escapeCsvValue(row[field as keyof HealthFacility])
        ).join(',')
      )
    ];

    // Créer le nom du fichier avec la date
    const filename = generateFilename(
      `${prefix}_${location.toLowerCase()}_${queryType}`,
      'csv'
    );
    
    // Obtenir le répertoire de données et s'assurer qu'il existe
    const dataDir = getDataDirectory();
    const filePath = join(dataDir, filename);
    
    // Écrire le fichier
    writeFileSync(filePath, csvRows.join('\n'), 'utf-8');
    
    // Afficher les informations de sortie
    console.log('\n=== Résultats de l\'exportation ===');
    console.log('┌' + '─'.repeat(80) + '┐');
    console.log(`│ Dossier de sortie : ${dataDir}`);
    console.log(`│ Fichier généré    : ${filename}`);
    console.log(`│ Enregistrements   : ${data.length}`);
    console.log('└' + '─'.repeat(80) + '┘\n');
    
    return filePath;
  } catch (error) {
    console.error('Erreur lors de l\'exportation en CSV :', error);
    throw error;
  }
}
