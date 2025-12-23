
export interface Bounds {
  minR: number;
  maxR: number;
  minI: number;
  maxI: number;
}

export interface ViewportState {
  bounds: Bounds;
  iterations: number;
}
