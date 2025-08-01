export type HealthFacility = {
  nom: string;              // Nom de l'établissement
  type: string;             // Type d'établissement (hospital, clinic, pharmacy, etc.)
  telephone: string;        // Numéro de téléphone
  email: string;            // Adresse email
  site_web: string;         // Site web
  adresse: string;          // Adresse physique
  quartier: string;         // Quartier
  ville: string;            // Ville (Yaoundé par défaut)
  pays: string;             // Pays (Cameroun par défaut)
  localisation: string;     // Coordonnées GPS (lat,lon)
};
