import prisma from "db";
import { Kafka } from "kafkajs";

const TOPIC_NAME = "zap_events";

const kafka = new Kafka({
  clientId: "outbox-processor",
  brokers: ["localhost:9092"],
});

async function main() {
  const producer = kafka.producer();
  await producer.connect();

  while (true) {
    const zapRuns = await prisma.zapRunOutbox.findMany({
      take: 10,
    });

    await producer.send({
      topic: TOPIC_NAME,
      messages: zapRuns.map((zapRun) => {
        return {
          value: JSON.stringify({
            zapRunId: zapRun.id,
          }),
        };
      }),
    });

    await prisma.zapRunOutbox.deleteMany({
      where: {
        id: {
          in: zapRuns.map((zapRun) => zapRun.id),
        },
      },
    });
  }
}

main();
