interface VideoWatermarkPatchFilterProps {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  dx: number;
  dy: number;
  blurX?: number;
  blurY?: number;
}

/**
 * GPU-accelerated SVG clone-patch filter that masks out a static corner watermark
 * by dynamically copying feathered neighboring pixels from the live video frame,
 * automatically matching lighting and day/night color shifts with zero re-encoding.
 */
export function VideoWatermarkPatchFilter({
  id,
  x,
  y,
  width,
  height,
  dx,
  dy,
  blurX = 0.018,
  blurY = 0.012,
}: VideoWatermarkPatchFilterProps) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id={id}
          x="0"
          y="0"
          width="1"
          height="1"
          filterUnits="objectBoundingBox"
          primitiveUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          <feFlood
            floodColor="#FFFFFF"
            floodOpacity="1"
            x={x}
            y={y}
            width={width}
            height={height}
            result="rawMask"
          />
          <feGaussianBlur
            in="rawMask"
            stdDeviation={`${blurX} ${blurY}`}
            result="softMask"
          />
          <feOffset in="SourceGraphic" dx={dx} dy={dy} result="shifted" />
          <feComposite
            in="shifted"
            in2="softMask"
            operator="in"
            result="patch"
          />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="patch" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
