const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CarSchema = new Schema({
  model: { type: String, required: true },
  imageUrl: { type: String, required: true },
  rentedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  returnDate: { type: String, default: '' }
});

module.exports = mongoose.model('Car', CarSchema);
