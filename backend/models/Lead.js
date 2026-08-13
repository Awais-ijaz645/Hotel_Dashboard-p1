// backend/models/Lead.js
const mongoose = require("mongoose");

const leadSchemaDB = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  message: { type: String, required: true },
  status: { type: String, default: "new" },
}, { timestamps: true });

const Lead = mongoose.model("Lead", leadSchemaDB);

module.exports = Lead;