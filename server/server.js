require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const jobRouter = require("./routes/job.route");

// --- Import Routes ---
const authRouter = require("./routes/auth.route");
const userRouter = require("./routes/user.route"); // FIX: Corrected typo from userRotuer
const gigRouter = require("./routes/gig.route");
const orderRoute = require("./routes/order.route"); 

const conversationRouter = require("./routes/conversation.route");
const freelancingRequestRouter = require("./routes/freelancingRequest.route");
const projectRouter = require("./routes/project.route");
const applicationRouter = require("./routes/application.route");
const projectConversationRouter = require("./routes/projectConversation.route.js");

// --- App Initialization ---
const app = express();
const ENV = process.env;
const PORT = ENV.PORT || 7000; // Provide a default port
const DB_URI = ENV.DB_URI;

// --- Middleware ---
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
  })
);
// Log requests only in development mode
if (ENV.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
app.use(express.json()); // To parse JSON request bodies
app.use(cookieParser()); // To parse cookies

// --- Mount Routes ---
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter); // Standard REST practice is to use plural "users"
app.use("/api/gigs", gigRouter);
app.use("/api/orders", orderRoute);
app.use("/api/conversations", conversationRouter); // Standard REST practice is to use plural "conversations"
app.use("/api/jobs", jobRouter);
app.use("/api/freelancing-requests", freelancingRequestRouter);
app.use("/api/projects", projectRouter);
app.use("/api/applications", applicationRouter); 
app.use("/api/project-conversations", projectConversationRouter); 


// --- Global Error Handling Middleware ---
// This should be the last 'app.use()'
app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Internal Server Error";
  
  // Log the full error for debugging, especially in development
  console.error(err.stack);

  return res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    message: errorMessage,
  });
});

// --- Restructured Server Startup ---
const startServer = async () => {
  try {
    // FIX: Call and wait for connectDB *before* starting the server
    await connectDB(DB_URI);
    
    app.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to the database.");
    console.error(error);
    process.exit(1); // Exit the process with an error code
  }
};

// --- Start the Application ---
startServer();
