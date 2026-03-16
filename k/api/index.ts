import __vite__cjsImport0_express from "/node_modules/.vite/deps/express.js?v=9a8b0aa8"; const express = __vite__cjsImport0_express.__esModule ? __vite__cjsImport0_express.default : __vite__cjsImport0_express;
import { createServer as createViteServer } from "/node_modules/.vite/deps/vite.js?v=f7a1cf86";
import path from "/@id/__vite-browser-external:path";
import __vite__cjsImport3_replicate from "/node_modules/.vite/deps/replicate.js?v=7f1f5171"; const Replicate = __vite__cjsImport3_replicate.__esModule ? __vite__cjsImport3_replicate.default : __vite__cjsImport3_replicate;
import __vite__cjsImport4_dotenv from "/node_modules/.vite/deps/dotenv.js?v=86b82116"; const dotenv = __vite__cjsImport4_dotenv.__esModule ? __vite__cjsImport4_dotenv.default : __vite__cjsImport4_dotenv;
import __vite__cjsImport5_cors from "/node_modules/.vite/deps/cors.js?v=02332585"; const cors = __vite__cjsImport5_cors.__esModule ? __vite__cjsImport5_cors.default : __vite__cjsImport5_cors;
dotenv.config();
async function startServer() {
  const app = express();
  const PORT = 3e3;
  app.use(cors());
  app.use(express.json({ limit: "50mb" }));
  const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN || "r8_2bBXP56roToXKQQLchHkhbJrw9iYGGA38tyEd";
  const replicate = new Replicate({
    auth: REPLICATE_TOKEN.trim()
  });
  app.post("/api/generate-video", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }
      if (!REPLICATE_TOKEN || REPLICATE_TOKEN.includes("MY_REPLICATE_TOKEN")) {
        throw new Error("Invalid Replicate API Token. Please set REPLICATE_API_TOKEN in Secrets.");
      }
      console.log("Generating video for prompt:", prompt);
      console.log("Using Token (first 5 chars):", REPLICATE_TOKEN.substring(0, 5) + "...");
      const output = await replicate.run(
        "anotherjesse/zeroscope-v2-xl:9f747673007c9737249ee5430f05d6992112c84ad4fec56fd9d55507463ef052",
        {
          input: {
            prompt,
            num_frames: 24,
            fps: 8,
            width: 576,
            height: 320
          }
        }
      );
      console.log("Replicate Output:", output);
      res.json({ output });
    } catch (error) {
      console.error("Replicate Error Details:", error);
      res.status(500).json({ error: error.message || "Failed to generate video" });
    }
  });
  if (true) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxhQUFhO0FBQ3BCLFNBQVMsZ0JBQWdCLHdCQUF3QjtBQUNqRCxPQUFPLFVBQVU7QUFDakIsT0FBTyxlQUFlO0FBQ3RCLE9BQU8sWUFBWTtBQUNuQixPQUFPLFVBQVU7QUFFakIsT0FBTyxPQUFPO0FBRWQsZUFBZSxjQUFjO0FBQzNCLFFBQU0sTUFBTSxRQUFRO0FBQ3BCLFFBQU0sT0FBTztBQUViLE1BQUksSUFBSSxLQUFLLENBQUM7QUFDZCxNQUFJLElBQUksUUFBUSxLQUFLLEVBQUUsT0FBTyxPQUFPLENBQUMsQ0FBQztBQUV2QyxRQUFNLGtCQUFrQixRQUFRLElBQUksdUJBQXVCO0FBRTNELFFBQU0sWUFBWSxJQUFJLFVBQVU7QUFBQSxJQUM5QixNQUFNLGdCQUFnQixLQUFLO0FBQUEsRUFDN0IsQ0FBQztBQUdELE1BQUksS0FBSyx1QkFBdUIsT0FBTyxLQUFLLFFBQVE7QUFDbEQsUUFBSTtBQUNGLFlBQU0sRUFBRSxPQUFPLElBQUksSUFBSTtBQUN2QixVQUFJLENBQUMsUUFBUTtBQUNYLGVBQU8sSUFBSSxPQUFPLEdBQUcsRUFBRSxLQUFLLEVBQUUsT0FBTyxxQkFBcUIsQ0FBQztBQUFBLE1BQzdEO0FBRUEsVUFBSSxDQUFDLG1CQUFtQixnQkFBZ0IsU0FBUyxvQkFBb0IsR0FBRztBQUN0RSxjQUFNLElBQUksTUFBTSx5RUFBeUU7QUFBQSxNQUMzRjtBQUVBLGNBQVEsSUFBSSxnQ0FBZ0MsTUFBTTtBQUNsRCxjQUFRLElBQUksZ0NBQWdDLGdCQUFnQixVQUFVLEdBQUcsQ0FBQyxJQUFJLEtBQUs7QUFJbkYsWUFBTSxTQUFTLE1BQU0sVUFBVTtBQUFBLFFBQzdCO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFlBQ0w7QUFBQSxZQUNBLFlBQVk7QUFBQSxZQUNaLEtBQUs7QUFBQSxZQUNMLE9BQU87QUFBQSxZQUNQLFFBQVE7QUFBQSxVQUNWO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxjQUFRLElBQUkscUJBQXFCLE1BQU07QUFDdkMsVUFBSSxLQUFLLEVBQUUsT0FBTyxDQUFDO0FBQUEsSUFDckIsU0FBUyxPQUFZO0FBQ25CLGNBQVEsTUFBTSw0QkFBNEIsS0FBSztBQUMvQyxVQUFJLE9BQU8sR0FBRyxFQUFFLEtBQUssRUFBRSxPQUFPLE1BQU0sV0FBVywyQkFBMkIsQ0FBQztBQUFBLElBQzdFO0FBQUEsRUFDRixDQUFDO0FBR0QsTUFBSSxNQUF1QztBQUN6QyxVQUFNLE9BQU8sTUFBTSxpQkFBaUI7QUFBQSxNQUNsQyxRQUFRLEVBQUUsZ0JBQWdCLEtBQUs7QUFBQSxNQUMvQixTQUFTO0FBQUEsSUFDWCxDQUFDO0FBQ0QsUUFBSSxJQUFJLEtBQUssV0FBVztBQUFBLEVBQzFCLE9BQU87QUFDTCxVQUFNLFdBQVcsS0FBSyxLQUFLLFFBQVEsSUFBSSxHQUFHLE1BQU07QUFDaEQsUUFBSSxJQUFJLFFBQVEsT0FBTyxRQUFRLENBQUM7QUFDaEMsUUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLFFBQVE7QUFDekIsVUFBSSxTQUFTLEtBQUssS0FBSyxVQUFVLFlBQVksQ0FBQztBQUFBLElBQ2hELENBQUM7QUFBQSxFQUNIO0FBRUEsTUFBSSxPQUFPLE1BQU0sV0FBVyxNQUFNO0FBQ2hDLFlBQVEsSUFBSSxzQ0FBc0MsSUFBSSxFQUFFO0FBQUEsRUFDMUQsQ0FBQztBQUNIO0FBRUEsWUFBWSIsIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiaW5kZXgudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGV4cHJlc3MgZnJvbSBcImV4cHJlc3NcIjtcbmltcG9ydCB7IGNyZWF0ZVNlcnZlciBhcyBjcmVhdGVWaXRlU2VydmVyIH0gZnJvbSBcInZpdGVcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XG5pbXBvcnQgUmVwbGljYXRlIGZyb20gXCJyZXBsaWNhdGVcIjtcbmltcG9ydCBkb3RlbnYgZnJvbSBcImRvdGVudlwiO1xuaW1wb3J0IGNvcnMgZnJvbSBcImNvcnNcIjtcblxuZG90ZW52LmNvbmZpZygpO1xuXG5hc3luYyBmdW5jdGlvbiBzdGFydFNlcnZlcigpIHtcbiAgY29uc3QgYXBwID0gZXhwcmVzcygpO1xuICBjb25zdCBQT1JUID0gMzAwMDtcblxuICBhcHAudXNlKGNvcnMoKSk7XG4gIGFwcC51c2UoZXhwcmVzcy5qc29uKHsgbGltaXQ6ICc1MG1iJyB9KSk7XG5cbiAgY29uc3QgUkVQTElDQVRFX1RPS0VOID0gcHJvY2Vzcy5lbnYuUkVQTElDQVRFX0FQSV9UT0tFTiB8fCBcInI4XzJiQlhQNTZyb1RvWEtRUUxjaEhraGJKcnc5aVlHR0EzOHR5RWRcIjtcbiAgXG4gIGNvbnN0IHJlcGxpY2F0ZSA9IG5ldyBSZXBsaWNhdGUoe1xuICAgIGF1dGg6IFJFUExJQ0FURV9UT0tFTi50cmltKCksXG4gIH0pO1xuXG4gIC8vIEFQSSBSb3V0ZSBmb3IgVmlkZW8gR2VuZXJhdGlvblxuICBhcHAucG9zdChcIi9hcGkvZ2VuZXJhdGUtdmlkZW9cIiwgYXN5bmMgKHJlcSwgcmVzKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHsgcHJvbXB0IH0gPSByZXEuYm9keTtcbiAgICAgIGlmICghcHJvbXB0KSB7XG4gICAgICAgIHJldHVybiByZXMuc3RhdHVzKDQwMCkuanNvbih7IGVycm9yOiBcIlByb21wdCBpcyByZXF1aXJlZFwiIH0pO1xuICAgICAgfVxuXG4gICAgICBpZiAoIVJFUExJQ0FURV9UT0tFTiB8fCBSRVBMSUNBVEVfVE9LRU4uaW5jbHVkZXMoXCJNWV9SRVBMSUNBVEVfVE9LRU5cIikpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBSZXBsaWNhdGUgQVBJIFRva2VuLiBQbGVhc2Ugc2V0IFJFUExJQ0FURV9BUElfVE9LRU4gaW4gU2VjcmV0cy5cIik7XG4gICAgICB9XG5cbiAgICAgIGNvbnNvbGUubG9nKFwiR2VuZXJhdGluZyB2aWRlbyBmb3IgcHJvbXB0OlwiLCBwcm9tcHQpO1xuICAgICAgY29uc29sZS5sb2coXCJVc2luZyBUb2tlbiAoZmlyc3QgNSBjaGFycyk6XCIsIFJFUExJQ0FURV9UT0tFTi5zdWJzdHJpbmcoMCwgNSkgKyBcIi4uLlwiKTtcblxuICAgICAgLy8gVXNpbmcgYSByZWxpYWJsZSB0ZXh0LXRvLXZpZGVvIG1vZGVsOiB6ZXJvc2NvcGUtdjIteGxcbiAgICAgIC8vIE1vZGVsOiBcImFub3RoZXJqZXNzZS96ZXJvc2NvcGUtdjIteGw6OWY3NDc2NzMwMDdjOTczNzI0OWVlNTQzMGYwNWQ2OTkyMTEyYzg0YWQ0ZmVjNTZmZDlkNTU1MDc0NjNlZjA1MlwiXG4gICAgICBjb25zdCBvdXRwdXQgPSBhd2FpdCByZXBsaWNhdGUucnVuKFxuICAgICAgICBcImFub3RoZXJqZXNzZS96ZXJvc2NvcGUtdjIteGw6OWY3NDc2NzMwMDdjOTczNzI0OWVlNTQzMGYwNWQ2OTkyMTEyYzg0YWQ0ZmVjNTZmZDlkNTU1MDc0NjNlZjA1MlwiLFxuICAgICAgICB7XG4gICAgICAgICAgaW5wdXQ6IHtcbiAgICAgICAgICAgIHByb21wdDogcHJvbXB0LFxuICAgICAgICAgICAgbnVtX2ZyYW1lczogMjQsXG4gICAgICAgICAgICBmcHM6IDgsXG4gICAgICAgICAgICB3aWR0aDogNTc2LFxuICAgICAgICAgICAgaGVpZ2h0OiAzMjAsXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICApO1xuXG4gICAgICBjb25zb2xlLmxvZyhcIlJlcGxpY2F0ZSBPdXRwdXQ6XCIsIG91dHB1dCk7XG4gICAgICByZXMuanNvbih7IG91dHB1dCB9KTtcbiAgICB9IGNhdGNoIChlcnJvcjogYW55KSB7XG4gICAgICBjb25zb2xlLmVycm9yKFwiUmVwbGljYXRlIEVycm9yIERldGFpbHM6XCIsIGVycm9yKTtcbiAgICAgIHJlcy5zdGF0dXMoNTAwKS5qc29uKHsgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfHwgXCJGYWlsZWQgdG8gZ2VuZXJhdGUgdmlkZW9cIiB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFZpdGUgbWlkZGxld2FyZSBmb3IgZGV2ZWxvcG1lbnRcbiAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikge1xuICAgIGNvbnN0IHZpdGUgPSBhd2FpdCBjcmVhdGVWaXRlU2VydmVyKHtcbiAgICAgIHNlcnZlcjogeyBtaWRkbGV3YXJlTW9kZTogdHJ1ZSB9LFxuICAgICAgYXBwVHlwZTogXCJzcGFcIixcbiAgICB9KTtcbiAgICBhcHAudXNlKHZpdGUubWlkZGxld2FyZXMpO1xuICB9IGVsc2Uge1xuICAgIGNvbnN0IGRpc3RQYXRoID0gcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksICdkaXN0Jyk7XG4gICAgYXBwLnVzZShleHByZXNzLnN0YXRpYyhkaXN0UGF0aCkpO1xuICAgIGFwcC5nZXQoJyonLCAocmVxLCByZXMpID0+IHtcbiAgICAgIHJlcy5zZW5kRmlsZShwYXRoLmpvaW4oZGlzdFBhdGgsICdpbmRleC5odG1sJykpO1xuICAgIH0pO1xuICB9XG5cbiAgYXBwLmxpc3RlbihQT1JULCBcIjAuMC4wLjBcIiwgKCkgPT4ge1xuICAgIGNvbnNvbGUubG9nKGBTZXJ2ZXIgcnVubmluZyBvbiBodHRwOi8vbG9jYWxob3N0OiR7UE9SVH1gKTtcbiAgfSk7XG59XG5cbnN0YXJ0U2VydmVyKCk7XG4iXSwiZmlsZSI6Ii9hcHAvYXBwbGV0L2FwaS9pbmRleC50cyJ9