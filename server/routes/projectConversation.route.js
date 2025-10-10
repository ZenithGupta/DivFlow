const router = require("express").Router();
const { 
    createOrGetConversation,
    getProjectConversations,
    sendMessage,
    getMessages 
} = require("../controllers/projectConversation.controller.js");
const isAuth = require("../middleware/jwt");

router.use(isAuth);

router.post("/", createOrGetConversation);
router.get("/project/:projectId", getProjectConversations);
router.get("/:conversationId/messages", getMessages);
router.post("/:conversationId/messages", sendMessage);

module.exports = router;