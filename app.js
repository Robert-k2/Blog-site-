const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');

// express app
const app = express();


// view engine
app.set('view engine', 'ejs');

// middleware & static files
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use((req, res, next) => {
  console.log('new request made:');
  console.log('host:', req.hostname);
  console.log('path:', req.path);
  console.log('method:', req.method);
  next();
});

app.use((req, res, next) => {
  console.log('in the next middleware');
  next();
});

app.use((req, res, next) => {
  res.locals.path = req.path;
  next();
});

//Blog routes
app.use(blogRoutes); 

// HOME
app.get('/', (req, res) => {
  const blogs = [
    {
      title: 'Black Torch Reaches the Midpoint',
      snippet: 'Black Torch continues to attract attention with its action, supernatural story, and unique characters.'
    },
    {
      title: 'The Latest Anime Everyone Is Talking About',
      snippet: '2026 has brought plenty of new anime and returning favorites, giving fans many exciting shows to follow.'
    },
    {
      title: 'FINAL SEASON - Hero Academia Takes Anime of the Year',
      snippet: 'My Hero Academia continues to make headlines after receiving Anime of the Year recognition.'
    }
  ];

  res.render('index', {
    title: 'Home',
    blogs
  });
});

// ABOUT
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About'
  });
});

// 404
app.use((req, res) => {

  res.status(404).render('404', {
    title: '404'
  });

});


// MongoDB connection
const dbURI =
  "mongodb+srv://netninja:test123@iron-heart.tirqvcv.mongodb.net/node-tuts";

mongoose.connect(dbURI)
  .then(() => {
    console.log('MongoDB connected');

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err);
  });


