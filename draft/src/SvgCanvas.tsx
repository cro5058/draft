// SvgCanvas styling
import './SvgCanvas.css';

export default function SvgCanvas() {
	return (
		<svg id="mainSvgCanvas" height="300" width="300">
			<circle id="circle1" cx="150" cy="150" r="25" style={{fill:"red", }} />
		</svg>
	)
}