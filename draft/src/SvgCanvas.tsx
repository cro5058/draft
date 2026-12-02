// SvgCanvas styling
import './SvgCanvas.css';
import type { Shape } from './types';

type SvgCanvasProps = {
	shapes: Shape[];
};

export default function SvgCanvas({ shapes }: SvgCanvasProps) {
	return (
		<svg id="mainSvgCanvas" height="300" width="300" viewBox='0 0 300 300'>
			<g id="mainGroup">
			{shapes.map(shape => {
				switch (shape.type) {
					case 'circle':
						return <circle key={shape.id} cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.color} />;
					case 'rect':
						return <rect key={shape.id} x={shape.x} y={shape.y} width={shape.width} height={shape.height} fill={shape.color} />;
					case 'line':
						return <line key={shape.id} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} stroke={shape.color} />;
				}
			})}
			</g>
		</svg>
	)
}