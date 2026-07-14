import {
  Calendar,
  Clock,
  Activity,
  MapPin,
  Mountain,
  AlertTriangle,
} from "lucide-react";

function EarthquakeCard({ earthquake }) {
  if (!earthquake) {
    return <p>Loading...</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Data Gempa Terbaru
      </h2>

      <div className="space-y-4">

        <div className="flex items-center gap-3">
          <Calendar size={20} />
          <span>
            <b>Tanggal :</b> {earthquake.Tanggal}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Clock size={20} />
          <span>
            <b>Jam :</b> {earthquake.Jam}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Activity size={20} />
          <span>
            <b>Magnitude :</b> {earthquake.Magnitude} SR
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Mountain size={20} />
          <span>
            <b>Kedalaman :</b> {earthquake.Kedalaman}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin size={20} />
          <span>
            <b>Koordinat :</b> {earthquake.Coordinates}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <AlertTriangle size={20} />
          <span>
            <b>Wilayah :</b> {earthquake.Wilayah}
          </span>
        </div>

        <div>
          <b>Potensi</b>
          <p>{earthquake.Potensi}</p>
        </div>

        <div>
          <b>Dirasakan</b>
          <p>{earthquake.Dirasakan}</p>
        </div>

      </div>

    </div>
  );
}

export default EarthquakeCard;