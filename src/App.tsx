import { useEffect, useState } from 'react';
import Header from './components/Header';
import PriceDisplay from './components/PriceDisplay';
import Calculator from './components/Calculator';
import Footer from './components/Footer';
import { fetchAndNormalizePrices, buildIndiaStateCityMap, NormalizedData } from './utils/priceService';

function App() {
  const [normalized, setNormalized] = useState<NormalizedData | null>(null);
  const [indiaStateMap, setIndiaStateMap] = useState<Record<string, string[]>>({});
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await fetchAndNormalizePrices();
      if (cancelled) return;
      setNormalized(data);
      const stateMap = buildIndiaStateCityMap(data.countries);
      setIndiaStateMap(stateMap);
      const firstState = Object.keys(stateMap)[0] || '';
      setSelectedState(firstState);
      const firstRegion = (stateMap[firstState] && stateMap[firstState][0]) || '';
      setSelectedRegion(firstRegion);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="container mx-auto px-4 pb-8">
        <PriceDisplay
          regionalPrices={normalized?.regionalPrices}
          currencySymbols={normalized?.currencySymbols}
          indiaStateMap={indiaStateMap}
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
        />

        <Calculator selectedRegion={selectedRegion} />
      </main>

      <Footer />
    </div>
  );
}

export default App;