import './App.css'
import SvgCanvas from './SvgCanvas';
import type { Shape } from './types';


const shapesList: Shape[] = [
  { id: 'c1', type: 'circle', cx: 150, cy: 150, r: 25, color: 'red' },
  { id: 'c2', type: 'circle', cx: 80, cy: 80, r: 40, color: 'blue' },
  { id: 'r1', type: 'rect', x: 10, y: 10, width: 20, height: 20, color: 'green' },
];


export default function App() {
  return (
  <>
    <p>Hey there! I am using React.</p>
    <SvgCanvas shapes={shapesList} />
  </>
  );
}
