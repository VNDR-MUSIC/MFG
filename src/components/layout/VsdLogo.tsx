
import { cn } from "@/lib/utils";

interface VsdLogoProps extends React.SVGProps<SVGSVGElement> {}

export function VsdLogo({ className, ...props }: VsdLogoProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("text-red-600", className)}
            {...props}
        >
            <circle cx="12" cy="12" r="10" fill="currentColor" />
            <path
                d="M9 12l2 2 4-4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="rotate(30 12 12) translate(-1, -1)"
                style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                }}
            />
             <path
                d="M9.5 14 V 10 H 14.5 V 14 H 9.5 Z"
                fill="white"
                stroke="white"
                strokeWidth="0"
                transform="translate(-0.2, -1) scale(0.65)"
                 style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    d: `path('M 9.5,14 L 9.5,10 L 14.5,10 L 14.5,14 L 9.5,14 Z M 10.5,13 L 13.5,13 L 13.5,11 L 10.5,11 L 10.5,13 Z')`
                }}
            >
                <path d="M 12 12 l -2 -3 l 4 0 l -2 3"></path>
            </path>
             <path
                d="M10.5 12.5 L 12 9.5 L 13.5 12.5 Z"
                fill="white"
                transform="scale(0.8) translate(3, 3)"
             />
             <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="12" fill="white" className="font-bold">V</text>
        </svg>
    );
}
