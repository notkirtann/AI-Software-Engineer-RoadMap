import express from "express";
import Redis from "ioredis";

const app = express();
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
const PORT = process.env.PORT || 3000;
const QUEUE_KEY = "queue:emails";

app.use(express.json());

app.post("/email", async (req, res) => {
  const { email, subject, content } = req.body;

  try {
    //will be cron job to process the queue and send emails
    const job = { email, subject, content, timestamp: Date.now() };
    await redis.lpush(QUEUE_KEY, JSON.stringify(job));
    //! rpush adds the job to the end of the list, maintaining the order of jobs in the queue(first job added would be processed first)
    //! lpush would add the job to the front of the list, which would reverse the order of jobs in the queue (last job added would be processed first)
    
    res.status(201).json({ success: true, message: "Email added to queue" });
  } catch (error) {
    console.error("Error adding email to queue:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.get("/email/queue", async (req, res) => {
  try {
    const queueLength = await redis.llen(QUEUE_KEY);
    res.json({ queueLength });
  } catch (error) {
    console.error("Error fetching email queue length:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.get("/email/process-one", async (req, res) => {
  try {
    const rawJob = await redis.rpop(QUEUE_KEY);
    if (!rawJob) {
      return res.status(404).json({ success: false, message: "No jobs in queue" });
    }
    const job = JSON.parse(rawJob);
    // Simulate email sending (in a real application, you would integrate with an email service)
    console.log(`Sending email to: ${job.email}, Subject: ${job.subject}, Content: ${job.content}`);
    res.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Error processing email:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
