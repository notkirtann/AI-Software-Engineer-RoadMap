import {Worker} from 'bullmq';
import {connection} from './queue.js';

const worker = new Worker(
  'email',
  async (job) => {
    console.log(`Processing job ${job.id}-${job.name} with data:`, job.data);
    // Add your job processing logic here
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate async work
    console.log(`Job ${job.id}-${job.name} completed`);
  },
  connection
);

worker.on('completed', (job) => {
  console.log(`Job ${job.id}-${job.name} has been completed`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job.id}-${job.name} has failed with error:`, err);
});

// in production we will handle much more events like stalled, progress, etc. but for this demo we will keep it simple
