import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { spawn } from 'node:child_process'
import sharp from 'sharp'
import ffmpegPath from 'ffmpeg-static'

const root = resolve(process.cwd())

const imageTargets = [
  { in: 'src/assets/hero_img.png', out: 'src/assets/hero_img.webp', width: 1600, quality: 72 },
  { in: 'src/assets/bgImage1.png', out: 'src/assets/bgImage1.webp', width: 1280, quality: 68 },
  { in: 'src/assets/bgImage2.png', out: 'src/assets/bgImage2.webp', width: 1280, quality: 68 },
  { in: 'src/assets/LeadWisdomLogo.png', out: 'src/assets/LeadWisdomLogo.webp', width: 420, quality: 75 },
  { in: 'src/assets/work_fitness_app.png', out: 'src/assets/work_fitness_app.webp', width: 960, quality: 72 },
]

const transcodeVideo = () => {
  if (!ffmpegPath) {
    throw new Error('ffmpeg binary not found. ffmpeg-static failed to resolve.')
  }

  const source = resolve(root, 'src/assets/hero_video.mp4')
  const output = resolve(root, 'src/assets/hero_video_optimized.mp4')

  return new Promise((resolvePromise, rejectPromise) => {
    const args = [
      '-y',
      '-i',
      source,
      '-vf',
      'scale=1280:-2',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '30',
      '-movflags',
      '+faststart',
      '-pix_fmt',
      'yuv420p',
      '-an',
      output,
    ]

    const proc = spawn(ffmpegPath, args, { stdio: 'inherit' })

    proc.on('error', rejectPromise)
    proc.on('exit', (code) => {
      if (code === 0) {
        resolvePromise()
        return
      }
      rejectPromise(new Error(`ffmpeg exited with code ${code}`))
    })
  })
}

const optimizeImage = async (target) => {
  const inputPath = resolve(root, target.in)
  const outputPath = resolve(root, target.out)

  await mkdir(dirname(outputPath), { recursive: true })

  await sharp(inputPath)
    .resize({ width: target.width, withoutEnlargement: true })
    .webp({ quality: target.quality, effort: 5 })
    .toFile(outputPath)
}

const run = async () => {
  for (const target of imageTargets) {
    await optimizeImage(target)
  }

  await transcodeVideo()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
