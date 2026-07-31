import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// Let the browser (running on a different address) talk to this API
app.use(cors());
// Let Express understand JSON sent in request bodies (needed later for POST)
app.use(express.json());

// ---- SEED DATA ----
// This is our "pretend database" — an array living in memory.
// In a real production app this would be a proper database (Postgres, MongoDB, etc.),
// but the assessment explicitly allows in-memory data, so we keep it simple.

const users = [
    {
        id: 1,
        name: "Amina Wanjiru",
        email: "amina.wanjiru@example.com",
        company: { name: "Zawadi Tech" },
        address: { city: "Nairobi", street: "Ngong Road" },
    },
    {
        id: 2,
        name: "Brian Otieno",
        email: "brian.otieno@example.com",
        company: { name: "Kaskazi Logistics" },
        address: { city: "Kisumu", street: "Oginga Odinga Street" },
    },
    {
        id: 3,
        name: "Cynthia Mutiso",
        email: "cynthia.mutiso@example.com",
        company: { name: "Baraka Finance" },
        address: { city: "Nakuru", street: "Kenyatta Avenue" },
    },
    {
        id: 4,
        name: "Dennis Kiptoo",
        email: "dennis.kiptoo@example.com",
        company: { name: "Rafiki Retail" },
        address: { city: "Eldoret", street: "Uganda Road" },
    },
    {
        id: 5,
        name: "Esther Achieng",
        email: "esther.achieng@example.com",
        company: { name: "Pwani Media" },
        address: { city: "Mombasa", street: "Moi Avenue" },
    },
];

// Each user gets 3 posts. We generate them so we don't have to type 15 objects by hand.
let posts = [];
let nextPostId = 1;

users.forEach((user) => {
    for (let i = 1; i <= 3; i++) {
        posts.push({
            id: nextPostId++,
            userId: user.id,
            title: `${user.name.split(" ")[0]}'s update #${i}`,
            body: `This is sample post number ${i} from ${user.name}, written for the PulseBoard demo. It shows how the posts feed displays longer body text so you can test the expand/collapse interaction on the frontend.`,
        });
    }
});

// ---- ROUTES ----

// GET /api/users -> list all users
app.get("/api/users", (req, res) => {
    res.status(200).json(users);
});

// GET /api/users/:userId -> single user's full profile
app.get("/api/users/:userId", (req, res) => {
    const userId = Number(req.params.userId);
    const user = users.find((u) => u.id === userId);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);
});

// GET /api/users/:userId/posts -> all posts belonging to one user
app.get("/api/users/:userId/posts", (req, res) => {
    const userId = Number(req.params.userId);
    const user = users.find((u) => u.id === userId);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const userPosts = posts.filter((post) => post.userId === userId);
    res.status(200).json(userPosts);
});

// POST /api/users/:userId/posts -> create a new post for a user
app.post("/api/users/:userId/posts", (req, res) => {
    const userId = Number(req.params.userId);
    const user = users.find((u) => u.id === userId);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const { title, body } = req.body;

    // Validation: both fields are required and must not be just blank spaces
    if (!title || !title.trim() || !body || !body.trim()) {
        return res.status(400).json({
            error: "Both title and body are required and cannot be empty.",
        });
    }

    const newPost = {
        id: nextPostId++,
        userId,
        title: title.trim(),
        body: body.trim(),
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});

app.listen(PORT, () => {
    console.log(`PulseBoard API running on http://localhost:${PORT}`);
});