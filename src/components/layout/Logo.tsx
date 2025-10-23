
import Link from 'next/link';
import Image from 'next/image';

const LOGO_URL = "https://i.ibb.co/wF9xXrg/Adobe-Express-20250422-1253050-1.png";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label="MusicFocus.Group Home">
      <div className="relative h-16 w-16">
        <Image 
          src={LOGO_URL} 
          alt="MusicFocus.Group Logo" 
          fill
          priority 
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    </Link>
  );
}
