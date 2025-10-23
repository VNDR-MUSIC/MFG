
import { cn } from "@/lib/utils";
import Image from "next/image";

interface MIULogoProps {
    className?: string;
}

const MIU_LOGO_URL = "https://i.ibb.co/4gJqBfM8/MIU-logo-wt.png";

export function MIULogo({ className }: MIULogoProps) {
    return (
        <div className={cn("relative", className)}>
            <Image 
                src={MIU_LOGO_URL}
                alt="Music Industry University Logo"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 50vw, 33vw"
            />
        </div>
    );
}
