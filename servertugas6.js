const express = require('express');
const app = express();
const PORT = 8000;

const data = [
  { name: "Sahrul khan", country: "India" },
  { name: "Taylor Swift", country: "Amerika" },
  { name: "Justin Bleber", country: "Kanada" },
  { name: "Ed Sheeran", country: "Inggris" },
  { name: "Chris.", country: "Australia" },
  { name: "Malala Yousafzai", country: "Pakistan" }
];

app.get('/', (req, res) => {
  res.json(data);
});

app.get('/country', (req, res) => {
  const groupedByCountry = data.reduce((acc, item) => {
    if (!acc[item.country]) {
      acc[item.country] = [];
    }
    acc[item.country].push(item);
    return acc;
  }, {});
  res.json(groupedByCountry);
});

app.get('/name', (req, res) => {
  const sortedByName = [...data].sort((a, b) => a.name.localeCompare(b.name));
  const groupedByName = sortedByName.reduce((acc, item) => {
    if (!acc[item.name]) {
      acc[item.name] = [];
    }
    acc[item.name].push(item);
    return acc;
  }, {});
  res.json(groupedByName);
});

app.use((req, res) => {
  res.status(400).send("Bad Request");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});