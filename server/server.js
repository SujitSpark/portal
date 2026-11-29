const express = require("express");
const app = express();
const initDB = require("./config/initDb");
const initMiddlewares = require("./middlewares/index");
const initRoutes = require("./routes/index");
const path = require("path");
// const webPush = require('web-push');
const bodyParser = require('body-parser');
let PORT = process.env.NODE_ENV === "prod" ? 5001 : 5000;

// Initializing DB
initDB();

// Initializing Middlewares
initMiddlewares(app);

// Initializing Routes
initRoutes(app);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'static/index.html'))
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

//notification



// // Replace 'your_private_key' with your VAPID private key
// const vapidKeys = {
//   publicKey: 'BPrO-2exWfH-f7gfDrwsrvvEYmymPXY5jcSEisxMRrgUwdp0ebvH3Dg8lwPj1yqtkZlFkQJ-ISj_gHlCJVBGeUw',
//   privateKey: 'LcDWSgPHxlNyDQeMMH1u6Bfs5q_6wNZz04DWCaZ5sqM',
// };

// // Configure web-push with your VAPID keys
// webPush.setVapidDetails('mailto:nimishajce121@siesgst.ac.in', vapidKeys.publicKey, vapidKeys.privateKey);

// // Middleware to parse JSON
// app.use(bodyParser.json());

// // Array to store push subscriptions (in a real application, use a database)
// const pushSubscriptions = [];

// // Endpoint to receive and store push subscriptions
// app.post('/subscribe', (req, res) => {
//   const subscription = req.body;
//   pushSubscriptions.push(subscription);
//   res.status(201).json({ message: 'Push subscription added successfully' });
// });

// // Endpoint to send push notifications to all subscribers
// app.post('/send-push-notification', (req, res) => {
//   const notificationPayload = JSON.stringify({
//     title: 'Push Notification',
//     body: req.body.message,
//   });

//   pushSubscriptions.forEach((subscription) => {
//     sendPushNotification(subscription, notificationPayload);
//   });

//   res.status(200).json({ message: 'Push notifications sent successfully' });
// });

// // Function to send push notifications
// function sendPushNotification(subscription, payload) {
//   webPush
//     .sendNotification(subscription, payload)
//     .catch((error) => {
//       console.error('Error sending push notification:', error);
//     });
// }

// const port = process.env.PORT || 5001;

// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });
