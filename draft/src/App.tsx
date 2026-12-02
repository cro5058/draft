import './App.css'
import SvgCanvas from './SvgCanvas';
import type { Shape } from './types';
import { useState } from 'react'; 


const shapesList: Shape[] = [
  { id: 'c1', type: 'circle', cx: 150, cy: 150, r: 25, color: 'red' },
  { id: 'c2', type: 'circle', cx: 80, cy: 80, r: 40, color: 'blue' },
  { id: 'r1', type: 'rect', x: 10, y: 10, width: 20, height: 20, color: 'green' },
];


export default function App() {
  // Shapes that are to be drawn on the canvas
  const [shapes, setShapes] = useState<Shape[]>(shapesList);

  // Next shape to draw
  //FIXME: keep track of the next shape to draw
  const [nextShape, setNextShape] = useState(null);

  function clearCanvas() {
    setShapes([]);
  }

  return (
  <>
    <div>
      { /* FIXME: make the buttons work */ }
      <h1>SVG Canvas</h1>
      <button>Circle</button>
      <button>Rectangle</button>
      <button>Line</button>
      <button onClick={ () => clearCanvas()}>Clear Canvas</button>
    </div>
      <SvgCanvas shapes={shapes} />
  </>
  );
}