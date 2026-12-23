/** The couple mark, the same silhouette as the app icon. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 512 512" role="img" aria-label="LustDuo">
      <defs>
        <path
          id="mark-face"
          d="M20 320 L20 270 C22 246 44 232 70 224 C60 206 56 180 60 156 C64 110 96 72 140 70
             C180 68 206 100 202 138 C200 152 194 160 190 166 C186 172 186 176 190 180 L212 206
             C202 212 194 214 188 214 C184 220 186 226 192 230 C184 236 180 244 182 252
             C170 262 150 270 130 276 C100 286 76 300 70 320 Z"
        />
        <path
          id="mark-hair"
          d="M102 72 C50 98 32 164 42 226 C48 262 58 292 64 320 L124 320
             C100 280 82 228 84 182 C86 138 98 104 122 84 Z"
        />
      </defs>
      <g fill="currentColor">
        <g transform="translate(46,104) scale(0.92)">
          <use href="#mark-face" />
        </g>
        <g transform="translate(466,104) scale(-0.92,0.92)">
          <use href="#mark-hair" />
          <use href="#mark-face" />
        </g>
      </g>
    </svg>
  );
}
