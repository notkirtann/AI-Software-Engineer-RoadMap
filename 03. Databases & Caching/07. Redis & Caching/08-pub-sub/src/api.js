import express from "express";
import Redis from "ioredis";

const app = express();
const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/publish", async (req, res) => {
  const { message } = req.body;
  const recipients = await publisher.publish(
    "my-channel", 
    JSON.stringify(message)
  );
  res.status(200).send("Message published");
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
