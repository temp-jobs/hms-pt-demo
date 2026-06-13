interface HospitalLogoProps {
  size?: number;
  color?: string;
}

export default function HospitalLogo({ size = 24, color = '#2563EB' }: HospitalLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect x="4" y="10" width="24" height="20" rx="2" fill={color} />
      <rect x="11" y="4" width="10" height="8" rx="1.5" fill={color} />
      <path
        d="M16 14v6M13 17h6"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="8" y="22" width="3.5" height="5" rx="0.5" fill="#FFFFFF" fillOpacity="0.5" />
      <rect x="20.5" y="22" width="3.5" height="5" rx="0.5" fill="#FFFFFF" fillOpacity="0.5" />
    </svg>
  );
}
