import Calculator from "./calculator";

// Read the default values at request time, so they can be changed with
// environment variables (docker-compose.yml) without rebuilding the image.
export const dynamic = "force-dynamic";

const DEFAULTS = {
  prixEuro: ["DEFAULT_PRIX_EURO", "258"],
  tauxAnnulations: ["DEFAULT_TAUX_ANNULATIONS", "30"],
  tauxRetour: ["DEFAULT_TAUX_RETOUR", "30"],
  coutRetour: ["DEFAULT_COUT_RETOUR", "250"],
  minusTransport: ["DEFAULT_MINUS_TRANSPORT", "150"],
  emballage: ["DEFAULT_EMBALLAGE", "50"],
  costFacebookAds: ["DEFAULT_COST_FACEBOOK_ADS", "1"],
  marge: ["DEFAULT_MARGE", "1000"],
};

function readDefaults() {
  const values = {};
  for (const [field, [envName, fallback]] of Object.entries(DEFAULTS)) {
    const raw = (process.env[envName] || "").trim();
    values[field] = raw !== "" && Number.isFinite(Number(raw)) ? raw : fallback;
  }
  return values;
}

export default function Page() {
  return <Calculator defaults={readDefaults()} />;
}
