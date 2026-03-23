import { PixelCharacter } from "./characters/PixelCharacter";
import { characters, type CharacterId } from "./characters/spriteData";

interface SectionDividerProps {
  bgTop?: string;
  bgBottom?: string;
  characterId?: CharacterId;
  characterPosition?: number;
  characterOffsetY?: number;
  characterFlipped?: boolean;
}

export const SectionDivider = ({
  bgTop = "",
  bgBottom = "",
  characterId,
  characterPosition = 50,
  characterOffsetY = 0,
  characterFlipped = false,
}: SectionDividerProps) => {
  const sprite = characterId ? characters[characterId] : undefined;

  return (
    <div className="relative">
      <div className={`absolute inset-x-0 top-0 h-1/2 ${bgTop}`} />
      <div className={`absolute inset-x-0 bottom-0 h-1/2 ${bgBottom}`} />
      {sprite && (
        <div
          className="absolute z-10"
          style={{
            left: `${characterPosition}%`,
            top: "50%",
            transform: `translate(-50%, calc(-${sprite.seatLine * 100}% + ${characterOffsetY}px))`,
          }}
        >
          <PixelCharacter
            characterId={characterId!}
            flipped={characterFlipped}
          />
        </div>
      )}
      <div className="relative flex items-center justify-center">
        <div className="h-1 flex-1 bg-black" />
        <div className="flex gap-0">
          <div className="w-4 h-4 bg-primary border-2 border-black" />
          <div className="w-4 h-4 bg-secondary border-2 border-black" />
          <div className="w-4 h-4 bg-accent border-2 border-black" />
          <div className="w-4 h-4 bg-primary border-2 border-black" />
          <div className="w-4 h-4 bg-secondary border-2 border-black" />
        </div>
        <div className="h-1 flex-1 bg-black" />
      </div>
    </div>
  );
};
