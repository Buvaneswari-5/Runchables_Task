const express = require("express");
const router = express.Router();

const {
  createMessage,
  getMessages,
  pushMessagesToRedis,
  getMessagesFromRedis,
  clearRedisData,
} = require("../controllers/messageController");

router.post("/messages", createMessage);
router.get("/messages", getMessages);

router.post("/push-to-redis", pushMessagesToRedis);
router.get("/redis/messages", getMessagesFromRedis);
router.delete("/redis/clear", clearRedisData);

module.exports = router;
