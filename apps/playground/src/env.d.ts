/// <reference types="vite/client" />

declare module '@bot-avatar/core/rin' {}

/** A Markdown file, rendered at build time by plugins/markdown.ts. */
declare module '*.md' {
  const doc: { title: string; html: string; headings: { depth: number; id: string; text: string }[] };
  export default doc;
}
declare module '*.md?meta' {
  const meta: { title: string; headings: { depth: number; id: string; text: string }[] };
  export default meta;
}

declare module '@mojs/core' {
  export class CustomShape {
    getShape(): string;
    getLength?(): number;
  }
  export class Shape {
    el: HTMLElement;
    constructor(options?: Record<string, unknown>);
    play(): this;
    replay(): this;
    then(options: Record<string, unknown>): this;
  }
  export class ShapeSwirl extends Shape {}
  export class Burst extends Shape {}
  export class Timeline {
    constructor(options?: Record<string, unknown>);
    add(...items: unknown[]): this;
    play(): this;
  }
  export function addShape(name: string, shapeClass: typeof CustomShape): void;
  export function stagger(fn: (i: number, total: number) => unknown): unknown;
  const mojs: {
    Shape: typeof Shape;
    ShapeSwirl: typeof ShapeSwirl;
    Burst: typeof Burst;
    Timeline: typeof Timeline;
    CustomShape: typeof CustomShape;
    addShape: typeof addShape;
    stagger: typeof stagger;
  };
  export default mojs;
}
