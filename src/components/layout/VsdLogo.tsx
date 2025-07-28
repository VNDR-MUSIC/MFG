
import { cn } from "@/lib/utils";
import Image from "next/image";

interface VsdLogoProps {
    className?: string;
}

const VSD_LOGO_URL = "https://social.indiemusic.group/upload/photos/2025/07/rHeFSVOMofMVW9RNypXb_27_82c55d910bad9e8786c8243616eb2e42_image.png";

export function VsdLogo({ className }: VsdLogoProps) {
    return (
        <div className={cn("relative", className)}>
            <Image 
                src={VSD_LOGO_URL}
                alt="VSD Network Logo"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 10vw, 5vw"
            />
        </div>
    );
}
