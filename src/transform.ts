import type { HealthFacility } from "./types/HealthFacility";

// Fonction utilitaire pour extraire l'adresse des tags
const extractAddress = (tags: Record<string, string>): { adresse: string, quartier: string } => {
  const addressParts = [
    tags['addr:street'],
    tags['addr:housenumber'],
    tags['addr:postcode']
  ].filter(Boolean);

  return {
    adresse: addressParts.join(' ').trim() || 'Non spécifiée',
    quartier: tags['addr:suburb'] || tags['addr:quarter'] || 'Non spécifié'
  };
};

export function transformData(elements: any[]): HealthFacility[] {
  if (!elements || elements.length === 0) {
    console.warn('Aucun établissement de santé trouvé dans la zone spécifiée.');
    return [];
  }

  return elements
    .filter(el => {
      // Filtrer les éléments sans coordonnées ou sans tags
      const hasCoords = (el.lat && el.lon) || (el.center && el.center.lat && el.center.lon);
      const hasTags = el.tags && Object.keys(el.tags).length > 0;
      return hasCoords && hasTags;
    })
    .map((el) => {
      const tags = el.tags || {};
      const center = el.center || {};
      const lat = String(el.lat || center.lat || '');
      const lon = String(el.lon || center.lon || '');
      const { adresse, quartier } = extractAddress(tags);

      // Déterminer le type d'établissement
      let type = tags.amenity || tags.healthcare || 'healthcare';
      if (type === 'doctors') type = 'cabinet médical';
      if (type === 'pharmacy') type = 'pharmacie';
      if (type === 'hospital') type = 'hôpital';
      if (type === 'clinic') type = 'clinique';

      return {
        nom: tags.name || 'Non spécifié',
        type: type,
        telephone: tags['contact:phone'] || tags.phone || '',
        email: tags['contact:email'] || tags.email || '',
        site_web: tags['contact:website'] || tags.website || '',
        adresse: adresse,
        quartier: quartier,
        ville: 'Yaoundé',
        pays: 'Cameroun',
        localisation: lat && lon ? `${lat},${lon}` : ''
      };
    });
}
