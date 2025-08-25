import React, { useState, useRef, useEffect } from 'react';
import { TrendingUp, MapPin } from 'lucide-react';
import { RegionalPrices, MetalPrice } from '../types';

type Props = {
  regionalPrices?: RegionalPrices | unknown;
  currencySymbols?: Record<string, string>;
  indiaStateMap: Record<string, string[]>;
  selectedState: string;
  setSelectedState: (s: string) => void;
  selectedRegion: string;
  setSelectedRegion: (r: string) => void;
};

const PriceDisplay: React.FC<Props> = ({ regionalPrices = {}, currencySymbols = {}, indiaStateMap, selectedState, setSelectedState, selectedRegion, setSelectedRegion }) => {
  const rp = regionalPrices as RegionalPrices;
  const stateKeys = Object.keys(indiaStateMap || {});
  const [tempState, setTempState] = useState<string>(selectedState || 'All');
  const [tempRegion, setTempRegion] = useState<string>(() => {
    if (selectedState === 'All' || !selectedState) return 'All';
    const arr = indiaStateMap[selectedState] || [];
    return selectedRegion || arr[0] || 'All';
  });
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    // sync temps when external selection changes
    if (selectedState && selectedState !== tempState) setTempState(selectedState);
    if (selectedRegion !== undefined && selectedRegion !== tempRegion) setTempRegion(selectedRegion || 'All');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedState, selectedRegion]);

  const commitSelection = (newState: string, newRegion: string | null) => {
    // newRegion === null means multiple regions (All cities or All states)
    setSelectedState(newState);
    setSelectedRegion(newRegion || '');

    // scroll to first visible card when multiple; when single, scroll to it
    requestAnimationFrame(() => {
      if (!newRegion) {
        // scroll to top of the price area
        const firstKey = Object.keys(rp)[0];
        const el = firstKey ? cardRefs.current[firstKey] : null;
        if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const el = cardRefs.current[newRegion];
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  // build reverse map: city -> state for nicer display when showing all states
  const cityToState: Record<string, string> = React.useMemo(() => {
    const m: Record<string, string> = {};
    for (const [state, cities] of Object.entries(indiaStateMap)) {
      for (const c of cities) m[c] = state;
    }
    return m;
  }, [indiaStateMap]);

  const regionsToRender = React.useMemo<[string, MetalPrice][]>(() => {
    const entries: Array<[string, MetalPrice]> = [];

    const pushIfExists = (key: string) => {
      const p = (rp as RegionalPrices)[key];
      if (p) entries.push([key, p as MetalPrice]);
    };

    // If state === 'All' => show one card per Indian state (main city)
    if (selectedState === 'All') {
      // for each state, push first city region if available
      for (const st of stateKeys) {
        const cities = indiaStateMap[st] || [];
        const first = cities[0];
        if (first) pushIfExists(first);
      }

      return entries;
    }

    // If a specific state is selected
    if (selectedState && selectedState !== 'All') {
      // city All (selectedRegion === '') -> show all cities for that state
      if (!selectedRegion) {
        const keys = indiaStateMap[selectedState] || [];
        keys.forEach(k => pushIfExists(k));
        return entries;
      }
      // single region selected -> render only that
      if (selectedRegion && rp[selectedRegion]) return [[selectedRegion, rp[selectedRegion] as MetalPrice]];
    }

    // default: show all regions
    return (Object.entries(rp) as [string, MetalPrice][]).filter(([, v]) => !!v);
  }, [rp, selectedState, selectedRegion, stateKeys, indiaStateMap]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center mb-6">
        <TrendingUp className="w-6 h-6 text-yellow-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-800">Current Market Prices</h2>
      </div>

      {/* India filters: state and city selectors (auto-apply) */}
      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <h4 className="font-semibold mb-3">Filter (India only)</h4>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">State</label>
            <select
              value={tempState}
              onChange={(e) => {
                const newState = e.target.value;
                setTempState(newState);

                if (newState === 'All') {
                  setTempRegion('All');
                  // commit as multi-state view
                  commitSelection('All', null);
                  return;
                }

                // pick first city when specific state chosen
                const firstCity = (indiaStateMap[newState] && indiaStateMap[newState][0]) || '';
                setTempRegion(firstCity || 'All');
                commitSelection(newState, firstCity || null);
              }}
              className="w-full px-3 py-2 border rounded"
            >
              <option value="All">All states</option>
              {stateKeys.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">City</label>
            <select
              value={tempRegion}
              onChange={(e) => {
                const newRegion = e.target.value;
                setTempRegion(newRegion);
                if (newRegion === 'All') {
                  // show all cities for the selected state
                  commitSelection(tempState, null);
                } else {
                  commitSelection(tempState, newRegion);
                }
              }}
              className="w-full px-3 py-2 border rounded"
              disabled={tempState === 'All'}
            >
              <option value="All">All cities</option>
              {(indiaStateMap[tempState] || []).map(cityKey => (
                <option key={cityKey} value={cityKey}>{cityKey.split(' - ')[1] || cityKey}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end text-sm text-gray-500">Selecting "All states" shows each state's main city; selecting "All cities" shows every city for the chosen state.</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
        {regionsToRender.map(([region, prices]) => {
          const isStateView = selectedState === 'All';
          const city = region.split(' - ')[1] || region.split(' - ')[0];
          const displayTitle = isStateView ? `${cityToState[region] || city} - ${city}` : region.replace(' - ', ', ');
          return (
            <div
              key={region}
              ref={(el) => { cardRefs.current[region] = el; }}
              className={`bg-gradient-to-br from-yellow-50 to-gray-50 rounded-lg p-5 ${region === selectedRegion ? 'ring-4 ring-blue-300 shadow-lg' : ''}`}
            >
              <div className="flex items-center mb-4">
                <MapPin className="w-4 h-4 text-gray-600 mr-1" />
                <h3 className="font-semibold text-lg text-gray-800">{displayTitle}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg p-4 text-white">
                  <h4 className="font-semibold mb-3 text-sm">Gold Prices/gram</h4>
                  <div className="space-y-2">
                    {Object.entries((prices.gold) || {}).map(([carat, price]) => (
                      <div key={carat} className="flex justify-between text-sm">
                        <span className="font-medium">{carat.toUpperCase()}:</span>
                        <span className="font-bold">{`${(currencySymbols || {})[region] || ''}${String(price)}`}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg p-4 text-white">
                  <h4 className="font-semibold mb-3 text-sm">Silver Price/gram</h4>
                  <div className="text-xl font-bold">
                    {`${(currencySymbols || {})[region] || ''}${String(prices.silver)}`}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PriceDisplay;