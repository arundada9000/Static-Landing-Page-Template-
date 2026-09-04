export const SA = "M67.1 5.5L54.7-0.1L54.7-20.2Q48.3-17.1 44-17.1Q40.3-17.1 31.1-23.4Q26.9-18.7 20.2-16.6Q22-13.2 28.4-7.7Q34.7-2.2 40.7 1.9L37.9 5.6Q24-3.1 18.4-7.8Q6.4-17.8 2.4-29Q4.7-35.5 7-38.2Q7.9-39.3 10.3-38.1Q12.7-36.9 14.6-35.1Q15.1-34.5 15.5-33.4Q15.8-32.2 16.2-30.2Q16.5-28.3 16.9-26.9Q20.9-28.2 23.2-31.1Q25.4-34 25.8-37.6Q26.1-41.3 25.6-45Q25-48.6 23.7-52.3L-0.3-52.3L-0.3-61.9L72.5-61.9L72.5-52.3L67.1-52.3L67.1 5.5M54.7-52.3L30.5-52.3Q34.8-45.7 35.6-39.1Q36.5-32.4 33.5-26.9Q36.5-25.6 40.1-25.5Q43.6-25.3 47.8-27.4Q52-29.4 54.7-33.9";
/** A cloth jhola with स, the first letter of सजिलो, painted on the way signs are: yellow with a red shadow. */
export default function Logo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 128 128" width={size} height={size} className={className} aria-hidden="true">
      <path d="M40 48C40 18 50 8 64 8s24 10 24 40" fill="none" stroke="#c62d1b" strokeWidth="10" strokeLinecap="round" />
      <path d="M14 42h100l-9 74a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5z" fill="#0a5f64" stroke="#052f32" strokeWidth="3" />
      <path d="M14 42h100l-1.500 12H15.500z" fill="#07474b" />
      <g transform="translate(35.500 107) scale(.8)"><path d={SA} fill="#7d1408" transform="translate(4 4)" /><path d={SA} fill="#ffc32b" /></g>
    </svg>
  );
}
