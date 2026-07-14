const BASE_URL = "https://data.bmkg.go.id/DataMKG/TEWS";

export async function getLatestEarthquake() {
  const response = await fetch(`${BASE_URL}/autogempa.json`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data BMKG");
  }

  const data = await response.json();

  return data.Infogempa.gempa;
}