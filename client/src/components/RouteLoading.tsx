/**
 * Design reminder — Blueprint Carton Editorial:
 * Route loading is a brief act of arranging, not a generic spinner. It retains the product’s paper, mark, and quiet
 * blueprint line so page changes feel continuous even while a destination loads on demand.
 */
export function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-live="polite" aria-label="Arranging your next room">
      <span className="brand-mark" aria-hidden="true"><i /><b /></span>
      <div><strong>Arranging your next room</strong><span>Move Into Order</span></div>
      <i className="route-loading-line" aria-hidden="true" />
    </div>
  );
}
