import { Pause, Play } from "lucide-react";
import { replayArticle } from "./project-content";

// Each 100-unit square ends at the outer frame. The last segment slopes
// inward to the edge of the paper, whose dimensions define the SVG viewport.
function perspectiveGrid(columns: number, insetX: number, insetY: number) {
  const rows = 7;
  const width = columns * 100;
  const height = rows * 100;
  const paperWidth = width - 2 * insetX;
  const paperHeight = height - 2 * insetY;
  const paths = [`M${insetX} ${insetY}h${paperWidth}v${paperHeight}h-${paperWidth}Z`];
  for (let i = -16; i <= columns + 16; i++) {
    const x = i * 100;
    const inner = insetX + i * paperWidth / columns;
    paths.push(i < 0 || i > columns
      ? `M${x} -600V1300`
      : `M${x} -600V0L${inner} ${insetY}M${inner} ${height - insetY}L${x} ${height}V1300`);
  }
  for (let i = -6; i <= rows + 6; i++) {
    const y = i * 100;
    const inner = insetY + i * paperHeight / rows;
    paths.push(i < 0 || i > rows
      ? `M-1600 ${y}H${width + 1600}`
      : `M-1600 ${y}H0L${insetX} ${inner}M${width - insetX} ${inner}L${width} ${y}H${width + 1600}`);
  }
  paths.push(`M0 0H${width}V${height}H0Z`);
  return { viewBox: `${insetX} ${insetY} ${paperWidth} ${paperHeight}`, d: paths.join("") };
}

const wide = perspectiveGrid(10, 90, 56);
const narrow = perspectiveGrid(6, 32, 38);

export function ProjectFrame() {
  return (
    <article className="feature" aria-labelledby="itch-title">
      <div className="project-frame" aria-hidden="true">
        <div className="panorama">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/valley.webp" width="1774" height="887" fetchPriority="high" alt="" />
        </div>
      </div>
      <div className="feature-copy">
        {[wide, narrow].map(grid => (
          <svg key={grid.viewBox} className={grid === wide ? "frame-grid" : "frame-grid compact"}
            aria-hidden="true" viewBox={grid.viewBox} preserveAspectRatio="none">
            <path vectorEffect="non-scaling-stroke" d={grid.d} />
          </svg>
        ))}
        <h2 id="itch-title">ITCH Replay Engine</h2>
        <p>I tested three ways to speed up replay in C++ with hash tables, single-pass scans and incremental updates.</p>
        <a className="read-post" href={replayArticle}>Read the blog post</a>
      </div>
      <label className="motion-switch">
        <input type="checkbox" aria-label="Pause banner animation" />
        <Pause aria-hidden="true" />
        <Play aria-hidden="true" />
      </label>
    </article>
  );
}
