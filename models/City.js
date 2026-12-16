const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Enter the name'],
    trim: true,
    maxlength: [60, 'Name must have 60 characters or fewer']
  },
  // ref says in which collection this id can be found, populate() uses it
  country: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country',
    required: [true, 'Choose a country']
  },
  description: {
    type: String,
    required: [true, 'Enter a description'],
    trim: true,
    minlength: [20, 'Description must have at least 20 characters'],
    maxlength: [500, 'Description must have 500 characters or fewer']
  },
  sights: { type: String, trim: true, required: [true, 'Enter at least one place to see'] },
  image: String // the name of the file in public/uploads
});

module.exports = mongoose.model('City', citySchema);
