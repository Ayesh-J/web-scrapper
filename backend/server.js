const express = require("express");
const cors = require("cors");

const leadRoutes = require("./routes/leads");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Goa Lead Engine API Running",
    status: "success",
  });
});

app.get("/api/test", (req, res) => {
  res.json([
    {
      name: "Restaurant A",
      rating: 4.5,
      location: "Mapusa",
    },
    {
      name: "Restaurant B",
      rating: 4.2,
      location: "Panjim",
    },
  ]);
});

// Lead Routes
app.use("/api/leads", leadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});