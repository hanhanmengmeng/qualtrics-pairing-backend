const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let waiting = [];
let dyads = {};

app.post("/register", (req, res) => {
  const { participantId } = req.body;

  if (!participantId) {
    return res.status(400).json({ error: "Missing participantId" });
  }

  if (dyads[participantId]) {
    return res.json(dyads[participantId]);
  }

  if (!waiting.includes(participantId)) {
    waiting.push(participantId);
  }

  if (waiting.length >= 2) {
    const p1 = waiting.shift();
    const p2 = waiting.shift();

    const dyadId = `D_${Date.now()}`;
    dyads[p1] = { dyadId, role: "A" };
    dyads[p2] = { dyadId, role: "B" };
  }

  if (dyads[participantId]) {
    res.json(dyads[participantId]);
  } else {
    res.json({ status: "waiting" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
