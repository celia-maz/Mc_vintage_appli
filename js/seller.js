document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("addProductForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("currentUser"));
        if (!user || user.role !== "seller") {
            alert("Only sellers allowed");
            return;
        }

        const name = document.getElementById("name").value;
        const price = document.getElementById("price").value;
        const description = document.getElementById("description").value;
        const image = document.getElementById("image").value;

        let products = JSON.parse(localStorage.getItem("products")) || [];

        const newProduct = {
            id: Date.now(),
            name,
            price,
            description,
            image,
            seller: user.name
        };

        products.push(newProduct);
        localStorage.setItem("products", JSON.stringify(products));

        alert("Product added!");
        window.location.href = "../index.html";
    });

});