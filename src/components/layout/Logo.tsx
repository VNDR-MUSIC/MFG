
import Link from 'next/link';
import Image from 'next/image';

const LOGO_URL = "https://i.ibb.co/tPDWyjWd/Screenshot-2025-07-25-at-10-01-10-AM.png";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label="SongSmith Analytics Home">
      <Image 
        src={LOGO_URL} 
        alt="SongSmith Analytics Logo" 
        width={140} 
        height={35} 
        priority 
        className="object-contain"
      />
    </Link>
  );
}
