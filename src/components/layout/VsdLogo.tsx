
import { cn } from "@/lib/utils";
import Image from "next/image";

interface VsdLogoProps {
    className?: string;
}

const VSD_LOGO_URL = "https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png";

export function VsdLogo({ className }: VsdLogoProps) {
    return (
        <div className={cn("relative inline-block", className)}>
            <Image 
                src={VSD_LOGO_URL}
                alt="VSD Token Symbol"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 10vw, 5vw"
            />
        </div>
    );
}
