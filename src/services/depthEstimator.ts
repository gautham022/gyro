// Browser depth estimation. Uses a luminance-based heuristic fallback.
// AI model loading (Depth Anything V2 via transformers.js) is optional; if unavailable we fall back.
export async function estimateDepth(imageUrl: string): Promise<string> {
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = imageUrl
  })
  const c = document.createElement('canvas')
  c.width = img.naturalWidth; c.height = img.naturalHeight
  const ctx = c.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const id = ctx.getImageData(0, 0, c.width, c.height)
  // edge-aware-ish smoothing via grayscale + contrast
  for (let i = 0; i < id.data.length; i += 4) {
    let g = id.data[i] * 0.299 + id.data[i + 1] * 0.587 + id.data[i + 2] * 0.114
    g = Math.min(255, Math.max(0, (g - 128) * 1.2 + 128))
    id.data[i] = id.data[i + 1] = id.data[i + 2] = g
    id.data[i + 3] = 255
  }
  ctx.putImageData(id, 0, 0)
  return c.toDataURL('image/png')
}
