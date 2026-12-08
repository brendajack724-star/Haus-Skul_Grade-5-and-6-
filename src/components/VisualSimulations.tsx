import { useState } from 'react';
import { VisualSimulationType } from '../types/curriculum';
import { RotateCcw, Sun, CloudRain, Droplets, Waves } from 'lucide-react';

interface VisualSimulationsProps {
  type: VisualSimulationType;
  title: string;
  caption: string;
  imagePath?: string;
}

export function VisualSimulation({ type, title, caption, imagePath }: VisualSimulationsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
        <div>
          <h4 className="text-base font-semibold text-slate-900">{title}</h4>
          <p className="text-xs text-slate-600 mt-0.5">{caption}</p>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {type === 'kaukau-grouping' && <KaukauGroupingLab imagePath={imagePath} />}
        {type === 'kina-market' && <KinaDiscountLab />}
        {type === 'water-cycle' && <WaterCycleLab imagePath={imagePath} />}
        {type === 'sentence-blocks' && <SentenceBuilderLab />}
        {type === 'png-provinces' && <PngRegionsExplorer />}
        {type === 'bilum-patterns' && <BilumPatternLoom imagePath={imagePath} />}
        {type === 'healthy-plate' && <HealthyPngPlateLab />}
        {type === 'making-living-budget' && <MarketBudgetLab />}
      </div>
    </div>
  );
}

function KaukauGroupingLab({ imagePath }: { imagePath?: string }) {
  const [baskets, setBaskets] = useState(3);
  const [perBasket, setPerBasket] = useState(4);
  const [kinaEach, setKinaEach] = useState(2);

  const totalKaukau = baskets * perBasket;
  const totalKina = baskets * kinaEach;
  const additionString = Array.from({ length: baskets }, () => perBasket).join(' + ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Bilum Baskets</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">{baskets}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              value={baskets}
              onChange={(e) => setBaskets(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
              aria-label="Number of bilum baskets"
            />
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Kaukau per Basket</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">{perBasket}</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={perBasket}
              onChange={(e) => setPerBasket(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
              aria-label="Kaukau per basket"
            />
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Price per Basket</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">K{kinaEach}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={kinaEach}
              onChange={(e) => setKinaEach(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
              aria-label="Price per basket in Kina"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: baskets }).map((_, basketIdx) => (
            <div
              key={basketIdx}
              className="p-3 rounded-lg border border-amber-200 bg-amber-50/40 flex flex-col items-center justify-between min-h-[104px]"
            >
              <span className="text-xs font-medium text-slate-600">
                Bilum {basketIdx + 1} · K{kinaEach}
              </span>
              <div className="flex flex-wrap gap-1.5 justify-center my-2">
                {Array.from({ length: perBasket }).map((__, kIdx) => (
                  <span
                    key={kIdx}
                    className="inline-block w-4 h-6 rounded-full bg-[#7C2D12] border border-amber-900/20"
                    title="Kaukau"
                  />
                ))}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-700">
                {perBasket} kaukau
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg bg-slate-900 text-white grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-slate-300">Repeated Addition &amp; Multiplication</p>
            <p className="font-mono tabular-nums text-base font-semibold mt-1">
              {additionString} = {totalKaukau}
            </p>
            <p className="font-mono tabular-nums text-sm text-emerald-300 mt-0.5">
              {baskets} × {perBasket} = {totalKaukau} kaukau
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-300">Total Market Cost in Kina</p>
            <p className="font-mono tabular-nums text-base font-semibold mt-1 text-amber-300">
              {baskets} × K{kinaEach} = K{totalKina}
            </p>
          </div>
        </div>
      </div>

      {imagePath && (
        <div className="lg:col-span-5 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
          <img
            src={imagePath}
            alt="Three woven bilums holding groups of kaukau for multiplication"
            referrerPolicy="no-referrer"
            className="w-full h-56 object-cover"
          />
          <p className="p-3 text-xs text-slate-600">
            Visual reminder: Every basket is an equal group you can count and multiply.
          </p>
        </div>
      )}
    </div>
  );
}

function KinaDiscountLab() {
  const [price, setPrice] = useState(40);
  const [discountPct, setDiscountPct] = useState(25);

  const saved = (price * discountPct) / 100;
  const finalPrice = price - saved;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-2">
            <span>Normal Store Price</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">K{price}</span>
          </div>
          <input
            type="range"
            min={10}
            max={120}
            step={10}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-emerald-700 cursor-pointer"
          />
        </div>

        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-xs font-medium text-slate-700 mb-2">Discount Percentage</p>
          <div className="flex flex-wrap gap-1.5">
            {[10, 20, 25, 50, 75].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setDiscountPct(pct)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap shrink-0 ${
                  discountPct === pct
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-slate-600 font-medium">
          <span>Price Breakdown (100% = K{price})</span>
          <span className="font-mono tabular-nums">
            Pay {100 - discountPct}% · Save {discountPct}%
          </span>
        </div>
        <div className="h-9 w-full rounded-lg overflow-hidden flex border border-slate-200">
          <div
            style={{ width: `${100 - discountPct}%` }}
            className="bg-emerald-700 text-white text-xs font-mono tabular-nums flex items-center justify-center transition-all"
          >
            Pay K{finalPrice.toFixed(0)}
          </div>
          <div
            style={{ width: `${discountPct}%` }}
            className="bg-amber-500 text-slate-950 text-xs font-mono tabular-nums font-semibold flex items-center justify-center transition-all"
          >
            -{discountPct}% (Save K{saved.toFixed(0)})
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Original</p>
          <p className="text-lg font-mono tabular-nums font-semibold text-slate-900">K{price}</p>
        </div>
        <div className="p-3 rounded-lg border border-amber-200 bg-amber-50/50">
          <p className="text-xs text-amber-800">Saved ({discountPct}%)</p>
          <p className="text-lg font-mono tabular-nums font-semibold text-amber-900">K{saved}</p>
        </div>
        <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/50">
          <p className="text-xs text-emerald-800">You Pay</p>
          <p className="text-lg font-mono tabular-nums font-semibold text-emerald-900">K{finalPrice}</p>
        </div>
      </div>
    </div>
  );
}

function WaterCycleLab({ imagePath }: { imagePath?: string }) {
  const stages = [
    {
      id: 'evap',
      label: '1. Evaporation',
      icon: Sun,
      summary: 'Sunlight warms the Bismarck Sea, lakes, and wet taro leaves. Water turns into invisible vapour and rises.',
      badge: 'Sun Heat Active',
    },
    {
      id: 'cond',
      label: '2. Condensation',
      icon: Droplets,
      summary: 'High above PNG’s mountain ridges, cool air turns rising vapour back into tiny droplets, forming rain clouds.',
      badge: 'Clouds Forming',
    },
    {
      id: 'prec',
      label: '3. Precipitation',
      icon: CloudRain,
      summary: 'Heavy cloud droplets fall as refreshing rain over rainforests, highland gardens, and villages.',
      badge: 'Rainfall',
    },
    {
      id: 'coll',
      label: '4. Collection',
      icon: Waves,
      summary: 'Rainwater gathers in creeks, flows down rivers like the Sepik and Fly, and returns to the ocean.',
      badge: 'Rivers to Sea',
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = stages[activeIdx];
  const Icon = current.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {stages.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-colors border ${
                activeIdx === idx
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-lg border border-sky-200 bg-sky-50/50 space-y-2">
          <div className="flex items-center gap-2 text-sky-900 font-semibold text-sm">
            <Icon className="w-4 h-4 shrink-0" />
            <span>{current.label}</span>
            <span className="text-xs font-normal text-sky-700">· {current.badge}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{current.summary}</p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % stages.length)}
            className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-medium hover:bg-emerald-800 transition-colors"
          >
            Next Stage in Cycle
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx(0)}
            className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {imagePath && (
        <div className="lg:col-span-6 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
          <img
            src={imagePath}
            alt="Papua New Guinea valley water cycle illustration showing rain clouds, mountain forest, village garden, and coastal lagoon"
            referrerPolicy="no-referrer"
            className="w-full h-56 object-cover"
          />
        </div>
      )}
    </div>
  );
}

function SentenceBuilderLab() {
  const adjectives = ['bright', 'tall', 'happy', 'colourful', 'young'];
  const nouns = ['cassowary', 'student', 'canoe', 'parrot', 'farmer'];
  const verbs = ['walks', 'writes', 'glides', 'sings', 'plants'];
  const adverbs = ['carefully', 'quickly', 'quietly', 'proudly', 'joyfully'];

  const [adj, setAdj] = useState(adjectives[0]);
  const [noun, setNoun] = useState(nouns[1]);
  const [verb, setVerb] = useState(verbs[1]);
  const [adv, setAdv] = useState(adverbs[0]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <p className="text-xs font-medium text-slate-600 mb-1.5">Adjective (Describing)</p>
          <div className="flex flex-col gap-1">
            {adjectives.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setAdj(w)}
                className={`px-3 py-1.5 rounded text-xs text-left font-medium border ${
                  adj === w ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-600 mb-1.5">Noun (Naming)</p>
          <div className="flex flex-col gap-1">
            {nouns.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setNoun(w)}
                className={`px-3 py-1.5 rounded text-xs text-left font-medium border ${
                  noun === w ? 'bg-sky-100 border-sky-400 text-sky-950' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-600 mb-1.5">Verb (Action)</p>
          <div className="flex flex-col gap-1">
            {verbs.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setVerb(w)}
                className={`px-3 py-1.5 rounded text-xs text-left font-medium border ${
                  verb === w ? 'bg-emerald-100 border-emerald-400 text-emerald-950' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-600 mb-1.5">Adverb (How)</p>
          <div className="flex flex-col gap-1">
            {adverbs.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setAdv(w)}
                className={`px-3 py-1.5 rounded text-xs text-left font-medium border ${
                  adv === w ? 'bg-rose-100 border-rose-400 text-rose-950' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 rounded-lg bg-slate-900 text-white">
        <p className="text-xs text-slate-300 mb-1">Your Complete Sentence:</p>
        <p className="text-lg font-display font-semibold">
          The <span className="text-amber-300">{adj}</span>{' '}
          <span className="text-sky-300">{noun}</span>{' '}
          <span className="text-emerald-300">{verb}</span>{' '}
          <span className="text-rose-300">{adv}</span>.
        </p>
        <p className="text-xs text-slate-300 mt-2">
          Capital letter at the start + Adjective ({adj}) + Noun ({noun}) + Verb ({verb}) + Adverb ({adv}) + Full stop.
        </p>
      </div>
    </div>
  );
}

function PngRegionsExplorer() {
  const regions = [
    {
      name: 'Highlands Region',
      provinces: ['Western Highlands', 'Eastern Highlands', 'Simbu', 'Enga', 'Jiwaka', 'Hela', 'Southern Highlands'],
      landform: 'Cool mountain valleys & Mount Wilhelm (4,509 m)',
      livelihood: 'Kaukau, coffee, fresh vegetables, and colourful sing-sings',
    },
    {
      name: 'Momase Region',
      provinces: ['Morobe', 'Madang', 'East Sepik', 'West Sepik (Sandaun)'],
      landform: 'Mighty Sepik & Markham rivers and northern coastlines',
      livelihood: 'Fishing, cacao, sago, river canoes, and port trade in Lae',
    },
    {
      name: 'Southern Region',
      provinces: ['National Capital District', 'Central', 'Gulf', 'Western', 'Milne Bay', 'Oro'],
      landform: 'Fly River plains, tropical lagoons, and Port Moresby harbour',
      livelihood: 'Fishing, sago, government services, and coastal gardening',
    },
    {
      name: 'New Guinea Islands',
      provinces: ['East New Britain', 'West New Britain', 'New Ireland', 'Manus', 'Autonomous Region of Bougainville'],
      landform: 'Coral reefs, volcanic islands, and blue Bismarck Sea',
      livelihood: 'Coconut, copra, cocoa, reef fishing, and island carving',
    },
  ];

  const [selected, setSelected] = useState(0);
  const reg = regions[selected];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {regions.map((r, idx) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setSelected(idx)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selected === idx
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-3">
        <h5 className="font-display font-semibold text-base text-slate-900">{reg.name}</h5>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <p className="font-semibold text-slate-700 mb-1">Provinces / Areas</p>
            <p className="text-slate-600 leading-relaxed">{reg.provinces.join(', ')}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-700 mb-1">Key Landscapes</p>
            <p className="text-slate-600 leading-relaxed">{reg.landform}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-700 mb-1">Community Life</p>
            <p className="text-slate-600 leading-relaxed">{reg.livelihood}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BilumPatternLoom({ imagePath }: { imagePath?: string }) {
  const palette = [
    { name: 'Red Ochre', hex: '#B91C1C' },
    { name: 'Golden Ochre', hex: '#D97706' },
    { name: 'Charcoal', hex: '#1E293B' },
    { name: 'Chalk White', hex: '#F1F5F9' },
  ];

  const [activeColor, setActiveColor] = useState(palette[0].hex);
  const [tiles, setTiles] = useState<string[]>([
    '#B91C1C', '#D97706', '#1E293B', '#D97706', '#B91C1C', '#D97706', '#1E293B', '#D97706',
    '#1E293B', '#F1F5F9', '#B91C1C', '#F1F5F9', '#1E293B', '#F1F5F9', '#B91C1C', '#F1F5F9',
  ]);

  const paintTile = (index: number) => {
    setTiles((prev) => prev.map((c, i) => (i === index ? activeColor : c)));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-600">Select Earth Colour:</span>
          {palette.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setActiveColor(c.hex)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                activeColor === c.hex ? 'border-slate-900 bg-slate-100 text-slate-900' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span className="w-3 h-3 rounded-sm border border-slate-300" style={{ backgroundColor: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-8 gap-1.5 p-3 rounded-lg bg-slate-100 border border-slate-200">
          {tiles.map((color, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => paintTile(idx)}
              aria-label={`Weave tile ${idx + 1}`}
              className="aspect-square rounded border border-slate-300 transition-transform hover:scale-105 cursor-pointer"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <p className="text-xs text-slate-600">
          Tip: Tap squares to repeat a symmetric pattern across all 8 columns just like a traditional woven bilum band.
        </p>
      </div>

      {imagePath && (
        <div className="lg:col-span-5 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
          <img
            src={imagePath}
            alt="Traditional Papua New Guinea woven bilum bag, carved kundu drum, and clay pottery motifs"
            referrerPolicy="no-referrer"
            className="w-full h-56 object-cover"
          />
        </div>
      )}
    </div>
  );
}

function HealthyPngPlateLab() {
  const foods = [
    { name: 'Boiled Kaukau', group: 'Energy' },
    { name: 'Taro', group: 'Energy' },
    { name: 'Grilled Reef Fish', group: 'Body-building' },
    { name: 'Roasted Peanuts', group: 'Body-building' },
    { name: 'Steamed Aibika Greens', group: 'Protective' },
    { name: 'Fresh Pawpaw', group: 'Protective' },
  ];

  const [selected, setSelected] = useState<string[]>(['Boiled Kaukau', 'Grilled Reef Fish']);

  const toggleFood = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  const hasEnergy = foods.some((f) => f.group === 'Energy' && selected.includes(f.name));
  const hasBody = foods.some((f) => f.group === 'Body-building' && selected.includes(f.name));
  const hasProtective = foods.some((f) => f.group === 'Protective' && selected.includes(f.name));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {foods.map((f) => {
          const active = selected.includes(f.name);
          return (
            <button
              key={f.name}
              type="button"
              onClick={() => toggleFood(f.name)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                active ? 'bg-emerald-50 border-emerald-600 text-emerald-950' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <p className="text-xs font-semibold">{f.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{f.group}</p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className={`p-3 rounded-lg border ${hasEnergy ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
          Energy: {hasEnergy ? 'Included' : 'Missing'}
        </div>
        <div className={`p-3 rounded-lg border ${hasBody ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
          Body-building: {hasBody ? 'Included' : 'Missing'}
        </div>
        <div className={`p-3 rounded-lg border ${hasProtective ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
          Protective: {hasProtective ? 'Included' : 'Missing'}
        </div>
      </div>
    </div>
  );
}

function MarketBudgetLab() {
  const [costs, setCosts] = useState(15);
  const [sales, setSales] = useState(35);
  const [savePct, setSavePct] = useState(20);

  const profit = sales - costs;
  const savedAmount = profit > 0 ? Math.round((profit * savePct) / 100) : 0;
  const familySpend = profit > 0 ? profit - savedAmount : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>Stall Costs</span>
            <span className="font-mono tabular-nums font-semibold">K{costs}</span>
          </div>
          <input type="range" min={5} max={40} step={5} value={costs} onChange={(e) => setCosts(Number(e.target.value))} className="w-full accent-rose-700 cursor-pointer" />
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>Total Sales</span>
            <span className="font-mono tabular-nums font-semibold">K{sales}</span>
          </div>
          <input type="range" min={10} max={80} step={5} value={sales} onChange={(e) => setSales(Number(e.target.value))} className="w-full accent-emerald-700 cursor-pointer" />
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>Save Profit %</span>
            <span className="font-mono tabular-nums font-semibold">{savePct}%</span>
          </div>
          <input type="range" min={0} max={50} step={10} value={savePct} onChange={(e) => setSavePct(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Profit (Sales − Costs)</p>
          <p className={`text-lg font-mono tabular-nums font-semibold ${profit >= 0 ? 'text-emerald-800' : 'text-rose-700'}`}>
            {profit >= 0 ? `K${profit}` : `-K${Math.abs(profit)} Loss`}
          </p>
        </div>
        <div className="p-3 rounded-lg border border-amber-200 bg-amber-50/50">
          <p className="text-xs text-amber-800">Saved for Future</p>
          <p className="text-lg font-mono tabular-nums font-semibold text-amber-900">K{savedAmount}</p>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-xs text-slate-600">For Family Needs</p>
          <p className="text-lg font-mono tabular-nums font-semibold text-slate-900">K{familySpend}</p>
        </div>
      </div>
    </div>
  );
}
