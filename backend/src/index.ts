import app from "./app.js";
import env from "./config/env.ts";
import connectDB from "./lib/mongo.ts";
const port = env.PORT || 3000;
await connectDB();
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
