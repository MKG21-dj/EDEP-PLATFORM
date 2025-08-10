import { Queue, QueueEvents, JobsOptions } from 'bullmq'
import IORedis from 'ioredis'

const connection = new IORedis(process.env.REDIS_URL as string, {
  maxRetriesPerRequest: null,
})

export const analysisQueue = new Queue('analysisQueue', { connection })
export const analysisQueueEvents = new QueueEvents('analysisQueue', { connection })

export async function enqueueAnalysis(responseId: string) {
  // Idempotent: jobId = responseId
  const opts: JobsOptions = { jobId: responseId, attempts: 5, backoff: { type: 'exponential', delay: 1000 } }
  await analysisQueue.add('analyze', { responseId }, opts)
  return { jobId: responseId }
}


