require("dotenv").config();

const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = (process.env.MONGODB_URI || "").trim();

// Ensure uploads directory exists for community media & preservation evidence
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use("/uploads", express.static(uploadsDir));

// Multer storage for photos/videos uploaded by community members
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 } // 25 MB per file
});

/* ==========================================================================
   Mongoose Schemas & Models
   ========================================================================== */

const heritageSiteSchema = new mongoose.Schema(
  {
    siteId: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    categoryKey: { type: String, default: "lesser-known", trim: true },
    era: { type: String, default: "Historic" },
    status: { type: String, default: "Verified" },
    location: { type: String, default: "Local Heritage District" },
    description: { type: String, required: true },
    imageUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

const culturalEventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    datetime: { type: String, required: true },
    venue: { type: String, required: true, trim: true },
    category: { type: String, default: "Community Event" },
    entry: { type: String, default: "Open Registration" },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

const eventRsvpSchema = new mongoose.Schema(
  {
    eventId: { type: String, required: true },
    eventName: { type: String, required: true },
    contact: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const submissionSchema = new mongoose.Schema(
  {
    submissionId: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    author: { type: String, default: "Community Contributor", trim: true },
    date: { type: String, required: true },
    location: { type: String, default: "Local District" },
    era: { type: String, default: "" },
    categoryKey: { type: String, default: "lesser-known" },
    description: { type: String, default: "" },
    mediaPaths: [{ type: String }],
    status: {
      type: String,
      enum: ["pending", "verified & published", "revision requested", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);

const preservationReportSchema = new mongoose.Schema(
  {
    alertId: { type: String, required: true, unique: true },
    site: { type: String, required: true, trim: true },
    issue: { type: String, required: true },
    urgency: { type: String, default: "Medium" },
    reporterContact: { type: String, default: "" },
    evidencePaths: [{ type: String }],
    status: { type: String, default: "Logged — Pending Inspector Assignment" }
  },
  { timestamps: true }
);

const bookmarkSchema = new mongoose.Schema(
  {
    siteId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, default: "Heritage Site" },
    href: { type: String, default: "explore.html" },
    note: { type: String, default: "Saved from Heritage Explorer." }
  },
  { timestamps: true }
);

const HeritageSite = mongoose.model("HeritageSite", heritageSiteSchema);
const CulturalEvent = mongoose.model("CulturalEvent", culturalEventSchema);
const EventRsvp = mongoose.model("EventRsvp", eventRsvpSchema);
const Submission = mongoose.model("Submission", submissionSchema);
const PreservationReport = mongoose.model("PreservationReport", preservationReportSchema);
const Bookmark = mongoose.model("Bookmark", bookmarkSchema);

/* ==========================================================================
   Database Connection
   ========================================================================== */

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

function requireDb(_req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database not connected",
      message: "Paste a valid MongoDB Atlas connection string into .env (MONGODB_URI) and restart the server."
    });
  }
  return next();
}

async function connectDatabase() {
  const hasPlaceholder =
    !MONGODB_URI ||
    MONGODB_URI.includes("<username>") ||
    MONGODB_URI.includes("<password>") ||
    MONGODB_URI.includes("<cluster-url>");

  if (hasPlaceholder) {
    console.warn(
      "[MongoDB] MONGODB_URI in .env still uses placeholder values. Paste your MongoDB Atlas connection string to enable database persistence."
    );
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("[MongoDB] Connected to MongoDB Atlas successfully.");
  } catch (err) {
    console.error("[MongoDB] Connection failed:", err.message);
  }
}

/* ==========================================================================
   API Routes
   ========================================================================== */

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    databaseConnected: isDbConnected(),
    readyState: mongoose.connection.readyState
  });
});

// Heritage Sites
app.get("/api/sites", requireDb, async (_req, res, next) => {
  try {
    const sites = await HeritageSite.find().sort({ createdAt: -1 });
    res.json(sites);
  } catch (err) {
    next(err);
  }
});

app.post("/api/sites", requireDb, async (req, res, next) => {
  try {
    const { title, category, categoryKey, era, location, description, imageUrl } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: "title and description are required." });
    }
    const site = await HeritageSite.create({
      siteId: `site-${Date.now()}`,
      title,
      category: category || "Heritage Site",
      categoryKey: categoryKey || "monument",
      era: era || "Historic",
      location: location || "Verified Regional Registry",
      description,
      imageUrl: imageUrl || ""
    });
    res.status(201).json(site);
  } catch (err) {
    next(err);
  }
});

// Cultural Events & RSVPs
app.get("/api/events", requireDb, async (_req, res, next) => {
  try {
    const events = await CulturalEvent.find().sort({ datetime: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
});

app.post("/api/events", requireDb, async (req, res, next) => {
  try {
    const { name, datetime, venue, category, entry, notes } = req.body;
    if (!name || !datetime || !venue) {
      return res.status(400).json({ error: "name, datetime, and venue are required." });
    }
    const event = await CulturalEvent.create({
      name,
      datetime,
      venue,
      category: category || "Community Event",
      entry: entry || "Open Registration",
      notes: notes || ""
    });
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
});

app.post("/api/rsvps", requireDb, async (req, res, next) => {
  try {
    const { eventId, eventName, contact } = req.body;
    if (!eventName || !contact) {
      return res.status(400).json({ error: "eventName and contact are required." });
    }
    const rsvp = await EventRsvp.create({
      eventId: eventId || "custom",
      eventName,
      contact
    });
    res.status(201).json(rsvp);
  } catch (err) {
    next(err);
  }
});

// Community Submissions (supports file uploads)
app.get("/api/submissions", requireDb, async (_req, res, next) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });
    res.json(submissions);
  } catch (err) {
    next(err);
  }
});

app.post("/api/submissions", requireDb, upload.array("files", 5), async (req, res, next) => {
  try {
    const { type, title, author, location, era, categoryKey, description } = req.body;
    if (!type || !title) {
      return res.status(400).json({ error: "type and title are required." });
    }
    const mediaPaths = (req.files || []).map((f) => `/uploads/${f.filename}`);
    const submission = await Submission.create({
      submissionId: `SUB-${Date.now().toString().slice(-5)}`,
      type,
      title,
      author: author || "Community Contributor",
      date: new Date().toISOString().slice(0, 10),
      location: location || "Local District",
      era: era || "",
      categoryKey: categoryKey || "lesser-known",
      description: description || "",
      mediaPaths,
      status: "pending"
    });
    res.status(201).json(submission);
  } catch (err) {
    next(err);
  }
});

app.patch("/api/submissions/:id", requireDb, async (req, res, next) => {
  try {
    const { action } = req.body;
    const statusMap = {
      approve: "verified & published",
      revise: "revision requested",
      reject: "rejected"
    };
    const nextStatus = statusMap[action];
    if (!nextStatus) {
      return res.status(400).json({ error: "Invalid action. Use approve, revise, or reject." });
    }

    const submission = await Submission.findOneAndUpdate(
      { submissionId: req.params.id },
      { status: nextStatus },
      { new: true }
    );
    if (!submission) {
      return res.status(404).json({ error: "Submission not found." });
    }

    if (action === "approve" && submission.type === "Lesser-Known Site") {
      await HeritageSite.findOneAndUpdate(
        { siteId: `site-${submission.submissionId.toLowerCase()}` },
        {
          siteId: `site-${submission.submissionId.toLowerCase()}`,
          title: submission.title,
          category: "Lesser-Known Heritage Site",
          categoryKey: submission.categoryKey || "lesser-known",
          era: submission.era || "Community Documented",
          location: submission.location || "Local Heritage District",
          description: submission.description || submission.title,
          imageUrl: submission.mediaPaths[0] || ""
        },
        { upsert: true, new: true }
      );
    }

    res.json(submission);
  } catch (err) {
    next(err);
  }
});

// Preservation Reports (supports photo evidence uploads)
app.get("/api/reports", requireDb, async (_req, res, next) => {
  try {
    const reports = await PreservationReport.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    next(err);
  }
});

app.post("/api/reports", requireDb, upload.array("evidence", 5), async (req, res, next) => {
  try {
    const { site, issue, urgency, reporterContact } = req.body;
    if (!site || !issue) {
      return res.status(400).json({ error: "site and issue are required." });
    }
    const evidencePaths = (req.files || []).map((f) => `/uploads/${f.filename}`);
    const report = await PreservationReport.create({
      alertId: `ALR-${Date.now().toString().slice(-5)}`,
      site,
      issue,
      urgency: urgency || "Medium",
      reporterContact: reporterContact || "",
      evidencePaths
    });
    res.status(201).json(report);
  } catch (err) {
    next(err);
  }
});

// Bookmarks
app.get("/api/bookmarks", requireDb, async (_req, res, next) => {
  try {
    const bookmarks = await Bookmark.find().sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (err) {
    next(err);
  }
});

app.post("/api/bookmarks", requireDb, async (req, res, next) => {
  try {
    const { siteId, title, category, href, note } = req.body;
    if (!siteId || !title) {
      return res.status(400).json({ error: "siteId and title are required." });
    }
    const bookmark = await Bookmark.findOneAndUpdate(
      { siteId },
      {
        siteId,
        title,
        category: category || "Heritage Site",
        href: href || `explore.html#${siteId}`,
        note: note || "Saved from Heritage Explorer."
      },
      { upsert: true, new: true }
    );
    res.status(201).json(bookmark);
  } catch (err) {
    next(err);
  }
});

app.patch("/api/bookmarks/:siteId", requireDb, async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findOneAndUpdate(
      { siteId: req.params.siteId },
      { note: req.body.note || "" },
      { new: true }
    );
    if (!bookmark) {
      return res.status(404).json({ error: "Bookmark not found." });
    }
    res.json(bookmark);
  } catch (err) {
    next(err);
  }
});

app.delete("/api/bookmarks/:siteId", requireDb, async (req, res, next) => {
  try {
    const deleted = await Bookmark.findOneAndDelete({ siteId: req.params.siteId });
    if (!deleted) {
      return res.status(404).json({ error: "Bookmark not found." });
    }
    res.json({ deleted: true, siteId: req.params.siteId });
  } catch (err) {
    next(err);
  }
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error("[Server Error]", err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

// Start Server
connectDatabase().finally(() => {
  app.listen(PORT, () => {
    console.log(`[Dharohar] Server running at http://localhost:${PORT}`);
  });
});
