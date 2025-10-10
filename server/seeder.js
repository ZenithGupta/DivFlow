const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

// Load env vars
dotenv.config();

// Load models
const User = require('./models/user.model');
const Gig = require('./models/gig.model');
const Review = require('./models/review.model');

// Connect to DB
mongoose.connect(process.env.DB_URI, {});

// --- DUMMY DATA ---

const seedData = async () => {
    // Hash a common password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const users = [
        // --- Clients (Buyers) ---
        {
            _id: new mongoose.Types.ObjectId(),
            username: 'client_anna',
            email: 'anna@client.com',
            password: hashedPassword,
            country: 'USA',
            isSeller: false,
        },
        {
            _id: new mongoose.Types.ObjectId(),
            username: 'client_bob',
            email: 'bob@client.com',
            password: hashedPassword,
            country: 'UK',
            isSeller: false,
        },
        // --- Freelancers (Sellers) ---
        {
            _id: new mongoose.Types.ObjectId(),
            username: 'john_developer',
            email: 'john@dev.com',
            password: hashedPassword,
            country: 'Canada',
            isSeller: true,
            desc: 'Full-stack MERN developer with over 5 years of experience building scalable web applications. I specialize in React, Node.js, and MongoDB.',
            img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1600'
        },
        {
            _id: new mongoose.Types.ObjectId(),
            username: 'jane_designer',
            email: 'jane@design.com',
            password: hashedPassword,
            country: 'Australia',
            isSeller: true,
            desc: 'Creative graphic designer passionate about branding and UI/UX. I create modern, clean, and impactful designs that tell a story.',
            img: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1600'
        },
    ];

    const gigs = [
        // Gigs by John Developer
        {
            _id: new mongoose.Types.ObjectId(),
            userId: users[2]._id,
            title: 'I will build a full MERN stack web application for you',
            description: 'From front-end to back-end, I will create a complete web application using MongoDB, Express, React, and Node.js. This includes API development, database integration, and a responsive user interface.',
            cat: 'web',
            price: 850,
            cover: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1600',
            shortTitle: 'Full MERN Stack App',
            shortDesc: 'Complete web app development.',
            deliveryTime: 14,
            revisionNumber: 3,
            features: ['Full Authentication', 'API Endpoints', 'Database Schema', 'React Frontend'],
        },
        {
            _id: new mongoose.Types.ObjectId(),
            userId: users[2]._id,
            title: 'I will create a custom REST API with Node.js and Express',
            description: 'Need a powerful backend for your mobile or web app? I will design and build a secure, efficient, and well-documented RESTful API using Node.js, Express, and MongoDB.',
            cat: 'web',
            price: 300,
            cover: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1600',
            shortTitle: 'Custom REST API',
            shortDesc: 'Backend API development.',
            deliveryTime: 7,
            revisionNumber: 5,
            features: ['Endpoint Design', 'JWT Authentication', 'Postman Documentation'],
        },
        // Gigs by Jane Designer
        {
            _id: new mongoose.Types.ObjectId(),
            userId: users[3]._id,
            title: 'I will design a modern and minimalist logo for your brand',
            description: 'Your logo is the face of your brand. I will create a unique, memorable, and professional logo that reflects your business values and appeals to your target audience.',
            cat: 'design',
            price: 150,
            cover: 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=1600',
            shortTitle: 'Minimalist Logo Design',
            shortDesc: 'Unique and professional logo.',
            deliveryTime: 3,
            revisionNumber: 5,
            features: ['3 Concepts Included', 'Vector File', 'High Resolution', '3D Mockup'],
        },
        {
            _id: new mongoose.Types.ObjectId(),
            userId: users[3]._id,
            title: 'I will create a stunning UI/UX design for your mobile app',
            description: 'I will design a user-friendly and visually appealing interface for your mobile application. My process is user-centric, focusing on creating an intuitive experience that keeps users engaged.',
            cat: 'design',
            price: 600,
            cover: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1600',
            shortTitle: 'Mobile App UI/UX Design',
            shortDesc: 'User-centric app design.',
            deliveryTime: 10,
            revisionNumber: 2,
            features: ['Wireframing', 'Prototyping', 'User Flow Diagrams', 'Source File'],
        },
    ];

    const reviews = [
        // Reviews for John's MERN gig
        {
            gig: gigs[0]._id,
            user: users[0]._id, // client_anna
            star: 5,
            desc: 'John is an incredible developer! He delivered the project ahead of schedule and the code quality is top-notch. Highly recommended.'
        },
        // Reviews for Jane's Logo gig
        {
            gig: gigs[2]._id,
            user: users[1]._id, // client_bob
            star: 5,
            desc: 'Jane is a true artist. She understood my vision perfectly and created a logo that I absolutely love. The process was smooth and professional.'
        },
        {
            gig: gigs[2]._id,
            user: users[0]._id, // client_anna
            star: 4,
            desc: 'Great design work and very responsive to feedback. I would work with Jane again.'
        },
    ];
    
    return { users, gigs, reviews };
};


// Import into DB
const importData = async () => {
  try {
    const { users, gigs, reviews } = await seedData();
    
    // Clear existing data
    await User.deleteMany();
    await Gig.deleteMany();
    await Review.deleteMany();

    // Insert new data
    await User.insertMany(users);
    await Gig.insertMany(gigs);
    await Review.insertMany(reviews);

    console.log('Data Imported...'.green.inverse);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await User.deleteMany();
    await Gig.deleteMany();
    await Review.deleteMany();
    
    console.log('Data Destroyed...'.red.inverse);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

// Add color to console logs for better readability
require('colors');

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
    console.log("Please use the '-i' flag to import data or '-d' to delete data.".yellow);
    process.exit();
}