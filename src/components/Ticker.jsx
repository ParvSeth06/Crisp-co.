const items = [
  '🍌 MP Banana Belt', '✦', 'No Palm Oil', '✦', 'Gluten Free', '✦',
  'Zero Trans Fat', '✦', '6 Bold Flavors', '✦', 'Private Label Available',
  '✦', 'Pan-India Distribution', '✦', 'FSSAI Licensed', '✦',
]

export default function Ticker({ fast = false }) {
  const doubled = [...items, ...items]
  return (
    <div className="bg-gold h-[52px] overflow-hidden flex items-center">
      <div className={`flex whitespace-nowrap w-max ${fast ? 'animate-ticker-fast' : 'animate-ticker'}`}>
        {doubled.map((item, i) => (
          <span key={i} className="font-ui font-bold text-[12px] uppercase text-dark tracking-[0.06em] px-7">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
