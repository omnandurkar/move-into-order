/**
 * Design reminder — Blueprint Carton Editorial:
 * The map is quiet architectural evidence, drawn with thin ink lines and small orange decisions.
 */
export function FloorPlan() {
  return (
    <svg className="floor-plan" viewBox="0 0 720 520" role="img" aria-label="Illustrated floor plan showing kitchen, bedroom, office, and living room packing zones">
      <path className="plan-path plan-main" d="M74 85H372V224H648V436H74Z" />
      <path className="plan-path" d="M74 224H372V436M372 85V436M372 224H648" />
      <path className="plan-path plan-soft" d="M124 85V154H196M74 298H144V366M449 224V294H524M372 353H452V436" />
      <path className="plan-route" d="M116 400C192 364 212 299 319 298C430 296 490 355 598 308" />

      <g className="plan-room plan-kitchen" transform="translate(135 130)">
        <rect width="150" height="64" rx="11" />
        <path d="M28 0V64M76 0V64M122 0V64" />
        <circle cx="120" cy="34" r="10" />
        <text x="18" y="94">Kitchen</text>
      </g>
      <g className="plan-room plan-bedroom" transform="translate(115 270)">
        <rect width="178" height="112" rx="14" />
        <rect className="plan-furniture" x="26" y="26" width="122" height="58" rx="9" />
        <text x="18" y="142">Bedroom</text>
      </g>
      <g className="plan-room plan-office" transform="translate(420 270)">
        <rect width="172" height="112" rx="14" />
        <rect className="plan-furniture" x="34" y="23" width="100" height="19" rx="5" />
        <circle cx="84" cy="75" r="20" />
        <text x="18" y="142">Office</text>
      </g>
      <g className="plan-room plan-living" transform="translate(438 112)">
        <rect width="158" height="66" rx="14" />
        <rect className="plan-furniture" x="22" y="21" width="88" height="25" rx="7" />
        <circle cx="132" cy="34" r="11" />
        <text x="0" y="97">Living</text>
      </g>

      <circle className="plan-pin" cx="122" cy="399" r="12" />
      <circle className="plan-pin plan-pin-blue" cx="598" cy="308" r="12" />
      <path className="plan-arrow" d="M605 305l12 3-8 9" />
    </svg>
  );
}
