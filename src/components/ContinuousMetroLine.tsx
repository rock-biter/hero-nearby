interface Station {
  position: number; // percentuale dall'alto (0-100)
  number: number;
  label: string;
}

interface ContinuousMetroLineProps {
  stations: Station[];
}

const ContinuousMetroLine = ({ stations }: ContinuousMetroLineProps) => {
  return (
    <svg
      className="fixed left-1/2 -translate-x-1/2 top-0 pointer-events-none"
      style={{ height: '100vh', width: '300px', zIndex: 15 }}
      preserveAspectRatio="xMidYMin meet"
    >
      <defs>
        <linearGradient id="metroLineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#9b87f5', stopOpacity: 0.8 }} />
          <stop offset="50%" style={{ stopColor: '#7E69AB', stopOpacity: 0.9 }} />
          <stop offset="100%" style={{ stopColor: '#6E59A5', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Main vertical line */}
      <line
        x1="150"
        y1="0"
        x2="150"
        y2="100%"
        stroke="url(#metroLineGradient)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Stations */}
      {stations.map((station) => (
        <g key={station.number}>
          {/* Station circle */}
          <circle
            cx="150"
            cy={`${station.position}%`}
            r="20"
            fill="white"
            stroke="#9b87f5"
            strokeWidth="5"
            style={{ pointerEvents: 'all' }}
          />
          {/* Station number */}
          <text
            x="150"
            y={`${station.position}%`}
            textAnchor="middle"
            dominantBaseline="central"
            className="font-bold"
            style={{ fontSize: '14px' }}
            fill="#9b87f5"
          >
            {station.number}
          </text>
          {/* Station label background */}
          <rect
            x="185"
            y={`calc(${station.position}% - 18px)`}
            width={station.label.length * 9 + 20}
            height="36"
            rx="18"
            fill="white"
            stroke="#e5e7eb"
            strokeWidth="3"
          />
          {/* Station label text */}
          <text
            x={185 + (station.label.length * 9 + 20) / 2}
            y={`${station.position}%`}
            textAnchor="middle"
            dominantBaseline="central"
            className="font-semibold"
            style={{ fontSize: '13px' }}
            fill="#374151"
          >
            {station.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

export default ContinuousMetroLine;
