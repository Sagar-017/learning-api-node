const express = require('express');
const app = express(); // Declare app once
const PORT = 3000;

app.use(express.json()); // Middleware to read JSON

// DATA
let team = [ // Changed 'const' to 'let' so we can modify it
    {id: 1, name: "Bruno Fernandes", position: "Midfielder"},
    {id: 2, name: "Harry Maguire", position: "Defender"},
    {id: 3, name: "Cristiano Ronaldo", position: "Forward"},
    {id: 4, name: "Fred", position: "Midfielder"},
    {id: 5, name: "Anthony Martial", position: "Forward"},
    {id: 6, name: "Luke Shaw", position: "Defender"},
    {id: 7, name: "Jadon Sancho", position: "Forward"},
    {id: 8, name: "Marcus Rashford", position: "Forward"},
];

// 1. GET (Read All)
app.get('/players', (req, res) => {
    res.json(team);
});

// 2. GET (Read One)
app.get('/players/:id', (req, res) => {
    const requestedId = parseInt(req.params.id);
    const player = team.find(p => p.id === requestedId);
    if (player) res.json(player);
    else res.status(404).send("Player not found!");
});

// 3. POST (Create)
app.post('/players', (req, res) => {
    if (!req.body.name || !req.body.position) {
        return res.status(400).send("Name and Position are required");// Return error here...
    }
    const newPlayer = req.body;
    newPlayer.id = team.length + 1;
    team.push(newPlayer);
    res.status(201).json(newPlayer);
});

// 4. PUT (Update)
app.put('/players/:id', (req, res) => {
    const requestedId = parseInt(req.params.id);
    const player = team.find(p => p.id === requestedId);

    if (player) {
        player.name = req.body.name; // Update name
        player.position = req.body.position; // Update position
        res.json(player); // Send back updated player
    } else {
        res.status(404).send("Player not found!");
    }
});

// 5. DELETE (Remove)
app.delete('/players/:id', (req, res) => {
    const requestedId = parseInt(req.params.id);
    const index = team.findIndex(p => p.id === requestedId);

    if (index !== -1) {
        team.splice(index, 1); // Remove 1 item at that index
        res.send("Player deleted successfully!");
    } else {
        res.status(404).send("Player not found!");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
