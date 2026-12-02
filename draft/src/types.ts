/*
types.ts

Contains custom types for the shape drawing app as a discriminated union
*/

type ShapeBase = {
	id: string;
	color: string;
};

export type Circle = ShapeBase & {
	type: 'circle';
	cx: number;
	cy: number;
	r: number;
};

export type Rect = ShapeBase & {
	type: 'rect';
	x: number;
	y: number;
	width: number;
	height: number;
};

export type Line = ShapeBase & {
	type: 'line';
	x1: number;
	y1: number;

	x2: number;
	y2: number;
}

// Export the Shape type!
export type Shape = Circle | Rect | Line;