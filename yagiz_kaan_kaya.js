(() => {
  const init = () => {
    buildHTML();
    buildCSS();
    homePageCheck();
  };
  // HTML CODE START
  const buildHTML = () => {
    const html = `
      <div class="suggestion-carousel-container">
        <div class="suggestion-carousel-header">
          <h2 class="suggestion-carousel-title">Beğenebileceğinizi düşündüklerimiz</h2>
        </div>
        <div class="suggestion-carousel-wrapper" id="suggestionCarouselWrapper">
        </div>
      </div>
    `;

    const targetElement = document.querySelector("eb-product-carousel");
    if (targetElement) {
      targetElement.insertAdjacentHTML("afterend", html);
    }
  };
  // HTML CODE END

  // CSS CODE START
  const buildCSS = () => {
    const css = `
      .suggestion-carousel-container {
        width: 100%;
        max-width: 1200px;
        margin: 20px auto;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      
      .suggestion-carousel-header {
        background: #fef6eb;
        padding: 20px;
        border-bottom: 1px solid #e9ecef;
      }
      
      .suggestion-carousel-title {
      font-family:Quicksand-Bold;
        text-align: center;
        font-size: 3rem;
        font-weight: 700;
        color: #f28e00;
        margin: 0;
      }
      
      .suggestion-carousel-wrapper {
        display: flex;
        overflow-x: auto;
        gap: 20px;
        padding: 20px;
      }
      
      .suggestion-product-card {
        min-width: 250px;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        padding: 15px;
        text-align: center;
        background: white;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        cursor: pointer;
        position: relative;
      }
      
      .suggestion-product-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      }
      
      .suggestion-product-image img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 6px;
        margin-bottom: 15px;
      }
      
      .suggestion-product-brand {
        font-weight: bold;
        color: #333;
        margin-bottom: 8px;
        font-size: 16px;
      }
      
      .suggestion-product-name {
        color: #666;
        margin-bottom: 15px;
        font-size: 14px;
        line-height: 1.4;
      }
      
      .suggestion-product-price {
        margin-bottom: 15px;
      }
      
      .suggestion-old-price {
        text-decoration: line-through;
        color: #999;
        margin-right: 10px;
        font-size: 14px;
      }
      
      .suggestion-new-price {
        color: #e74c3c;
        font-weight: bold;
        font-size: 18px;
      }
      
      .suggestion-price {
        color: #333;
        font-weight: bold;
        font-size: 18px;
      }
      
      .suggestion-discount {
        background: #e74c3c;
        color: white;
        padding: 2px 8px;
        border-radius: 12px;
        font-size: 12px;
        margin-left: 10px;
      }
      
      .suggestion-favorite-btn {
        position: absolute;
        top: 15px;
        right: 15px;
        width: 40px;
        height: 40px;
        border: none;
        background: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .suggestion-favorite-btn .heart-icon {
        font-size: 24px;
        color: #ccc;
        transition: color 0.2s ease;
      }
      
      .suggestion-favorite-btn.active .heart-icon {
        color: #f28e00;
      }
      
      .suggestion-favorite-btn:hover .heart-icon {
        color: #f28e00;
      }
      
      @media (max-width: 768px) {
        .suggestion-carousel-container {
          margin: 10px;
          border-radius: 8px;
        }
        
        .suggestion-carousel-header {
          padding: 15px;
        }
        
        .suggestion-carousel-title {
          font-size: 20px;
        }
        
        .suggestion-carousel-wrapper {
          gap: 15px;
          padding: 15px;
        }
        
        .suggestion-product-card {
          min-width: 200px;
          padding: 12px;
        }
        
        .suggestion-product-image img {
          height: 150px;
        }
        
        .suggestion-product-brand {
          font-size: 14px;
        }
        
        .suggestion-product-name {
          font-size: 12px;
        }
        
        .suggestion-new-price, .suggestion-price {
          font-size: 16px;
        }
      }
      
      @media (max-width: 480px) {
        .suggestion-product-card {
          min-width: 180px;
          padding: 10px;
        }
        
        .suggestion-carousel-title {
          font-size: 18px;
        }
      }
    `;

    const styleElement = document.createElement("style");
    styleElement.textContent = css;
    document.head.appendChild(styleElement);
  };
  // CSS CODE END

  // Homepage check
  const homePageCheck = () => {
    const currentURL = window.location.href;
    const isHomePage =
      currentURL.includes("e-bebek.com") &&
      (currentURL.endsWith("/") ||
        currentURL.includes("/anasayfa") ||
        currentURL.includes("/home"));

    if (isHomePage) {
      loadProducts();
    } else {
      console.log("wrong page");
    }
  };

  // load products from local or api
  const loadProducts = () => {
    // get data from local storage
    const cachedProducts = localStorage.getItem("suggestion-products");
    const cachedTimestamp = localStorage.getItem("suggestion-timestamp");

    const currentTime = Date.now();

    // 30 mins cache
    const cacheTimeout = 30 * 60 * 1000;

    if (cachedProducts && cachedTimestamp) {
      // check if cache is expired
      const timeDiff = currentTime - cachedTimestamp;

      if (timeDiff < cacheTimeout) {
        const products = JSON.parse(cachedProducts);
        renderProducts(products);
        setupEventListeners(products);
        return;
      }
    }

    // Cache does not exist, fetch from api
    fetchProducts();
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json"
      );

      if (response.ok) {
        const products = await response.json();
        localStorage.setItem("suggestion-products", JSON.stringify(products));
        localStorage.setItem("suggestion-timestamp", Date.now());
        renderProducts(products);
        setupEventListeners(products);
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  // rendering products to the corousel
  const renderProducts = (products) => {
    const wrapper = document.getElementById("suggestionCarouselWrapper");
    if (!wrapper) return;

    let html = "";

    products.forEach((product) => {
      html += `
        <div class="suggestion-product-card" data-product-id="${product.id}">
          <div class="suggestion-product-image">
            <img src="${product.img}" alt="${product.name}">
          </div>
          <div class="suggestion-product-info">
            <h3 class="suggestion-product-brand">${product.brand}</h3>
            <p class="suggestion-product-name">${product.name}</p>
            <div class="suggestion-product-price">
      `;

      // check if the product has discount
      if (product.price !== product.original_price) {
        const discount = Math.round(
          (1 - product.price / product.original_price) * 100
        );
        html += `
          <span class="suggestion-old-price">${product.original_price} TL</span>
          <span class="suggestion-new-price">${product.price} TL</span>
          <span class="suggestion-discount">%${discount}</span>
        `;
      } else {
        html += `<span class="suggestion-price">${product.price} TL</span>`;
      }

      html += `
              </div>
              <button class="suggestion-favorite-btn" data-product-id="${product.id}">
                <span class="heart-icon">♡</span>
              </button>
            </div>
          </div>
        `;
    });

    wrapper.innerHTML = html;
  };

  // event listeners
  const setupEventListeners = (products) => {
    const productCards = document.querySelectorAll(".suggestion-product-card");
    const favoriteButtons = document.querySelectorAll(
      ".suggestion-favorite-btn"
    );

    let favorites = JSON.parse(
      localStorage.getItem("suggestion-favorites") || "[]"
    );

    // open the product page when the card is clicked
    productCards.forEach((card) => {
      const productId = parseInt(card.dataset.productId);

      // check the click which is not on the fav btn
      card.addEventListener("click", (event) => {
        if (event.target.closest(".suggestion-favorite-btn")) {
          return;
        }

        const product = products.find((p) => p.id == productId);
        // direct to the produtc page safely
        if (product && product.url) {
          window.open(product.url, "_blank", "noopener,noreferrer");
        }
      });
    });
    // fav btn events
    favoriteButtons.forEach((button) => {
      const productId = parseInt(button.dataset.productId);

      if (favorites.includes(productId)) {
        button.classList.add("active");
        button.querySelector(".heart-icon").textContent = "♥";
      } else {
        button.classList.remove("active");
        button.querySelector(".heart-icon").textContent = "♡";
      }

      button.addEventListener("click", () => {
        if (favorites.includes(productId)) {
          favorites = favorites.filter((id) => id !== productId);
          button.classList.remove("active");
          button.querySelector(".heart-icon").textContent = "♡";
        } else {
          favorites.push(productId);
          button.classList.add("active");
          button.querySelector(".heart-icon").textContent = "♥";
        }

        // save to local
        localStorage.setItem("suggestion-favorites", JSON.stringify(favorites));
      });
    });
  };

  init();
})();
