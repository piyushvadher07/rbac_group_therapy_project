import cron from "node-cron";
import { fetchAndInsertBatch } from "./utils/fetcher.js";

export default function startCron() {
  const minutes = parseInt(process.env.BATCH_INTERVAL_MINUTES || "3", 10);
  const schedule = `*/${minutes} * * * *`;
  const thirdParty =
    process.env.THIRD_PARTY_API || "https://jsonplaceholder.typicode.com/posts";
  const batchSize = parseInt(process.env.BATCH_SIZE || "50", 10);

  cron.schedule(
    schedule,
    async () => {
      try {
        console.log("Cron: fetching batch from", thirdParty);
        const result = await fetchAndInsertBatch(thirdParty, batchSize);
        console.log("Cron result:", result);
      } catch (err) {
        console.error("Cron error", err.message);
      }
    },
    { scheduled: true }
  );

  console.log("Cron scheduled:", schedule);
}
