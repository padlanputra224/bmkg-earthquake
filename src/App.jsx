import { useEffect, useState } from "react";
import Header from "./components/Header";
import EarthquakeCard from "./components/EarthquakeCard";
import ShakeMap from "./components/ShakeMap";
import Footer from "./components/Footer";

import { getLatestEarthquake } from "./services/bmkgApi";

function App() {

  const [earthquake, setEarthquake] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getLatestEarthquake();
      setEarthquake(data);
    }

    fetchData();
  }, []);

  return (
    <>

      <Header />

      <main className="max-w-7xl mx-auto p-8">

        <div className="grid lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1">
            <EarthquakeCard earthquake={earthquake} />
          </div>

          <div className="lg:col-span-2">
            <ShakeMap earthquake={earthquake} />
          </div>

        </div>

      </main>
      <Footer />

    </>
  );
}

export default App;