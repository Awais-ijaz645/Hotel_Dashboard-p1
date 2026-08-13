const express = require("express");
const cors = require("cors");
const { z } = require("zod");
const mongoose = require("mongoose");
require("dotenv").config();

// 1. Import the Lead Model from the models folder
const Lead = require("./models/Lead");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 2. Connect to Online MongoDB Atlas
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("📦 Connected to Online MongoDB Atlas successfully!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// 3. Zod Validation Schema (The Bouncer)
const leadValidationSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters long" }),
  email: z.string().email({ message: "Invalid email format" }),
  message: z.string().min(5, { message: "Message must be at least 5 characters long" }),
  status: z.enum(["new", "contacted", "closed"]).default("new"),
});

app.post("/api/leads", async (req, res, next) => {
  try {
    const validationResult = leadValidationSchema.safeParse(req.body);

    if (!validationResult.success) {
      const errorMessages = validationResult.error.issues.map((err) => err.message);
      return res.status(400).json({
        success: false,
        error: "Validation Failed",
        details: errorMessages,
      });
    }

    const cleanData = validationResult.data;

    // Save or Update in Online Database using the separate Lead Model
    const updatedLead = await Lead.findOneAndUpdate(
      { email: cleanData.email },
      { $set: cleanData },
      { returnDocument: 'after', upsert: true }
    );

    console.log("🎉 Lead saved to Online MongoDB Cloud ID:", updatedLead._id);

    return res.status(201).json({
      success: true,
      message: "Lead successfully saved or updated in Cloud CRM!",
      data: updatedLead,
    });

  } catch (error) {
    next(error);
  }
});

app.use((err, req, res, next) => {
  console.error("🔥 Centralized Error Caught:", err.message);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: "Something went wrong on our server.",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});