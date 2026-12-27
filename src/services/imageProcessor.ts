export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = reject
    r.readAsDataURL(file)
  })
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function generateFallbackDepth(img: HTMLImageElement): string {
  const c = document.createElement('canvas')
  c.width = img.naturalWidth
  c.height = img.naturalHeight
  const ctx = c.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const data = ctx.getImageData(0, 0, c.width, c.height)
  for (let i = 0; i < data.data.length; i += 4) {
    const g = data.data[i] * 0.299 + data.data[i + 1] * 0.587 + data.data[i + 2] * 0.114
    const v = Math.round(g)
    data.data[i] = data.data[i + 1] = data.data[i + 2] = v
  }
  ctx.putImageData(data, 0, 0)
  return c.toDataURL('image/png')
}
