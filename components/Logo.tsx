import Link from "next/link";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Mabui Receipt Organizer home">
      <span className="logo-mark" aria-hidden="true">M</span>
      <span>Mabui Receipt Organizer</span>
    </Link>
  );
}
