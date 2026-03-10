import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import productRoutes from "./routes/productRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { protectAdmin } from "./middleware/adminAuth.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || ["http://localhost:5173", "http://localhost:5174"];

// Middlewares — cors MUST come before helmet
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// app.options(/.*/, cors()); // Removed as cors middleware handles preflight
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false,
  })
);
app.use(express.json());
app.use(morgan("tiny"));

app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
});

// Static files
app.use("/images", express.static(path.join(__dirname, "public/images")));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/admin", adminRoutes); 

// ─── Protected Admin Routes ────────────────────────────────
// These wrap the same controllers but require admin token
app.use("/api/admin/orders", protectAdmin, orderRoutes);
app.use("/api/admin/reviews", protectAdmin, reviewRoutes);
app.use("/api/admin/products", protectAdmin, productRoutes);
app.use("/api/admin/gallery", protectAdmin, galleryRoutes);

export default app;