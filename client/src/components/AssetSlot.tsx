/**
 * Design reminder — Blueprint Carton Editorial:
 * Asset placeholders must look intentional: paper stock, carton corners, blueprint lines, and clear handoff labels.
 */
type AssetSlotProps = {
  id: string;
  title: string;
  description: string;
  className?: string;
  imageSrc?: string | null;
};

export function AssetSlot({ id, title, description, className = "", imageSrc = null }: AssetSlotProps) {
  return (
    <div className={`asset-slot ${className}`} role="img" aria-label={`${title} image placeholder. ${description}`}>
      <div className="asset-slot-lines" aria-hidden="true" />
      <div className="asset-slot-shape asset-slot-shape-a" aria-hidden="true" />
      <div className="asset-slot-shape asset-slot-shape-b" aria-hidden="true" />
      {imageSrc ? <img className="asset-slot-image" src={imageSrc} alt="" /> : null}
      <div className="asset-slot-label">
        <span>{id}</span>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <div className="asset-slot-note">Prepared for image attachment</div>
    </div>
  );
}
