import Image from "next/image";

/**
 * Player photo from Supabase Storage, resized by next/image. Falls back to a
 * silhouette when the player has no photo. `className` sizes the frame;
 * `sizes` tells the browser how wide it renders so it picks a small file.
 */
export default function PlayerPhoto({
  player,
  sizes,
  className = "",
}: {
  player: { name: string; photoUrl: string | null };
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-background-alt ${className}`}>
      {player.photoUrl ? (
        <Image src={player.photoUrl} alt={player.name} fill sizes={sizes} className="object-cover" />
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="absolute inset-0 m-auto h-2/5 w-2/5 text-muted/60"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.58-8 8-8s8 3.6 8 8v1H4v-1z" />
        </svg>
      )}
    </div>
  );
}
