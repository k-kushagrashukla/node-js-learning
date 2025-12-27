const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    original: String,
    short: String,
    clicks: { type: Number, default: 0 }
});

const URL = mongoose.model('URL', urlSchema);
module.exports = URL;
