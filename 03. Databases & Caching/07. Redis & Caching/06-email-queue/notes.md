#### will be cron job to process the queue and send emails

- **rpush**:  adds the job to the end of the list, maintaining the order of jobs in the queue(first job added would be processed first)
- **lpush**: would add the job to the front of the list, which would reverse the order of jobs in the queue (last job added would be processed first)

do not use lpush for a queue, as it would reverse the order of jobs in the queue

## Drawbacks of using Redis as a queue
- job loss: if the Redis server crashes, all jobs in the queue would be lost. To avoid this, we can use a persistent database like Postgres or MongoDB to store the jobs in the queue. We can use Redis as a cache to store the jobs in memory for faster processing.
- no retry mechanism: Redis does not have a built-in retry mechanism for failed jobs.
- no parallel processing: Redis is single-threaded, so it cannot process multiple jobs simultaneously. This can be a bottleneck for high-throughput applications.