
import Link from 'next/link';
import Image from 'next/image';

const LOGO_URL = "https://i.ibb.co/tPDWyjWd/Screenshot-2025-07-25-at-10-01-10-AM.png";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label="SongSmith Analytics Home">
      <div className="relative h-20 w-[480px]">
        <Image 
          src={LOGO_URL} 
          alt="SongSmith Analytics Logo" 
          fill
          priority 
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    </Link>
  );
}
