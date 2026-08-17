export type DiagramBox = {
  cx: number;
  cy: number;
  width: number;
  height: number;
};

export type DiagramAnchors = {
  top: { x: number; y: number };
  bottom: { x: number; y: number };
  left: { x: number; y: number };
  right: { x: number; y: number };
};

export function anchors(box: DiagramBox): DiagramAnchors {
  return {
    top: { x: box.cx, y: box.cy - box.height / 2 },
    bottom: { x: box.cx, y: box.cy + box.height / 2 },
    left: { x: box.cx - box.width / 2, y: box.cy },
    right: { x: box.cx + box.width / 2, y: box.cy },
  };
}

export function verticalConnector(from: DiagramBox, to: DiagramBox): string {
  const a = anchors(from).bottom;
  const b = anchors(to).top;
  return `M${a.x} ${a.y} V${b.y}`;
}

export function verticalToPoint(from: DiagramBox, pointY: number): string {
  const a = anchors(from).bottom;
  return `M${a.x} ${a.y} V${pointY}`;
}

export function orthogonalFromPointToTop(
  start: { x: number; y: number },
  to: DiagramBox,
): string {
  const b = anchors(to).top;
  return `M${start.x} ${start.y} H${b.x} V${b.y}`;
}

export function boxStyle(box: DiagramBox) {
  return {
    left: `${box.cx}%`,
    top: `${box.cy}%`,
    width: `${box.width}%`,
    height: `${box.height}%`,
  };
}
