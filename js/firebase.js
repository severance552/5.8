'use strict';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
	apiKey: 'AIzaSyCp9asnfw1Pd5CFZKKfI3RxgqEc3deg0bc',
	authDomain: 'myfarebase-adab0.firebaseapp.com',
	databaseURL: 'https://myfarebase-adab0-default-rtdb.europe-west1.firebasedatabase.app',
	projectId: 'myfarebase-adab0',
	storageBucket: 'myfarebase-adab0.firebasestorage.app',
	messagingSenderId: '881652167280',
	appId: '1:881652167280:web:012a365d05c773dc467ab5',
	measurementId: 'G-L8L4QMR898',
};

let ordersRef = null;

if (typeof firebase !== 'undefined') {
	if (!firebase.apps.length) {
		firebase.initializeApp(firebaseConfig);
	}
	ordersRef = firebase.database().ref('orders');
}

async function saveOrderToDatabase(orderData) {
	if (!ordersRef) {
		throw new Error('Firebase Realtime Database не ініціалізовано.');
	}

	const newOrderRef = await ordersRef.push(orderData);
	return { storage: 'firebase', id: newOrderRef.key };
}
