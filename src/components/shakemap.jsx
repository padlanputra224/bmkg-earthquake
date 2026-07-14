function ShakeMap({ earthquake }) {

  if (!earthquake) {
    return <p>Loading...</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Shakemap
      </h2>

      <img
        src={`https://data.bmkg.go.id/DataMKG/TEWS/${earthquake.Shakemap}`}
        alt="Shakemap BMKG"
        className="rounded-xl w-full"
      />

    </div>
  );
}

export default ShakeMap;