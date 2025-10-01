const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Static assets
app.use(express.static(path.join(__dirname, '..', 'public')));

// Globals available in all templates
app.locals.site = {
  title: 'Your Name',
  tagline: 'Designer • Developer • Artist',
  nav: [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/donate', label: 'Donate' }
  ]
};

// Expose request to templates for active nav highlighting
app.use((req, res, next) => {
  res.locals.request = req;
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { pageTitle: 'Home' });
});

app.get('/about', (req, res) => {
  res.render('about', { pageTitle: 'About' });
});

app.get('/projects', (req, res) => {
  const projects = [
    { title: 'Project One', description: 'Short description of project one.', link: '#' },
    { title: 'Project Two', description: 'Short description of project two.', link: '#' },
    { title: 'Project Three', description: 'Short description of project three.', link: '#' }
  ];
  res.render('projects', { pageTitle: 'Projects', projects });
});

// Donation config and route
app.locals.donate = {
  message: 'If you enjoy my work and want to support me, consider a donation using one of the options below.',
  links: [
    { name: 'PayPal', href: 'https://paypal.me/sirixiris', description: 'Donate via PayPal' },
    { name: 'Ko-fi', href: '#', description: 'Buy me a coffee' },
    { name: 'Buy Me a Coffee', href: '#', description: 'Support my work' }
  ]
};

app.get('/donate', (req, res) => {
  res.render('donate', { pageTitle: 'Donate' });
});

// 404 → redirect to home template with message
app.use((req, res) => {
  res.status(404).render('index', { pageTitle: 'Not Found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


