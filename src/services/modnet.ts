import { env, AutoModel, AutoProcessor, RawImage } from '@huggingface/transformers'

let modelPromise: Promise<any> | null = null
let processorPromise: Promise<any> | null = null

export async function removeBackgroundLocal(imageUrl: string): Promise<string> {
  if (!(navigator as any).gpu) throw new Error('WebGPU is not supported in this browser.')

  env.backends.onnx.wasm!.proxy = false

  modelPromise ??= AutoModel.from_pretrained('Xenova/modnet', { device: 'webgpu' })
  processorPromise ??= AutoProcessor.from_pretrained('Xenova/modnet')

  const [model, processor] = await Promise.all([modelPromise, processorPromise])

  const img = await RawImage.fromURL(imageUrl)
  const { pixel_values } = await processor(img)
  const { output } = await model({ input: pixel_values })

  const maskData = (
    await RawImage.fromTensor(output[0].mul(255).to('uint8')).resize(img.width, img.height)
  ).data

  const canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext('2d')!

  ctx.drawImage(img.toCanvas(), 0, 0)

  const pixelData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < maskData.length; i++) {
    pixelData.data[4 * i + 3] = maskData[i]
  }
  ctx.putImageData(pixelData, 0, 0)

  return canvas.toDataURL('image/png')
}
