/** Logo překreslené do vektoru podle původního PNG. Barvu přebírá z textu. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="14 0 1170 534" className={className} role="img" aria-label="Hajlun united">
      <g fill="none" stroke="currentColor" strokeWidth="26">
        <path d="M31 0V222M164 0V222M31 112H164" />
        <path d="M473 12H549V205Q549 264 490 264H18" />
        <path d="M653 0V205Q653 264 712 264H1176" />
        <path d="M784 0V140A66.5 73 0 0 0 917 140V0" />
        <path d="M29 310V448A66.5 73 0 0 0 162 448V310" />
        <path d="M539 310V532M620 323H758M689 323V532" />
        <path d="M938 323H838V519H938M838 421H938" />
        <path d="M1032 323H1076C1137 323 1168 365 1168 421S1137 519 1076 519H1032Z" />
      </g>
      <g fill="currentColor">
        <path
          fillRule="evenodd"
          d="M234 222L314 0H347L427 222H397L379 171H281L262 222ZM290 147H371L330 36Z"
        />
        <path d="M1007 0H1033L1149 167V0H1176V222H1151L1035 53V222H1007Z" />
        <path d="M265 310H290L406 477V310H433V532H408L292 363V532H265Z" />
      </g>
    </svg>
  )
}
