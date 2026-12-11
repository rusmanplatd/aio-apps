importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

// Config is passed via query string by app/lib/firebase-messaging.ts
const p = new URL(self.location).searchParams;
firebase.initializeApp({
  apiKey: p.get("apiKey"),
  authDomain: p.get("authDomain"),
  projectId: p.get("projectId"),
  storageBucket: p.get("storageBucket"),
  messagingSenderId: p.get("messagingSenderId"),
  appId: p.get("appId"),
});

// Handles background push; FCM displays "notification" payloads automatically.
firebase.messaging();
