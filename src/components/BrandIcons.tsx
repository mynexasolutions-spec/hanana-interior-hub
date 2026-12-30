/** Social marks (lucide no longer ships brand icons). */
const paths = {
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r=".7" fill="currentColor" />
    </g>
  ),
  youtube: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm5 3.8v6.4l5.4-3.2L10 8.800Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M4 9h3.600v11H4V9Zm1.800-5.400a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200ZM10 9h3.450v1.550C14 9.600 15.200 8.750 17 8.750c3.300 0 4 2.100 4 5V20h-3.600v-5.600c0-1.350-.1-2.600-1.800-2.600-1.750 0-2 1.250-2 2.500V20H10V9Z"
    />
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.500 21v-8h2.700l.4-3.200h-3.100V7.800c0-.95.3-1.550 1.600-1.550h1.600V3.400c-.3 0-1.250-.1-2.400-.1-2.400 0-4 1.450-4 4.100v2.400H7.600V13h2.700v8h3.200Z"
    />
  ),
};

export type Brand = keyof typeof paths;

export default function BrandIcon({ name }: { name: Brand }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
