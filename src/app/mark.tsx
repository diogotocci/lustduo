/** The flame mark, the same shape as the app icon. The heart is a hole, so the page shows through. */
export function Mark() {
  return (
    <svg className="brand" viewBox="0 0 512 512" role="img" aria-label="LustDuo">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M250 46 C286 110 292 158 280 196 C300 174 310 146 308 112
           C348 160 372 206 378 248 C390 240 398 226 402 210
           C420 248 428 288 428 318 C428 414 351 472 256 472
           C161 472 84 414 84 318 C84 272 100 228 126 196
           C130 214 138 228 150 238 C146 168 182 96 250 46 Z
           M256 414 C227 386 174 357 174 318 C174 294 193 280 215 280
           C232 280 248 290 256 303 C264 290 280 280 297 280
           C319 280 338 294 338 318 C338 357 285 386 256 414 Z"
      />
    </svg>
  );
}
