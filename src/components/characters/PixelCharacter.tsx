import {
  type CharacterId,
  characters,
  SPRITE_HEIGHT,
  SPRITE_URL,
  SPRITE_WIDTH,
} from "./spriteData";

interface PixelCharacterProps {
  characterId: CharacterId;
  flipped?: boolean;
  className?: string;
}

export const PixelCharacter = ({
  characterId,
  flipped = false,
  className = "",
}: PixelCharacterProps) => {
  const sprite = characters[characterId];
  if (!sprite) return null;

  const { x, y, width, height } = sprite;

  const bgSizeX = (SPRITE_WIDTH / width) * 100;
  const bgSizeY = (SPRITE_HEIGHT / height) * 100;

  const bgPosX =
    width === SPRITE_WIDTH ? 0 : (x / (SPRITE_WIDTH - width)) * 100;
  const bgPosY =
    height === SPRITE_HEIGHT ? 0 : (y / (SPRITE_HEIGHT - height)) * 100;

  return (
    <div
      className={`w-16 h-20 md:w-24 md:h-28 ${flipped ? "scale-x-[-1]" : ""} ${className}`}
      style={{
        backgroundImage: `url(${SPRITE_URL})`,
        backgroundSize: `${bgSizeX}% ${bgSizeY}%`,
        backgroundPosition: `${bgPosX}% ${bgPosY}%`,
        backgroundRepeat: "no-repeat",
        imageRendering: "pixelated",
        aspectRatio: `${width} / ${height}`,
        maxWidth: "6rem",
        maxHeight: "7rem",
      }}
    />
  );
};
