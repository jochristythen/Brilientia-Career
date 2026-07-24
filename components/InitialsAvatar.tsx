/** Circular avatar: shows the image when available, branded initials otherwise. */
export default function InitialsAvatar({
  name,
  photoUrl,
  sizeClass = "h-10 w-10 text-sm",
}: {
  name: string;
  photoUrl?: string;
  sizeClass?: string;
}) {
  if (photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt={name}
        className={`${sizeClass} rounded-full border-2 border-ice-halo object-cover`}
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full border-2 border-ice-halo bg-brand-gradient font-heading font-bold text-white`}
    >
      {initials}
    </div>
  );
}
