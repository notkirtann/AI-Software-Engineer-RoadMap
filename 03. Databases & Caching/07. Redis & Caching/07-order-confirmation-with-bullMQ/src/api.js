import express from "express";
import emailQueue from "./emailQueue.js";


const app = express();

app.use(express.json());

app.post("/welcome-email", async (req, res) => {
  const job = await emailQueue.add(
    "send-welcome-email",
     {
      to: req.body.to,
      subject: "Welcome to our service!",
      body: "Thank you for signing up for our service. We're excited to have you on board!",
     },
    {
      attempts: 3, // Number of retry attempts if the job fails
      backoff: {
        type: "exponential", // Use exponential backoff strategy
        delay: 5000, // Initial delay of 5 seconds before retrying
      },    
    });
  res.status(200).json({ message: "Email job added successfully", jobId: job.id });
});

app.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});