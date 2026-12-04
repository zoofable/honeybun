
document.addEventListener("DOMContentLoaded", function () {
    // Desktop: clicking the music icon opens Spotify; hovering reveals the card.
    // Mobile: tapping the icon toggles the card; tapping the card opens Spotify.
    var musicWrap = document.querySelector(".music-action-wrap");
    var musicButton = document.querySelector(".music-action");
    var playlistUrl = "https://open.spotify.com/playlist/0jlI3gEYWQ5N07FkfqUQYR?si=41149162197842a2";
    if (musicWrap && musicButton) {
        musicButton.addEventListener("click", function (event) {
            event.preventDefault();
            if (window.matchMedia("(max-width: 650px)").matches) {
                var isOpen = musicWrap.classList.toggle("is-open");
                musicButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
            } else {
                window.open(playlistUrl, "_blank", "noopener");
            }
        });
        document.addEventListener("click", function (event) {
            if (!musicWrap.contains(event.target)) {
                musicWrap.classList.remove("is-open");
                musicButton.setAttribute("aria-expanded", "false");
            }
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                musicWrap.classList.remove("is-open");
                musicButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    var menuButton = document.querySelector(".menu-toggle");
    var navigation = document.querySelector(".main-nav");
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("open");
            if (navigation.classList.contains("open")) {
                menuButton.setAttribute("aria-expanded", "true");
            } else {
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    var currentPage = window.location.pathname.split("/").pop();
    var navLinks = document.querySelectorAll(".main-nav a");
    for (var n = 0; n < navLinks.length; n++) {
        if (navLinks[n].getAttribute("href") === currentPage) {
            navLinks[n].classList.add("active");
        }
    }

    var bestSellerCards = document.querySelectorAll(".feature-card-interactive[data-best-seller]");
    var isMobileBestSellerView = window.matchMedia("(max-width: 650px)");
    for (var bestCardIndex = 0; bestCardIndex < bestSellerCards.length; bestCardIndex++) {
        (function(card) {
            function openBestSeller() {
                var productName = card.getAttribute("data-best-seller");
                window.location.href = "shop.html?add=" + encodeURIComponent(productName);
            }

            card.addEventListener("click", function(event) {
                var clickedLink = event.target.closest("a");
                if (isMobileBestSellerView.matches) {
                    // On mobile, the entire card (including its link) adds one item.
                    event.preventDefault();
                    openBestSeller();
                    return;
                }

                // On desktop, "Find your treat" remains a simple link to the Shop.
                if (clickedLink) { return; }
                openBestSeller();
            });

            card.addEventListener("keydown", function(event) {
                if ((event.key === "Enter" || event.key === " ") && event.target === card) {
                    event.preventDefault();
                    openBestSeller();
                }
            });
        })(bestSellerCards[bestCardIndex]);
    }

    var products = [
        {name:"Strawberry Cloud Cake", category:"Cakes", price:850, desc:"Light cake layers with a sweet strawberry finish.", image:"strawberry-cloud-cake.webp", best:false},
        {name:"Vanilla Bean Dream", category:"Cakes", price:780, desc:"Soft vanilla cake with a smooth, creamy vanilla frosting.", image:"vanilla-bean-dream.webp"},
        {name:"Peachy Melba Cake", category:"Cakes", price:900, desc:"A fruity cake inspired by the lovely pairing of peach and berries.", image:"peachy-melba-cake.webp"},
        {name:"Choco Blush Cake", category:"Cakes", price:820, desc:"Soft chocolate cake with a smooth, indulgent finish.", image:"choco-blush-cake.webp"},
        {name:"Chocolate Truffle Cake", category:"Cakes", price:950, desc:"Rich chocolate layers with silky truffle frosting.", image:"chocolate-truffle-cake.webp", best:true},
        {name:"Christmas Classic Plum Cake", category:"Cakes", price:850, desc:"A festive fruit cake filled with dried fruits and warming spices.", image:"christmas-plum-cake.webp", holiday:true},
        {name:"Vanilla Swirl Cupcake", category:"Cupcakes", price:120, desc:"A soft vanilla cupcake with a generous frosting swirl.", image:"vanilla-swirl-cupcake.webp", best:true},
        {name:"Strawberry Kiss Cupcake", category:"Cupcakes", price:130, desc:"A sweet strawberry cupcake with a fruity finish.", image:"strawberry-kiss-cupcake.webp"},
        {name:"Peach Fizz Cupcake", category:"Cupcakes", price:135, desc:"A light cupcake with a lovely peach flavour.", image:"peach-fizz-cupcake.webp"},
        {name:"Lil' Red Velvet", category:"Cupcakes", price:140, desc:"A soft red velvet cupcake with creamy frosting.", image:"lil-red-velvet.webp"},
        {name:"Triple Chocolate Cupcake", category:"Cupcakes", price:160, desc:"Chocolate cake, chocolate frosting and an extra chocolatey finish.", image:"triple-chocolate-cupcake.webp"},
        {name:"Vanilla Heart Cookies", category:"Cookies", price:90, desc:"Delicate, buttery cookies shaped like little hearts.", image:"vanilla-heart-cookies.webp"},
        {name:"Pink Macaron Box", category:"Cookies", price:320, desc:"A box of delicate macarons with crisp shells and soft centres.", image:"pink-macaron-box.webp"},
        {name:"Classic Choco Chip", category:"Cookies", price:100, desc:"Golden cookies packed with chocolate chips.", image:"classic-choco-chip.webp", best:true},
        {name:"Honeybun Shortbread Bites", category:"Cookies", price:110, desc:"Buttery shortbread bites made for a little afternoon treat.", image:"honeybun-shortbread-bites.webp"},
        {name:"Strawberry Jam-Filled Cookies", category:"Cookies", price:150, desc:"Buttery cookies with a sweet strawberry jam centre.", image:"strawberry-jam-filled-cookies.webp"},
        {name:"The Gooey Cookie Tin (150g)", category:"Cookies", price:350, desc:"A thick, warm chocolate chunk cookie with a soft centre, baked in a tin.", image:"gooey-cookie-tin.webp", best:true},
        {name:"The Gooey Cookie Tin (450g)", category:"Cookies", price:1050, desc:"A generous sharing-size tin of our thick, gooey chocolate chunk cookie.", image:"gooey-cookie-tin.webp"},
        {name:"Gingerbread Friends", category:"Cookies", price:180, desc:"Little gingerbread cookies with a cosy spiced flavour.", image:"gingerbread-friends.webp", holiday:true},
        {name:"Strawberry Swirl Tub", category:"Ice Cream", price:260, desc:"Creamy ice cream with sweet strawberry swirls.", image:"strawberry-swirl-tub.webp"},
        {name:"Vanilla Bean Tub", category:"Ice Cream", price:240, desc:"Smooth vanilla ice cream with a classic flavour.", image:"vanilla-bean-tub.webp"},
        {name:"Peach Sorbet Tub", category:"Ice Cream", price:250, desc:"A fruity, refreshing peach sorbet.", image:"peach-sorbet-tub.webp"},
        {name:"Chocolate Fudge Tub", category:"Ice Cream", price:280, desc:"Rich chocolate ice cream with a fudgy finish.", image:"chocolate-fudge-tub.webp"},
        {name:"Blueberry Bliss Tub", category:"Ice Cream", price:290, desc:"Creamy ice cream with a sweet blueberry flavour.", image:"blueberry-bliss-tub.webp"},
        {name:"Coconut Cream Tub", category:"Ice Cream", price:280, desc:"Smooth coconut ice cream with a gentle tropical flavour.", image:"coconut-cream-tub.webp"},
        {name:"Vanilla Cream Puffs", category:"Pastries", price:160, desc:"Light pastry shells filled with smooth vanilla cream.", image:"vanilla-cream-puffs.webp"},
        {name:"Strawberry Tart", category:"Pastries", price:180, desc:"A crisp tart base with a sweet strawberry topping.", image:"strawberry-tart.webp", best:true},
        {name:"Peach Danish", category:"Pastries", price:150, desc:"Flaky pastry with a lovely peach filling.", image:"peach-danish.webp"},
        {name:"Apple Crumble", category:"Pastries", price:220, desc:"Soft, spiced apples topped with a buttery crumble.", image:"apple-crumble.webp"},
        {name:"Honeybuns (single)", category:"Breads & Bakes", price:120, desc:"Soft, golden honey-glazed buns with a delicate sweetness.", image:"honeybuns.webp", best:true},
        {name:"Honeybuns Box of 4", category:"Breads & Bakes", price:420, desc:"Four soft, golden honey-glazed buns.", image:"honeybuns-box-4.webp"},
        {name:"Honeybuns Box of 6", category:"Breads & Bakes", price:600, desc:"Six soft, golden honey-glazed buns.", image:"honeybuns-box-6.webp"},
        {name:"Cinnamon Swirls", category:"Breads & Bakes", price:250, desc:"Soft, buttery rolls filled with cinnamon sugar.", image:"cinnamon-swirls.webp"},
        {name:"Cloud Bread", category:"Breads & Bakes", price:180, desc:"Light, airy bread with a soft texture.", image:"cloud-bread.webp"},
        {name:"Golden Brioche", category:"Breads & Bakes", price:280, desc:"A rich, buttery bread with a soft, fluffy crumb.", image:"golden-brioche.webp"},
        {name:"Soft Pretzels", category:"Breads & Bakes", price:160, desc:"Golden, chewy pretzels with a lightly salted finish.", image:"soft-pretzels.webp"},
        {name:"Classic Banana Bread", category:"Breads & Bakes", price:400, desc:"A soft, comforting loaf made with ripe bananas.", image:"banana-bread.webp", best:true},
        {name:"Classic Brownies", category:"Breads & Bakes", price:150, desc:"Rich chocolate squares with a fudgy centre.", image:"classic-brownies.webp", best:true},
        {name:"The Classic Glaze — Box of 4", category:"Donuts", price:249, desc:"Four soft donuts finished with a smooth sugar glaze.", image:"donut-box.webp", best:true},
        {name:"Assorted Donut Box of 6", category:"Donuts", price:399, desc:"Six assorted donuts. Choose from our menu of flavours.", image:"assorted-donut-box-6.webp"},
        {name:"Assorted Donut Box of 9", category:"Donuts", price:549, desc:"Nine assorted donuts for sharing.", image:"assorted-donut-box-9.webp"},
        {name:"The Classic Glaze", category:"Donuts", price:0, desc:"Soft donuts finished with a smooth sugar glaze.", image:"classic-glaze.webp"},
        {name:"Midnight Chocolate", category:"Donuts", price:0, desc:"Chocolate-glazed donuts for the chocolate lovers.", image:"midnight-chocolate.webp"},
        {name:"Strawberry Blush", category:"Donuts", price:0, desc:"Sweet strawberry-glazed donuts.", image:"strawberry-blush.webp"},
        {name:"Cinnamon Sugar", category:"Donuts", price:0, desc:"Soft donuts coated in cinnamon and sugar.", image:"cinnamon-sugar.webp"},
        {name:"Salted Caramel", category:"Donuts", price:0, desc:"Donuts finished with sweet and salty caramel.", image:"salted-caramel.webp"},
        {name:"Cookies & Cream", category:"Donuts", price:0, desc:"Chocolate cookie crumbs meet a creamy topping.", image:"cookies-and-cream.webp"},
        {name:"Pistachio Cloud", category:"Donuts", price:0, desc:"Donuts topped with a smooth pistachio finish.", image:"pistachio-cloud.webp"},
        {name:"Double Chocolate", category:"Donuts", price:0, desc:"Chocolate-glazed donuts with an extra chocolate drizzle.", image:"double-chocolate.webp"},
        {name:"Christmas Classic Plum Cake", category:"Holiday Specials", price:850, desc:"A festive fruit cake filled with dried fruits and warming spices.", image:"christmas-plum-cake.webp", holiday:true},
        {name:"Gingerbread Friends", category:"Holiday Specials", price:180, desc:"Little gingerbread cookies with a cosy spiced flavour.", image:"gingerbread-friends.webp", holiday:true}
    ];
    var descriptions = {
        "Cakes":"Made for celebrations, big and small.",
        "Cupcakes":"Little treats with plenty of personality.",
        "Cookies":"Crisp edges, soft centres and lots of goodness.",
        "Ice Cream":"A scoop of something lovely.",
        "Pastries":"Buttery, flaky and made to be enjoyed.",
        "Breads & Bakes":"Comforting bakes for any time of day.",
        "Donuts":"Glazed, filled and made for sharing.",
        "Holiday Specials":"Seasonal favourites for the sweetest celebrations."
    };
    var categoryIds = {
        "Cakes":"cakes","Cupcakes":"cupcakes","Cookies":"cookies","Ice Cream":"ice-cream",
        "Pastries":"pastries","Breads & Bakes":"breads","Donuts":"donuts","Holiday Specials":"holiday-specials"
    };
    var catalogue = document.getElementById("product-catalogue");
    var cartStorageKey = "honeybunCart";
    var cart = [];
    try {
        var savedCart = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
        if (Array.isArray(savedCart)) {
            for (var savedIndex = 0; savedIndex < savedCart.length; savedIndex++) {
                var savedItem = savedCart[savedIndex];
                if (!savedItem || typeof savedItem.name !== "string" || typeof savedItem.price !== "number") { continue; }
                var matchedProductIndex = -1;
                for (var productMatch = 0; productMatch < products.length; productMatch++) {
                    if (products[productMatch].name === savedItem.name) {
                        matchedProductIndex = productMatch;
                        break;
                    }
                }
                if (matchedProductIndex === -1) {
                    products.push({name:savedItem.name, category:savedItem.category || "Donuts", price:savedItem.price, desc:savedItem.desc || "Your custom selection.", best:false});
                    matchedProductIndex = products.length - 1;
                }
                cart.push({productIndex:matchedProductIndex, name:savedItem.name, price:savedItem.price});
            }
        }
    } catch (storageError) {
        cart = [];
    }
    var cartItems = document.getElementById("cart-items");

    function saveCart() {
        try {
            var cartToSave = cart.map(function(item) {
                var product = products[item.productIndex] || {};
                return {
                    name:item.name,
                    price:item.price,
                    category:product.category || "Donuts",
                    desc:product.desc || ""
                };
            });
            localStorage.setItem(cartStorageKey, JSON.stringify(cartToSave));
        } catch (storageError) {
            // The cart remains usable for this visit if browser storage is unavailable.
        }
    }

    function productQuantity(index) {
        var count = 0;
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].productIndex === index) { count += 1; }
        }
        return count;
    }

    function updateProductControls() {
        if (!catalogue) { return; }
        var cards = catalogue.querySelectorAll(".product-card[data-product-card]");
        for (var i = 0; i < cards.length; i++) {
            var index = Number(cards[i].getAttribute("data-product-card"));
            var quantity = productQuantity(index);
            var control = cards[i].querySelector(".product-quantity-control");
            if (!control) { continue; }
            if (quantity === 0) {
                control.innerHTML = '<button class="add-button" type="button" data-add="' + index + '">Add to box +</button>';
            } else {
                control.innerHTML = '<div class="quantity-stepper" aria-label="Quantity for ' + products[index].name + '"><button type="button" data-decrease="' + index + '" aria-label="Decrease quantity">−</button><span aria-live="polite">' + quantity + '</span><button type="button" data-increase="' + index + '" aria-label="Increase quantity">+</button></div>';
            }
        }
    }

    function openDonutBuilder(productIndex, boxSize) {
        var product = products[productIndex];
        var flavours = ["The Classic Glaze", "Midnight Chocolate", "Strawberry Blush", "Cinnamon Sugar", "Salted Caramel", "Cookies & Cream", "Pistachio Cloud", "Double Chocolate"];
        var modal = document.getElementById("donut-builder-modal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "donut-builder-modal";
            modal.className = "donut-builder-modal is-hidden";
            modal.innerHTML = '<div class="donut-builder-panel" role="dialog" aria-modal="true" aria-labelledby="donut-builder-title"><button type="button" class="donut-builder-close" aria-label="Close">×</button><p class="eyebrow">MAKE IT YOURS</p><h2 id="donut-builder-title">Build your donut box</h2><p class="donut-builder-intro"></p><div class="donut-builder-flavours"></div><div class="donut-builder-footer"><span class="donut-builder-count"></span><button type="button" class="add-button donut-builder-add" disabled>Add box to cart</button></div></div>';
            document.body.appendChild(modal);
            modal.addEventListener("click", function(e) {
                if (e.target === modal || e.target.closest(".donut-builder-close")) { modal.classList.add("is-hidden"); }
                if (e.target.closest(".donut-builder-add")) {
                    var selects = modal.querySelectorAll("select[data-flavour]");
                    var chosen = [];
                    for (var i = 0; i < selects.length; i++) {
                        var count = Number(selects[i].value);
                        for (var j = 0; j < count; j++) { chosen.push(selects[i].getAttribute("data-flavour")); }
                    }
                    var size = Number(modal.getAttribute("data-box-size"));
                    if (chosen.length !== size) { return; }
                    var idx = Number(modal.getAttribute("data-product-index"));
                    var base = products[idx];
                    var name = base.name + " — " + chosen.join(", ");
                    products.push({name:name, category:"Donuts", price:base.price, desc:"Your custom selection: " + chosen.join(", ")});
                    cart.push({productIndex:products.length - 1, name:name, price:base.price});
                    modal.classList.add("is-hidden");
                    renderCart();
                }
            });
        }
        modal.setAttribute("data-product-index", productIndex);
        modal.setAttribute("data-box-size", boxSize);
        modal.querySelector(".donut-builder-intro").innerText = "Choose exactly " + boxSize + " donuts. You can mix flavours or choose multiples of your favourites.";
        var flavourHtml = "";
        for (var f = 0; f < flavours.length; f++) {
            flavourHtml += '<label class="donut-flavour-row"><span>' + flavours[f] + '</span><select data-flavour="' + flavours[f] + '"><option value="0">0</option>';
            for (var q = 1; q <= boxSize; q++) { flavourHtml += '<option value="' + q + '">' + q + '</option>'; }
            flavourHtml += '</select></label>';
        }
        modal.querySelector(".donut-builder-flavours").innerHTML = flavourHtml;
        function updateBuilderCount(changedSelect) {
            var selects = modal.querySelectorAll("select[data-flavour]");
            var total = 0;
            for (var i = 0; i < selects.length; i++) { total += Number(selects[i].value); }

            // Each flavour selector can only use the remaining spaces in the box.
            for (var i = 0; i < selects.length; i++) {
                var select = selects[i];
                var current = Number(select.value);
                var otherTotal = total - current;
                var maxAllowed = Math.max(0, boxSize - otherTotal);
                if (current > maxAllowed) {
                    current = maxAllowed;
                    select.value = String(current);
                    total = otherTotal + current;
                }
                var options = "";
                for (var q = 0; q <= maxAllowed; q++) {
                    options += '<option value="' + q + '"' + (q === current ? ' selected' : '') + '>' + q + '</option>';
                }
                select.innerHTML = options;
                select.setAttribute("aria-label", select.getAttribute("data-flavour") + ", choose up to " + maxAllowed);
            }
            modal.querySelector(".donut-builder-count").innerText = total + " / " + boxSize + " selected";
            modal.querySelector(".donut-builder-add").disabled = total !== boxSize;
        }
        var allSelects = modal.querySelectorAll("select[data-flavour]");
        for (var s = 0; s < allSelects.length; s++) {
            allSelects[s].addEventListener("change", function() { updateBuilderCount(this); });
        }
        updateBuilderCount();
        modal.classList.remove("is-hidden");
    }

    function renderProducts() {
        if (!catalogue) { return; }
        var categories = ["Cakes","Cupcakes","Cookies","Ice Cream","Pastries","Breads & Bakes","Donuts","Holiday Specials"];
        var html = "";
        for (var c = 0; c < categories.length; c++) {
            var category = categories[c];
            html += '<section class="product-category" id="' + categoryIds[category] + '"><h2>' + category + '</h2><p class="category-description">' + descriptions[category] + '</p><div class="product-grid">';
            for (var p = 0; p < products.length; p++) {
                if (products[p].category === category) {
                    var product = products[p];
                    var productImage = product.image
                        ? '<img class="product-image" src="images/' + product.image + '" alt="' + product.name.replace(/"/g, '&quot;') + '" loading="lazy">'
                        : '<div class="product-placeholder" aria-hidden="true">✿</div>';
                    if (product.price > 0) {
                        var isBuildableDonut = product.name.indexOf("Assorted Donut Box of ") === 0;
                        var boxSize = isBuildableDonut ? Number(product.name.replace("Assorted Donut Box of ", "")) : 0;
                        var action = isBuildableDonut
                            ? '<button class="add-button" type="button" data-build-donut="' + p + '" data-box-size="' + boxSize + '">Build your box +</button>'
                            : '<div class="product-quantity-control"><button class="add-button" type="button" data-add="' + p + '">Add to box +</button></div>';
                        html += '<article class="product-card" data-product-card="' + p + '">'+ productImage + '<h3>' + product.name + '</h3><p>' + product.desc + '</p><div class="product-price-row"><span class="product-price">₹' + product.price + '</span>' + action + '</div></article>';
                    } else {
                        html += '<article class="product-card">'+ productImage + '<h3>' + product.name + '</h3><p>' + product.desc + '</p><div class="product-price-row"><span class="product-price">In assorted boxes</span><a class="text-link" href="#donuts">See box prices</a></div></article>';
                    }
                }
            }
            html += '</div></section>';
        }
        catalogue.innerHTML = html;
        catalogue.addEventListener("click", function (event) {
            var target = event.target.closest("button");
            if (!target) { return; }
            if (target.hasAttribute("data-build-donut")) {
                openDonutBuilder(Number(target.getAttribute("data-build-donut")), Number(target.getAttribute("data-box-size")));
            } else if (target.hasAttribute("data-add") || target.hasAttribute("data-increase")) {
                var addIndex = Number(target.getAttribute("data-add") || target.getAttribute("data-increase"));
                cart.push({productIndex:addIndex, name:products[addIndex].name, price:products[addIndex].price});
                renderCart();
            } else if (target.hasAttribute("data-decrease")) {
                var decreaseIndex = Number(target.getAttribute("data-decrease"));
                for (var ci = cart.length - 1; ci >= 0; ci--) {
                    if (cart[ci].productIndex === decreaseIndex) { cart.splice(ci, 1); break; }
                }
                renderCart();
            }
        });
    }

    function renderCart() {
        if (!cartItems) { return; }
        // Any cart change makes the previous add-to-cart confirmation stale.
        // A fresh bestseller confirmation is shown after renderCart() completes.
        var cartFeedbackNotice = document.getElementById("cart-feedback");
        if (cartFeedbackNotice) {
            cartFeedbackNotice.classList.add("is-hidden");
            cartFeedbackNotice.innerText = "";
        }
        saveCart();
        var total = 0;
        var grouped = {};
        for (var i = 0; i < cart.length; i++) {
            var key = cart[i].productIndex;
            if (!grouped[key]) { grouped[key] = {name:cart[i].name, price:cart[i].price, quantity:0}; }
            grouped[key].quantity += 1;
            total += cart[i].price;
        }
        var html = "";
        for (var key in grouped) {
            if (Object.prototype.hasOwnProperty.call(grouped, key)) {
                var item = grouped[key];
                html += '<div class="cart-line"><div class="cart-line-info"><strong>' + item.name + '</strong><span>₹' + item.price + ' each</span></div><div class="quantity-stepper cart-stepper"><button type="button" data-cart-decrease="' + key + '" aria-label="Decrease quantity">−</button><span aria-live="polite">' + item.quantity + '</span><button type="button" data-cart-increase="' + key + '" aria-label="Increase quantity">+</button></div><strong class="cart-line-total">₹' + (item.price * item.quantity) + '</strong></div>';
            }
        }
        cartItems.innerHTML = html;
        document.getElementById("cart-count").innerText = cart.length;
        document.getElementById("cart-total").innerText = "₹" + total;
        if (cart.length === 0) {
            document.getElementById("cart-empty").classList.remove("is-hidden");
        } else {
            document.getElementById("cart-empty").classList.add("is-hidden");
            var feedbackMessage = document.getElementById("cart-feedback");
            if (feedbackMessage && feedbackMessage.innerText.indexOf("Your treat box is empty") === 0) {
                feedbackMessage.classList.add("is-hidden");
            }
        }
        var freeBuns = Math.floor(total / 500);
        var nextTarget = (Math.floor(total / 500) + 1) * 500;
        var promo = document.getElementById("cart-promo");
        if (freeBuns > 0) {
            promo.innerText = "Your order qualifies for " + freeBuns + " complimentary honeybun" + (freeBuns === 1 ? "!" : "s!");
        } else {
            promo.innerText = "You're just ₹" + (nextTarget - total) + " away from your next free honeybun.";
        }
        var cartDecrease = cartItems.querySelectorAll("[data-cart-decrease]");
        var cartIncrease = cartItems.querySelectorAll("[data-cart-increase]");
        for (var d = 0; d < cartDecrease.length; d++) {
            cartDecrease[d].addEventListener("click", function () {
                var idx = Number(this.getAttribute("data-cart-decrease"));
                for (var ci = cart.length - 1; ci >= 0; ci--) {
                    if (cart[ci].productIndex === idx) { cart.splice(ci, 1); break; }
                }
                renderCart();
            });
        }
        for (var a = 0; a < cartIncrease.length; a++) {
            cartIncrease[a].addEventListener("click", function () {
                var idx = Number(this.getAttribute("data-cart-increase"));
                cart.push({productIndex:idx, name:products[idx].name, price:products[idx].price});
                renderCart();
            });
        }
        updateProductControls();
    }

    if (catalogue) {
        renderProducts();
        renderCart();

        // Add a bestseller to the cart when arriving from its Home page card.
        var requestedBestSeller = new URLSearchParams(window.location.search).get("add");
        if (requestedBestSeller) {
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
            var requestedIndex = -1;
            for (var bestIndex = 0; bestIndex < products.length; bestIndex++) {
                if (products[bestIndex].name === requestedBestSeller) {
                    requestedIndex = bestIndex;
                    break;
                }
            }
            if (requestedIndex !== -1) {
                cart.push({productIndex:requestedIndex, name:products[requestedIndex].name, price:products[requestedIndex].price});
                renderCart();
                var requestedCard = catalogue.querySelector('[data-product-card="' + requestedIndex + '"]');
                if (requestedCard) {
                    requestedCard.scrollIntoView({behavior:"smooth", block:"center"});
                }
                var cartFeedback = document.getElementById("cart-feedback");
                if (cartFeedback) {
                    cartFeedback.innerText = products[requestedIndex].name + " has been added to your treat box!";
                    cartFeedback.classList.remove("is-hidden");
                }
            }
        }

        var checkoutToggle = document.getElementById("checkout-toggle");
        var orderForm = document.getElementById("order-form");
        checkoutToggle.addEventListener("click", function () {
            if (cart.length === 0) {
                alert("Your treat box is empty. Add something from the menu first!");
                return;
            }
            orderForm.classList.remove("is-hidden");
            checkoutToggle.classList.add("is-hidden");
            orderForm.scrollIntoView({behavior:"smooth", block:"nearest"});
        });
        orderForm.addEventListener("change", function () {
            var deliverySelected = document.querySelector('input[name="fulfilment"]:checked').value === "Delivery";
            document.getElementById("customer-address").required = deliverySelected;
        });
        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (cart.length === 0) {
                alert("Your treat box is empty. Add something from the menu first!");
                return;
            }
            if (!orderForm.reportValidity()) { return; }
            var total = 0;
            var orderLines = [];
            for (var q = 0; q < cart.length; q++) {
                total += cart[q].price;
                orderLines.push(cart[q].name + " - ₹" + cart[q].price);
            }
            var fulfilment = document.querySelector('input[name="fulfilment"]:checked').value;
            var payment = document.querySelector('input[name="payment"]:checked').value;
            var address = document.getElementById("customer-address").value;
            var notes = document.getElementById("order-notes").value;
            var free = Math.floor(total / 500);
            var body = [
                "Hello Honeybun,", "", "I'd like to request this order:",
                orderLines.join("\n"), "", "Subtotal: ₹" + total,
                "Complimentary honeybuns: " + free,
                "Name: " + document.getElementById("customer-name").value,
                "Phone: " + document.getElementById("customer-phone").value,
                "Fulfilment: " + fulfilment, "Address: " + address,
                "Payment preference: " + payment, "Notes: " + notes,
                "", "Please contact me to confirm availability and arrangements."
            ].join("\n");
            var whatsappOrder = "https://wa.me/917827300723?text=" + encodeURIComponent(body);
            window.location.href = whatsappOrder;
        });
    }


    // Custom-order event date: block past dates and open the native calendar
    // when the date field itself is clicked.
    var eventDate = document.getElementById("event-date");
    if (eventDate) {
        var now = new Date();
        var localToday = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");
        eventDate.min = localToday;

        eventDate.addEventListener("click", function () {
            if (typeof eventDate.showPicker === "function") {
                try { eventDate.showPicker(); } catch (pickerError) {}
            }
        });

        var customOrderForm = eventDate.closest("form");
        if (customOrderForm) {
            customOrderForm.addEventListener("submit", function (event) {
                if (eventDate.value && eventDate.value < localToday) {
                    event.preventDefault();
                    eventDate.setCustomValidity("Please choose today or a future date.");
                    eventDate.reportValidity();
                } else {
                    eventDate.setCustomValidity("");
                }
            });
            eventDate.addEventListener("change", function () {
                eventDate.setCustomValidity("");
            });
        }
    }

    var quickCart = document.querySelector(".quick-cart");
    if (quickCart && catalogue) {
        quickCart.setAttribute("href", "#product-catalogue");
        var cartFeedback = document.getElementById("cart-feedback");
        function showEmptyCartMessage() {
            if (!cartFeedback) { return; }
            cartFeedback.innerText = "Your treat box is empty — add something sweet from the menu to get started!";
            cartFeedback.classList.remove("is-hidden");
        }
        quickCart.addEventListener("click", function (event) {
            event.preventDefault();
            if (cart.length === 0) {
                document.getElementById("product-catalogue").scrollIntoView({behavior:"smooth", block:"start"});
                showEmptyCartMessage();
            } else {
                if (cartFeedback) { cartFeedback.classList.add("is-hidden"); }
                document.getElementById("cart-panel").scrollIntoView({behavior:"smooth", block:"start"});
            }
        });
        if (window.location.hash === "#product-catalogue" && cart.length === 0) {
            showEmptyCartMessage();
        }
    }

});
