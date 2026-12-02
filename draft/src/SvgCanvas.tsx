// SvgCanvas styling
import './SvgCanvas.css';
import type { Shape } from './types';
import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { zoom } from 'd3-zoom';

type SvgCanvasProps = {
	shapes: Shape[];
};

export default function SvgCanvas({ shapes }: SvgCanvasProps) {
	// Set references for pan and zoom transformations
	const svgRef = useRef<SVGSVGElement>(null);
	const groupRef = useRef<SVGGElement>(null);

	// Pan and zoom effect
	// useEffect is a React hook that runs side effects after a component renders
	useEffect(() => {
		// Get the svg and the group elements from the DOM using their refs
		const svg = svgRef.current;
		const group = groupRef.current;

		// If either of them is null, exit early
		if (!svg || !group) return;

		// Create a behavior object for the zooming
		const behavior = zoom<SVGSVGElement, unknown>()
			// Limit zoom extent
			.scaleExtent([0.1, 20])
			// Every time the user zooms or pans, d3 calls this.
			.on('zoom', (event) => {
				// This will get set on the <g> and this will move and scale shapes.
				group.setAttribute('transform', event.transform.toString());
			});

		// Select the svg and attach the behavior
		select(svg).call(behavior);

		// Cleanup function
		return () => {
			select(svg).on('.zoom', null);
		};
		// Only run this once.
	}, []);
	
	return (
		<svg ref={svgRef} id="mainSvgCanvas" height="300" width="300" viewBox='0 0 300 300'>
			<g ref={groupRef} id="mainGroup">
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