import mongoose from 'mongoose';


// use of pre and post hook 

// 1. Define the Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now }
});

// --- DOCUMENT MIDDLEWARE  ---

// PRE hook: runs BEFORE saving the document
userSchema.pre('save', function () {
  console.log('[PRE save] About to save user:', this.name);

  // Example: normalize email & update timestamp
  this.email = this.email.trim().toLowerCase();
  this.updatedAt = Date.now();
});

// POST hook: runs AFTER saving the document
userSchema.post('save', function (doc) {
  console.log('[POST save] Saved successfully with ID:', doc._id);
});

// --- QUERY MIDDLEWARE (runs on .find(), .findOne(), .findOneAndUpdate()) ---

// PRE hook: runs BEFORE findOneAndUpdate
userSchema.pre('findOneAndUpdate', function () {
  console.log('[PRE findOneAndUpdate] Filter used:', this.getFilter());

  // Automatically bump updatedAt on updates
  this.set({ updatedAt: Date.now() });
});

// POST hook: runs AFTER findOneAndUpdate
userSchema.post('findOneAndUpdate', function (doc) {
  console.log('[POST findOneAndUpdate] Updated document:', doc?.name);
});

const User = mongoose.model('User', userSchema);

// --- TEST IT ---
async function run() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/mydb');

    // Triggers pre('save') and post('save')
    const user = new User({
      name: 'Rishabh',
      email: '  RISHABH@Example.com ',
      password: 'secret'
    });
    await user.save();

    // Triggers pre('findOneAndUpdate') and post('findOneAndUpdate')
    await User.findOneAndUpdate(
      { email: 'rishabh@example.com' },
      { name: 'Rishabh Agarwal' },
      { new: true }
    );
  } finally {
    await mongoose.disconnect();
  }
}

run().catch(console.error);
