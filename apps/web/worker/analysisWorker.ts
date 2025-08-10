import { Worker, Job } from 'bullmq'
import IORedis from 'ioredis'
import { prisma } from '@/../../apps/web/lib/prisma'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { chromium } from 'playwright'

const connection = new IORedis(process.env.REDIS_URL as string)

const s3 = new S3Client({
  region: process.env.S3_REGION || 'us-east-1',
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY!, secretAccessKey: process.env.S3_SECRET_KEY! },
})

async function htmlToPdf(html: string): Promise<Buffer> {
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  const pdf = await page.pdf({ format: 'A4', displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:10px;width:100%;text-align:center;"><span class="pageNumber"></span>/<span class="totalPages"></span></div>', margin: { top: '20mm', bottom: '15mm' } })
  await browser.close()
  return pdf
}

function renderHtml(summary: any) {
  const date = new Date().toISOString()
  return `<!doctype html><html><head><meta charset="utf-8"/><title>EDEP Report</title></head><body><h1>EDEP Report</h1><p>Date: ${date}</p><pre>${JSON.stringify(summary, null, 2)}</pre></body></html>`
}

async function uploadPdf(buf: Buffer, key: string) {
  await s3.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key, Body: buf, ContentType: 'application/pdf' }))
  const base = process.env.S3_PUBLIC_BASE_URL || `${process.env.S3_ENDPOINT}/${process.env.S3_BUCKET}`
  return `${base}/${key}`
}

async function analyzeAnswers(answers: any) {
  // Placeholder AI: summarize keys count; real OpenAI call in 6/6 or later
  const summary = { state: 'ok', keySignals: Object.keys(answers).slice(0, 5), decision: 'undecided' }
  const insights = { strengths: [], risks: [], actions: [] }
  const cohort = { similarGroup: 'default', distribution: {} }
  return { summary, insights, cohort }
}

async function processJob(job: Job) {
  const started = Date.now()
  const { responseId } = job.data as { responseId: string }
  await prisma.analysisJob.update({ where: { responseId }, data: { status: 'processing', startedAt: new Date() } })

  try {
    const response = await prisma.response.findUniqueOrThrow({ where: { id: responseId } })
    const result = await analyzeAnswers(response.answers)
    const html = renderHtml(result)
    const pdf = await htmlToPdf(html)
    const key = `reports/${responseId}.pdf`
    const url = await uploadPdf(pdf, key)

    await prisma.analysisReport.upsert({
      where: { responseId },
      update: { summary: result, html, pdfUrl: url },
      create: { responseId, summary: result, html, pdfUrl: url },
    })
    await prisma.analysisJob.update({ where: { responseId }, data: { status: 'done', finishedAt: new Date() } })
  } catch (e: any) {
    await prisma.analysisJob.update({ where: { responseId }, data: { status: 'failed', finishedAt: new Date(), error: e?.message?.slice(0, 500) } })
    throw e
  } finally {
    const latency = Date.now() - started
    await prisma.auditLog.create({ data: { action: 'analysis.latency', meta: { responseId, latency } } })
  }
}

export const worker = new Worker('analysisQueue', processJob, { connection, concurrency: 2 })

worker.on('completed', (job) => console.log('completed', job.id))
worker.on('failed', (job, err) => console.error('failed', job?.id, err.message))


