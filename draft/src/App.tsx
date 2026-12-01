import './App.css'
import SvgCanvas from './SvgCanvas';
import { useState } from 'react';

export default function App() {
  const [shapes, setShapes] = useState([]);

  return (
  <>
    <p>Hey there! I am using React.</p>
    <SvgCanvas />
  </>
  );
}
