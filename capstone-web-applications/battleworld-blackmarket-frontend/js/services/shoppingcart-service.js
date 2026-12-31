let cartService;

class ShoppingCartService {

    cart = {
        items:[],
        total:0
    };

    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        // const headers = userService.getHeaders();

        axios.post(url, {})// ,{headers})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Add to cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    loadCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Load cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    loadCartPage()
    {
        // templateBuilder.build("cart", this.cart, "main");

        const main = document.getElementById("main")
        main.innerHTML = "";

        let div = document.createElement("div");
        div.classList="filter-box";
        main.appendChild(div);

        const contentDiv = document.createElement("div")
        contentDiv.id = "content";
        contentDiv.classList.add("content-form");

        const cartHeader = document.createElement("div")
        cartHeader.classList.add("cart-header")

        const h1 = document.createElement("h1")
        h1.innerText = "Your cart";
        cartHeader.appendChild(h1);

        const button = document.createElement("button");
        button.classList.add("btn")
        button.classList.add("btn-danger")
        button.innerText = "Clear cart";
        button.addEventListener("click", () => this.clearCart());
        cartHeader.appendChild(button)

        contentDiv.appendChild(cartHeader)
        main.appendChild(contentDiv);

        this.cart.items.forEach(item => this.buildItem(item, contentDiv));

        if (this.cart.items.length === 0) {
            const empty = document.createElement("p");
            empty.className = "cart-empty";
            empty.textContent = "Your cart is empty. Browse the market to find your next artifact.";
            contentDiv.appendChild(empty);
        } else {
            const total = document.createElement("div");
            total.className = "cart-total";
            const label = document.createElement("span");
            label.textContent = "Cart total";
            const value = document.createElement("strong");
            value.className = "price";
            value.textContent = `$${Number(this.cart.total).toFixed(2)}`;
            total.append(label, value);
            contentDiv.appendChild(total);
        }
    }

    buildItem(item, parent)
    {
        const outerDiv = document.createElement("div");
        outerDiv.className = "cart-item";

        const photoDiv = document.createElement("div");
        photoDiv.className = "photo";
        const img = document.createElement("img");
        img.src = `./images/products/${item.product.imageUrl}`;
        img.alt = item.product.name;
        img.addEventListener("error", () => {
            img.src = "./images/products/no-image.jpg";
        }, { once: true });
        img.addEventListener("click", () => showImageDetailForm(item.product.name, img.src));
        photoDiv.appendChild(img);
        outerDiv.appendChild(photoDiv);

        const info = document.createElement("div");
        info.className = "cart-item-info";
        const name = document.createElement("h4");
        name.textContent = item.product.name;
        const description = document.createElement("p");
        description.textContent = item.product.description;
        const quantity = document.createElement("span");
        quantity.className = "cart-quantity";
        quantity.textContent = `Quantity: ${item.quantity}`;
        info.append(name, description, quantity);
        outerDiv.appendChild(info);

        const pricing = document.createElement("div");
        pricing.className = "cart-item-price";
        const subtotal = document.createElement("div");
        subtotal.className = "price";
        subtotal.textContent = `$${(Number(item.product.price) * item.quantity).toFixed(2)}`;
        const unit = document.createElement("div");
        unit.className = "cart-unit";
        unit.textContent = `$${Number(item.product.price).toFixed(2)} each`;
        pricing.append(subtotal, unit);
        outerDiv.appendChild(pricing);
        parent.appendChild(outerDiv);
    }

    clearCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Empty cart failed."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateCartDisplay()
    {
        try {
            const itemCount = this.cart.items.length;
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }
}





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});
