// Requête Overpass simplifiée pour extraire les établissements de santé à Yaoundé
export const overpassQuery = `
[out:json][timeout:180];

// Zone de recherche (bbox de Yaoundé)
(
  // Recherche par type d'établissement
  node["amenity"~"hospital|clinic|doctors|dentist|pharmacy"](3.8,11.4,4.0,11.6);
  way["amenity"~"hospital|clinic|doctors|dentist|pharmacy"](3.8,11.4,4.0,11.6);
  
  // Recherche par balise healthcare
  node["healthcare"](3.8,11.4,4.0,11.6);
  way["healthcare"](3.8,11.4,4.0,11.6);
  
  // Recherche par nom (simplifié)
  node["name"~"hôpital|hopital|clinique|santé|sante|medical|médical"](3.8,11.4,4.0,11.6);
  way["name"~"hôpital|hopital|clinique|santé|sante|medical|médical"](3.8,11.4,4.0,11.6);
);

// Récupérer les détails complets
(
  ._;
  >;
);

// Formater la sortie
out center tags qt;
`;