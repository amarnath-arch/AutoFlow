import express from "express";
import cors from "cors";
import prisma from "db";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/hooks/catch/:userId/:zapId", async (req, res) => {
  const userId = req.params.userId;
  const zapId = req.params.zapId;
  const metadata = req.body;

  // check if the user Id and zapId exists or not

  try {
    const userExists = await prisma.user.findFirst({
      where: {
        id: userId,
      },
    });

    if (!userExists) {
      return res.status(403).json({
        error: "User does not exist",
      });
    }

    const zapCreatedByUser = await prisma.zap.findFirst({
      where: {
        userId: userId,
        id: zapId,
      },
    });

    if (!zapCreatedByUser) {
      return res.status(403).json({
        error: "zap not created by the user",
      });
    }

    await prisma.$transaction(async (tx) => {
      const zapRun = await tx.zapRun.create({
        data: {
          zapId: zapId,
          metadata,
        },
      });

      await tx.zapRunOutbox.create({
        data: {
          zapRunId: zapRun.id,
        },
      });
    });

    return res.status(200).json({
      message: "zap Run added successfully",
    });
  } catch (err) {
    return res.status(500).json({
      error: err,
    });
  }
});

app.listen(3000);
