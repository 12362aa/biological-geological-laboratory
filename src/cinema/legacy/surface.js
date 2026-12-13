// Transient drawing surfaces use the same Canvas API as the main film.
export function createCanvas(width,height) {
  const surface=document.createElement('canvas');
  surface.width=width;
  surface.height=height;
  return surface;
}
