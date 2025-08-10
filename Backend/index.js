const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();

app.get('/', (req, res) => {
    console.log(req);
    res.status(200).json({ message: 'Successful' });
});

app.listen(3000, () => {
    console.log('Server Started on port 3000!');
});
