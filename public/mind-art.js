// The two halves of the psychology masthead share one printed registration grid.
export const brain = `<svg class="mind-brain" viewBox="0 0 250 156" aria-hidden="true">
        <defs>
          <g id="vl-dots">
            <path d="M124 25Q108 11 96 27Q79 24 75 41Q54 44 58 62Q40 73 53 89Q48 104 68 111Q70 127 89 125Q105 144 124 127Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
            <g fill="none" stroke="var(--night)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M96 26Q101 32 97 39Q91 48 101 54L112 54Q121 58 121 65M74 41Q76 54 84 54Q95 54 94 66M59 62Q70 58 72 68Q75 76 87 73L98 73Q110 73 111 86M52 90Q62 78 75 88Q80 93 91 91M67 112Q64 99 74 99M88 125Q85 110 96 105Q106 100 114 110M112 35V43M106 119H121"/>
              <path d="M113 54V71L122 80V99L111 107M82 100Q95 100 100 88"/>
            </g>
          </g>
        </defs>
        <g fill="none" stroke="var(--paper-blue)">
          <circle cx="126" cy="78" r="74" stroke-dasharray="1 5" stroke-width="4"/>
          <circle cx="126" cy="78" r="69" opacity=".45"/>
          <path d="M0 77H250M126 0V156M30 22h12m-6-6v12M201 124h14m-7-7v14"/>
        </g>
        <use href="#vl-dots" color="var(--cyan)"/>
        <path d="M130 25Q147 11 159 27Q176 24 180 41Q201 44 197 62Q215 73 202 89Q207 104 187 111Q185 127 166 125Q150 144 130 127Z" fill="var(--coral)" stroke="var(--coral)" stroke-width="5"/>
        <g stroke="var(--night)" fill="none" stroke-width="2.6" stroke-linejoin="round">
          <path d="M141 27L153 39V57L171 75V100L149 122M188 48L172 64V74H202M154 39H171M155 82L140 67V47M141 110V94L151 84M186 116V99L171 84M172 99H196M130 78H140M132 119H150"/>
          <g fill="var(--sun)"><circle cx="153" cy="39" r="5"/><circle cx="172" cy="74" r="5"/><circle cx="141" cy="108" r="5"/><circle cx="171" cy="99" r="5"/><circle cx="154" cy="83" r="5"/><circle cx="193" cy="74" r="4"/><circle cx="140" cy="47" r="4"/></g>
        </g>
        <path d="M11 102H37L77 59H99M150 103H180L221 59H243" fill="none" stroke="var(--paper-blue)" stroke-width="1.5"/>
        <g fill="var(--paper-blue)"><circle cx="99" cy="59" r="3"/><circle cx="150" cy="103" r="3"/><circle cx="11" cy="102" r="3"/><circle cx="243" cy="59" r="3"/></g>
      </svg>`

// Each discipline carries a stable symbol and ink across both publisher filters.
const symbols = {
  fluid: ['#46dded', 'M12 2 2 19h20ZM7 11h10M12 19V11'],
  knowledge: ['#ffc13d', 'M12 6q-5-4-10-2v14q5-2 10 2 5-4 10-2V4q-5-2-10 2v14'],
  memory: ['#bbabff', 'M6 6h12v12H6zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4m-12-5h4v4h-4z'],
  speed: ['#ff9183', 'M13 2 4 14h7l-1 8 10-13h-8Z'],
  spatial: ['#69dfb1', 'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10'],
  verbal: ['#ffbddd', 'M3 4h18v13h-9l-6 4v-4H3ZM7 9h10M7 13h6'],
  creativity: ['#ffe276', 'M9 17c0-4-4-4-4-8a7 7 0 1 1 14 0c0 4-4 4-4 8ZM10 21h4M12 17v-6l3-3M9 8l3 3'],
  deduction: ['#76bfff', 'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l6 6M7 10a3 3 0 0 1 3-3'],
  strategy: ['#ff9787', 'M4 21h16M6 17v-2l8-5-7 1-3-2 6-6 1-2 5 4q5 4 2 12Zm6-11h.2'],
  tactics: ['#a5e683', 'M5 3v18M19 3v18M5 12h14M2 5l3-3 3 3M16 18l3 3 3-3M9 9l3 3-3 3'],
  social: ['#b8abff', 'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 20c0-9 14-9 14 0M17 4q6 4 0 8m2 3q3 1 3 5'],
  metacognition: ['#47decf', 'M2 12q10-15 20 0-10 15-20 0Zm14 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'],
}

export function symbol(key) {
  const [paper, path] = symbols[key]
  return `<span class="mind-glyph" style="background:${paper}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></span>`
}
