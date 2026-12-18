'use strict';

const RED_COLOR = '#ff0000';

const cartButton = document.querySelector('#cart-button');
const modal = document.querySelector('.modal-cart');
const close = document.querySelector('.close');
const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = document.querySelector('.restaurant-title');
const restaurantRating = document.querySelector('.menu .rating');
const restaurantPrice = document.querySelector('.menu .price');
const restaurantCategory = document.querySelector('.menu .category');
const inputSearch = document.querySelector('.input-search');
const inputAddress = document.querySelector('.input-address');
const modalBody = document.querySelector('.modal-cart .modal-body');
const modalPrice = document.querySelector('.modal-pricetag');
const buttonClearCart = document.querySelector('.clear-cart');
const buttonOrder = document.querySelector('.button-order');
const orderPhoneInput = document.querySelector('#order-phone');
const orderStatus = document.querySelector('#order-status');

const STORAGE_KEY = 'gloDelivery';
const CART_STORAGE_KEY = 'gloDeliveryCart';

let login = localStorage.getItem(STORAGE_KEY);
const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];

function saveCart() {
	localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

const getData = async function (url) {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`Помилка за адресою ${url}, статус помилки ${response.status}`);
	}

	return await response.json();
};

function clearOrderFeedback() {
	if (orderPhoneInput) {
		orderPhoneInput.style.borderColor = '';
		orderPhoneInput.classList.remove('input-error');
	}
	if (orderStatus) {
		orderStatus.textContent = '';
		orderStatus.className = 'order-status';
	}
}

function showOrderFeedback(message, type) {
	if (!orderStatus) return;
	orderStatus.textContent = message;
	orderStatus.className = `order-status order-status--${type}`;
}

function toggleModal() {
	clearOrderFeedback();
	modal.classList.toggle('is-open');

	if (modal.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
	}
}

function resetFieldError(input) {
	input.style.borderColor = '';
	input.classList.remove('input-error');
}

function resetAuthErrors() {
	resetFieldError(loginInput);
	resetFieldError(passwordInput);
}

function toggleModalAuth() {
	resetAuthErrors();
	modalAuth.classList.toggle('is-open');

	if (modalAuth.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
	}
}

function closeAuthOnBackdrop(event) {
	if (event.target.classList.contains('is-open')) {
		toggleModalAuth();
	}
}

function closeCartOnBackdrop(event) {
	if (event.target.classList.contains('is-open')) {
		toggleModal();
	}
}

function onLoginInput() {
	resetFieldError(loginInput);
}

function onPasswordInput() {
	resetFieldError(passwordInput);
}

function returnMain() {
	if (containerPromo && restaurants && menu) {
		containerPromo.classList.remove('hide');
		restaurants.classList.remove('hide');
		menu.classList.add('hide');
	}
}

function authorized() {
	function logOut() {
		login = null;
		localStorage.removeItem(STORAGE_KEY);

		buttonAuth.style.display = '';
		userName.style.display = '';
		userName.textContent = '';
		buttonOut.style.display = '';
		cartButton.style.display = '';

		buttonOut.removeEventListener('click', logOut);
		logInForm.reset();
		returnMain();
		checkAuth();
	}

	userName.textContent = login;
	buttonAuth.style.display = 'none';
	userName.style.display = 'inline';
	buttonOut.style.display = 'flex';
	cartButton.style.display = 'flex';

	buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
	function logIn(event) {
		event.preventDefault();

		const loginValue = loginInput.value.trim();
		const passwordValue = passwordInput.value.trim();

		if (!loginValue) {
			loginInput.style.borderColor = RED_COLOR;
			loginInput.classList.add('input-error');
		}

		if (!passwordValue) {
			passwordInput.style.borderColor = RED_COLOR;
			passwordInput.classList.add('input-error');
		}

		if (loginValue && passwordValue) {
			login = loginValue;
			localStorage.setItem(STORAGE_KEY, login);

			toggleModalAuth();

			buttonAuth.removeEventListener('click', toggleModalAuth);
			closeAuth.removeEventListener('click', toggleModalAuth);
			modalAuth.removeEventListener('click', closeAuthOnBackdrop);
			logInForm.removeEventListener('submit', logIn);
			loginInput.removeEventListener('input', onLoginInput);
			passwordInput.removeEventListener('input', onPasswordInput);

			logInForm.reset();
			checkAuth();
		} else {
			if (!loginValue) {
				loginInput.focus();
			} else {
				passwordInput.focus();
			}
		}
	}

	buttonAuth.addEventListener('click', toggleModalAuth);
	closeAuth.addEventListener('click', toggleModalAuth);
	modalAuth.addEventListener('click', closeAuthOnBackdrop);
	logInForm.addEventListener('submit', logIn);
	loginInput.addEventListener('input', onLoginInput);
	passwordInput.addEventListener('input', onPasswordInput);
}

function checkAuth() {
	if (login) {
		authorized();
	} else {
		notAuthorized();
	}
}

function createCardRestaurant({
	image,
	kitchen,
	name,
	price,
	products,
	stars,
	time_of_delivery: timeOfDelivery,
}) {
	const card = document.createElement('a');
	card.className = 'card card-restaurant';
	card.dataset.products = products;
	card.info = [name, price, stars, kitchen];

	card.insertAdjacentHTML(
		'beforeend',
		`
		<img src="${image}" alt="${name}" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title">${name}</h3>
				<span class="card-tag tag">${timeOfDelivery} хв</span>
			</div>
			<div class="card-info">
				<div class="rating">${stars}</div>
				<div class="price">від ${price} ₴</div>
				<div class="category">${kitchen}</div>
			</div>
		</div>
	`
	);

	cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood({ description, id, image, name, price }) {
	const card = document.createElement('div');
	card.className = 'card';

	card.insertAdjacentHTML(
		'beforeend',
		`
		<img src="${image}" alt="${name}" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title card-title-reg">${name}</h3>
			</div>
			<div class="card-info">
				<div class="ingredients">${description}</div>
			</div>
			<div class="card-buttons">
				<button class="button button-primary button-add-cart" id="${id}">
					<span class="button-card-text">У кошик</span>
					<span class="button-cart-svg"></span>
				</button>
				<strong class="card-price card-price-bold">${price} ₴</strong>
			</div>
		</div>
	`
	);

	cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
	const target = event.target;
	const restaurant = target.closest('.card-restaurant');

	if (restaurant) {
		if (login) {
			const [name, price, stars, kitchen] = restaurant.info;

			cardsMenu.textContent = '';
			containerPromo.classList.add('hide');
			restaurants.classList.add('hide');
			menu.classList.remove('hide');

			restaurantTitle.textContent = name;
			restaurantRating.textContent = stars;
			restaurantPrice.textContent = `від ${price} ₴`;
			restaurantCategory.textContent = kitchen;

			getData(`./db/${restaurant.dataset.products}`)
				.then((data) => {
					data.forEach(createCardGood);
				})
				.catch((error) => {
					console.error(error);
				});
		} else {
			toggleModalAuth();
		}
	}
}

function searchGoods(event) {
	if (event.key === 'Enter') {
		const value = event.target.value.trim();

		if (!value) {
			event.target.style.backgroundColor = RED_COLOR;
			event.target.value = '';
			setTimeout(function () {
				event.target.style.backgroundColor = '';
			}, 1500);
			return;
		}

		const query = value.toLowerCase();

		getData('./db/partners.json')
			.then(function (data) {
				return data.map(function (partner) {
					return partner.products;
				});
			})
			.then(function (linksProduct) {
				cardsMenu.textContent = '';
				containerPromo.classList.add('hide');
				restaurants.classList.add('hide');
				menu.classList.remove('hide');

				restaurantTitle.textContent = 'Результат пошуку';
				restaurantRating.textContent = '';
				restaurantPrice.textContent = '';
				restaurantCategory.textContent = 'різна кухня';

				return Promise.all(
					linksProduct.map(function (link) {
						return getData(`./db/${link}`);
					})
				);
			})
			.then(function (allProducts) {
				const goods = allProducts.flat();
				const resultSearch = goods.filter(function (item) {
					const name = item.name.toLowerCase();
					return name.includes(query);
				});

				if (resultSearch.length === 0) {
					const emptyMessage = document.createElement('p');
					emptyMessage.textContent = `За запитом «${value}» нічого не знайдено.`;
					cardsMenu.appendChild(emptyMessage);
				} else {
					resultSearch.forEach(createCardGood);
				}
			})
			.catch(function (error) {
				console.error(error);
				cardsMenu.textContent = 'Сталася помилка під час завантаження даних.';
			});
	}
}

function addToCart(event) {
	const target = event.target;
	const buttonAddToCart = target.closest('.button-add-cart');

	if (buttonAddToCart) {
		const card = target.closest('.card');
		const title = card.querySelector('.card-title-reg').textContent;
		const cost = card.querySelector('.card-price').textContent;
		const id = buttonAddToCart.id;

		const food = cart.find(function (item) {
			return item.id === id;
		});

		if (food) {
			food.count += 1;
		} else {
			cart.push({
				id,
				title,
				cost,
				count: 1,
			});
		}

		saveCart();
	}
}

function getCartTotalPrice() {
	return cart.reduce(function (result, item) {
		return result + parseFloat(item.cost) * item.count;
	}, 0);
}

function renderCart() {
	modalBody.textContent = '';

	cart.forEach(function ({ id, title, cost, count }) {
		const itemCart = `
			<div class="food-row">
				<span class="food-name">${title}</span>
				<strong class="food-price">${cost}</strong>
				<div class="food-counter">
					<button class="counter-button counter-minus" data-id="${id}">-</button>
					<span class="counter">${count}</span>
					<button class="counter-button counter-plus" data-id="${id}">+</button>
				</div>
			</div>
		`;

		modalBody.insertAdjacentHTML('beforeend', itemCart);
	});

	modalPrice.textContent = `${getCartTotalPrice()} ₴`;
}

function changeCount(event) {
	const target = event.target;

	if (target.classList.contains('counter-button')) {
		const food = cart.find(function (item) {
			return item.id === target.dataset.id;
		});

		if (!food) return;

		if (target.classList.contains('counter-minus')) {
			food.count--;
			if (food.count === 0) {
				cart.splice(cart.indexOf(food), 1);
			}
		}

		if (target.classList.contains('counter-plus')) {
			food.count++;
		}

		saveCart();
		renderCart();
	}
}

async function submitOrder() {
	clearOrderFeedback();

	if (cart.length === 0) {
		showOrderFeedback('Кошик порожній. Додайте страви перед оформленням замовлення.', 'error');
		return;
	}

	const phoneRaw = orderPhoneInput ? orderPhoneInput.value.trim() : '';
	const digitsOnly = phoneRaw.replace(/\D/g, '');

	if (digitsOnly.length < 10 || digitsOnly.length > 13) {
		if (orderPhoneInput) {
			orderPhoneInput.style.borderColor = RED_COLOR;
			orderPhoneInput.classList.add('input-error');
			orderPhoneInput.focus();
		}
		showOrderFeedback('Введіть коректний номер телефону (наприклад, +380XXXXXXXXX).', 'error');
		return;
	}

	const orderData = {
		user: login || 'Гість',
		phone: phoneRaw,
		address: inputAddress ? inputAddress.value.trim() : '',
		items: cart.map(function ({ id, title, cost, count }) {
			return { id, title, cost, count };
		}),
		totalPrice: getCartTotalPrice(),
		createdAt: new Date().toISOString(),
	};

	if (buttonOrder) {
		buttonOrder.disabled = true;
	}

	try {
		const result = await saveOrderToDatabase(orderData);
		cart.length = 0;
		saveCart();
		renderCart();

		if (orderPhoneInput) {
			orderPhoneInput.value = '';
		}

		if (result.storage === 'firebase') {
			showOrderFeedback(
				`Замовлення успішно збережено в Firebase! Ми зателефонуємо на ${phoneRaw}.`,
				'success'
			);
		} else {
			showOrderFeedback(
				`Замовлення оформлено (локально, поки не підключено firebaseConfig). Телефон: ${phoneRaw}.`,
				'success'
			);
		}
	} catch (error) {
		console.error('Помилка збереження замовлення:', error);
		showOrderFeedback('Не вдалося зберегти замовлення. Перевірте налаштування Firebase.', 'error');
	} finally {
		if (buttonOrder) {
			buttonOrder.disabled = false;
		}
	}
}

function init() {
	if (cardsRestaurants && cardsMenu) {
		getData('./db/partners.json')
			.then((data) => {
				data.forEach(createCardRestaurant);
			})
			.catch((error) => {
				console.error(error);
			});

		cardsRestaurants.addEventListener('click', openGoods);
		cardsMenu.addEventListener('click', addToCart);
		logo.addEventListener('click', returnMain);

		if (inputSearch) {
			inputSearch.addEventListener('keydown', searchGoods);
		}
	}

	cartButton.addEventListener('click', function () {
		renderCart();
		toggleModal();
	});

	buttonClearCart.addEventListener('click', function () {
		cart.length = 0;
		saveCart();
		renderCart();
		clearOrderFeedback();
	});

	if (buttonOrder) {
		buttonOrder.addEventListener('click', submitOrder);
	}

	if (orderPhoneInput) {
		orderPhoneInput.addEventListener('input', function () {
			resetFieldError(orderPhoneInput);
		});
	}

	modalBody.addEventListener('click', changeCount);
	close.addEventListener('click', toggleModal);
	modal.addEventListener('click', closeCartOnBackdrop);

	checkAuth();
}

init();
