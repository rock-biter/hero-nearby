import mapImage from "../assets/map3.png";

export const MapView = () => {
  return (
    <div
      className="w-full h-full min-h-[50vh] bg-[length:160%_auto] md:bg-[length:50%_auto] 
       bg-repeat-x bg-bottom"
      style={{
        backgroundImage: `url(${mapImage})`,
      }}
    />
  );
};
