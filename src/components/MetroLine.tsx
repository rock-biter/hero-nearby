interface MetroLineProps {
  stationNumber?: number;
  stationLabel?: string;
}

const MetroLine = ({ stationNumber, stationLabel }: MetroLineProps) => {
  return (
    <>
      {/* Station marker */}
      {stationNumber && (
        <div className="absolute left-1/2 -translate-x-1/2 top-8 flex flex-col items-center z-20">
          <div className="w-12 h-12 rounded-full bg-white border-4 border-primary shadow-lg flex items-center justify-center">
            <span className="text-sm font-bold text-primary">{stationNumber}</span>
          </div>
          {stationLabel && (
            <div className="mt-3 bg-white px-4 py-2 rounded-full shadow-md border-2 border-gray-200">
              <span className="text-sm font-semibold text-gray-700">{stationLabel}</span>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default MetroLine;
