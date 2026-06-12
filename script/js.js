document.addEventListener("DOMContentLoaded", function () {
    // =======================================================
    // KHO DỮ LIỆU SẢN PHẨM HOÀN CHỈNH (PHÂN THEO DANH MỤC)
    // =======================================================
    const databaseProducts = [
        // 1. Chăm Sóc Da Mặt (skincare)
        { name: "Son Kem Lì Velvet Matte", price: 350000, category: "skincare", img: "💄", desc: "Chất son mịn mượt như nhung, lâu trôi lên đến 8 giờ và không gây khô môi." },
        { name: "Kem Chống Nắng Cấp Ẩm SPF50+", price: 420000, category: "skincare", img: "☀️", desc: "Bảo vệ da toàn diện khỏi tia UVA/UVB, nâng tông tự nhiên và kiềm dầu cực tốt." },
        { name: "Serum Phục Hồi Da B5", price: 550000, category: "skincare", img: "🧪", desc: "Tinh chất chứa B5 và Hyaluronic Acid giúp dưỡng ẩm sâu, phục hồi làn da nhạy cảm." },
        { name: "Kem Dưỡng Khóa Ẩm Rau Má", price: 320000, category: "skincare", img: "🌿", desc: "Làm dịu các nốt mụn sưng viêm, phục hồi hàng rào bảo vệ da ban đêm." },

        // 2. Làm Sạch Da (cleansing)
        { name: "Sữa Rửa Mặt Tạo Bọt Trà Xanh", price: 180000, category: "cleansing", img: "🧼", desc: "Lớp bọt mịn màng len lỏi làm sạch sâu bụi bẩn mà vẫn giữ lại màng ẩm tự nhiên." },
        { name: "Nước Tẩy Trang Dịu Nhẹ Micellar", price: 240000, category: "cleansing", img: "🧴", desc: "Đánh bay mọi lớp trang điểm cứng đầu và bụi mịn PM2.5 mà không cần rửa lại." },
        { name: "Gel Tẩy Tế Bào Chết Hoa Hồng", price: 195000, category: "cleansing", img: "🌹", desc: "Nhẹ nhàng lấy đi lớp da chết sần sùi, thông thoáng lỗ chân lông ngừa mụn." },

        // 3. Chăm Sóc Cơ Thể (bodycare)
        { name: "Sữa Tắm Dưỡng Ẩm Hương Nước Hoa", price: 290000, category: "bodycare", img: "🌸", desc: "Làm sạch nhẹ nhàng, cấp ẩm sâu giúp làn da cơ thể luôn mịn màng quyến rũ." },
        { name: "Tẩy Tế Bào Chết Toàn Thân Cà Phê", price: 150000, category: "bodycare", img: "☕", desc: "Hạt cà phê Đắk Lắk xay nhuyễn giúp loại bỏ da chết, làm sáng đều màu da." },
        { name: "Sữa Dưỡng Thể Trắng Da Vitamin C", price: 260000, category: "bodycare", img: "🍊", desc: "Cấp ẩm chuyên sâu và làm mờ các vết thâm sạm trên cơ thể hiệu quả." },

        // 4. Chăm Sóc Tóc (haircare)
        { name: "Dầu Gội Bưởi Giảm Rụng Tóc", price: 210000, category: "haircare", img: "🥑", desc: "Chiết xuất từ vỏ bưởi tự nhiên, kích thích mọc tóc, giảm gãy rụng da đầu." },
        { name: "Dầu Xả Phục Hồi Tóc Hư Tổn", price: 220000, category: "haircare", img: "🌿", desc: "Cung cấp dưỡng chất Argan Keratin phục hồi tóc khô xơ chẻ ngọn do uốn nhuộm." },
        { name: "Tinh Dầu Bưởi Kích Mọc Tóc Serum", price: 145000, category: "haircare", img: "💧", desc: "Xịt dưỡng nuôi tóc từ gốc, giúp mái tóc dày bồng bềnh chỉ sau 2 tuần." }
    ];

    let cartItems = [];
    
    // DOM Elements
    const dynamicGrid = document.getElementById("dynamic-products-grid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const noProductsMsg = document.getElementById("no-products-msg");
    
    const cartCountMenu = document.getElementById("cartCount");
    const modalCartCount = document.getElementById("modal-cart-count");
    const modalCartTotal = document.getElementById("modal-cart-total");
    const btnClear = document.getElementById("btn-clear");
    const btnCheckout = document.getElementById("btn-checkout");

    const cartPopupContainer = document.getElementById("cart-popup-container");
    const btnOpenCart = document.getElementById("btn-open-cart");
    const closeCartPopup = document.getElementById("close-cart-popup");

    const cartSummaryEl = document.querySelector(".cart-summary");
    const itemsListUl = document.createElement("ul");
    itemsListUl.className = "cart-items-list";
    if (cartSummaryEl) {
        cartSummaryEl.parentNode.insertBefore(itemsListUl, cartSummaryEl);
    }

    // =======================================================
    // HÀM RENDER SẢN PHẨM TOÀN DIỆN (HỖ TRỢ LỌC VÀ TÌM KIẾM)
    // =======================================================
    function renderProducts(filterCategory, searchQuery = "") {
        if (!dynamicGrid) return;
        dynamicGrid.innerHTML = "";

        // Tiến hành lọc theo danh mục trước, sau đó lọc theo từ khóa tìm kiếm
        let filteredList = databaseProducts;

        if (filterCategory && filterCategory !== "all") {
            filteredList = filteredList.filter(p => p.category === filterCategory);
        }

        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase().trim();
            filteredList = filteredList.filter(p => p.name.toLowerCase().includes(query));
        }

        // Hiển thị thông báo nếu trống sản phẩm
        if (filteredList.length === 0) {
            if (noProductsMsg) noProductsMsg.style.display = "block";
        } else {
            if (noProductsMsg) noProductsMsg.style.display = "none";
        }

        // Xuất các card sản phẩm
        filteredList.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.setAttribute("data-category", product.category);
            
            card.innerHTML = `
                <div class="product-img">${product.img}</div>
                <div class="product-info">
                    <div>
                        <div class="product-name">${product.name}</div>
                        <div class="product-desc">${product.desc}</div>
                    </div>
                    <div>
                        <div class="product-price" data-price="${product.price}">${product.price.toLocaleString('vi-VN')} đ</div>
                        <button class="btn-add">Thêm vào giỏ</button>
                    </div>
                </div>
            `;
            dynamicGrid.appendChild(card);
        });

        initAddToCartEvents();
    }

    // Khởi chạy mặc định hiển thị tất cả sản phẩm
    renderProducts("all");

    // =======================================================
    // 2. LOGIC TÌM KIẾM SẢN PHẨM (ĐÃ SỬA LỖI NHẬN DIỆN)
    // =======================================================
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn") || document.querySelector(".search-icon");

    // Hàm thực hiện cuộn và lọc sản phẩm
    function executeSearch() {
        if (!searchInput) return;
        
        // Luôn quy về bộ lọc "Tất cả" khi tìm kiếm để không bị sót sản phẩm
        filterButtons.forEach(btn => btn.classList.remove("active"));
        const btnAll = document.querySelector('.filter-btn[data-filter="all"]');
        if (btnAll) btnAll.classList.add("active");

        // Chạy hàm tìm kiếm
        renderProducts("all", searchInput.value);

        // Tự động cuộn màn hình xuống khu vực sản phẩm để người dùng thấy kết quả
        scrollToSection("cosmetics-section");
    }

    if (searchInput) {
        // Cách 1: Gõ chữ đến đâu tự động lọc đến đấy (Realtime)
        searchInput.addEventListener("input", function () {
            renderProducts("all", this.value);
        });

        // Cách 2: Nhấn phím Enter khi đang gõ trong ô tìm kiếm
        searchInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                executeSearch();
            }
        });
    }

    if (searchBtn) {
        // Cách 3: Click chuột trực tiếp vào icon kính lúp
        searchBtn.addEventListener("click", function (e) {
            e.preventDefault();
            executeSearch();
        });
    }
    // =======================================================
    // KÍCH HOẠT THANH MENU TRÊN CÙNG (NAV MENU CLICK)
    // =======================================================
    const navAllProducts = document.getElementById("nav-all-products");
    const navFlashDeal = document.getElementById("nav-flash-deal");
    const navPolicy = document.getElementById("nav-policy");
    const navItems = document.querySelectorAll(".nav-item"); // Các nút Son môi, Kem chống nắng, Serum

    // Click "Tất Cả" trên menu
    if (navAllProducts) {
        navAllProducts.addEventListener("click", function (e) {
            e.preventDefault();
            // Kích hoạt nút "Tất cả" ở bộ lọc phía dưới
            filterButtons.forEach(btn => btn.classList.remove("active"));
            document.querySelector('.filter-btn[data-filter="all"]')?.classList.add("active");
            if (searchInput) searchInput.value = "";
            renderProducts("all");
            scrollToSection("cosmetics-section");
        });
    }

    // Click các mục phân loại sản phẩm cụ thể (Son môi, Kem chống nắng, Serum) trên menu
    navItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            const productType = this.getAttribute("data-product"); // Lấy thuộc tính đặc trưng từ thẻ a của bạn
            
            // Đồng bộ bộ lọc tương ứng bên dưới
            filterButtons.forEach(btn => btn.classList.remove("active"));
            
            if (productType === "lipstick" || productType === "sunscreen" || productType === "serum") {
                // Đều quy về danh mục skincare trong hệ thống dữ liệu của bạn
                document.querySelector('.filter-btn[data-filter="skincare"]')?.classList.add("active");
                if (searchInput) searchInput.value = "";
                renderProducts("skincare");
            }
            scrollToSection("cosmetics-section");
        });
    });

    if (navFlashDeal) {
        navFlashDeal.addEventListener("click", function (e) {
            e.preventDefault();
            scrollToSection("flash-deal-section");
        });
    }
    if (navPolicy) {
        navPolicy.addEventListener("click", function (e) {
            e.preventDefault();
            scrollToSection("policy-section");
        });
    }

    // =======================================================
    // LOGIC GIỎ HÀNG (GIỮ NGUYÊN HOẠT ĐỘNG POPUP)
    // =======================================================
    function initAddToCartEvents() {
        const allAddButtons = document.querySelectorAll(".btn-add");
        allAddButtons.forEach(button => {
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);

            newButton.addEventListener("click", function () {
                const productCard = this.closest(".product-card");
                if (!productCard) return;

                const productName = productCard.querySelector(".product-name").textContent.trim();
                const priceEl = productCard.querySelector("[data-price]");
                const productPrice = priceEl ? parseInt(priceEl.getAttribute("data-price")) : 0;

                const existingItem = cartItems.find(item => item.name === productName);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cartItems.push({ name: productName, price: productPrice, quantity: 1 });
                }

                updateCartUI();
                alert(`Đã thêm "${productName}" vào giỏ hàng thành công!`);
            });
        });
    }

    function updateCartUI() {
        const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalMoney = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartCountMenu) cartCountMenu.textContent = totalQty;
        if (modalCartCount) modalCartCount.textContent = totalQty;
        if (modalCartTotal) modalCartTotal.textContent = totalMoney.toLocaleString('vi-VN') + " đ";

        itemsListUl.innerHTML = "";
        if (cartItems.length === 0) {
            itemsListUl.innerHTML = `<li style="text-align:center; color:#aaa; font-size:13px; padding: 10px 0;">Giỏ hàng trống</li>`;
        } else {
            cartItems.forEach(item => {
                const li = document.createElement("li");
                li.className = "cart-item-row";
                li.innerHTML = `
                    <span><b>${item.name}</b> (x${item.quantity})</span>
                    <span style="color:#ff4757;">${(item.price * item.quantity).toLocaleString('vi-VN')} đ</span>
                `;
                itemsListUl.appendChild(li);
            });
        }
    }

    if (btnOpenCart && cartPopupContainer) {
        btnOpenCart.addEventListener("click", function (e) {
            e.preventDefault();
            updateCartUI();
            cartPopupContainer.style.display = "flex";
        });
    }

    if (closeCartPopup && cartPopupContainer) {
        closeCartPopup.addEventListener("click", function () {
            cartPopupContainer.style.display = "none";
        });
    }

    window.addEventListener("click", function (e) {
        if (e.target === cartPopupContainer) {
            cartPopupContainer.style.display = "none";
        }
    });

    if (btnClear) {
        btnClear.addEventListener("click", function () {
            if (cartItems.length === 0) {
                alert("Giỏ hàng của bạn đang trống sẵn rồi nha!");
                return;
            }
            if (confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng không?")) {
                cartItems = [];
                updateCartUI();
                if (qrContainer) qrContainer.style.display = "none";
                const codRadio = document.querySelector('input[name="payment-group"][value="cod"]');
                if (codRadio) codRadio.checked = true;
            }
        });
    }

    // =======================================================
    // CÁC KHU VỰC KHÁC: CUỘN MÀN HÌNH, CHECKOUT, TIMER, CHATBOT
    // =======================================================
    const btnGotoAccount = document.getElementById("btn-goto-account");
    const heroShopBtn = document.getElementById("hero-shop-btn");

    function scrollToSection(sectionId) {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
    }

    if (heroShopBtn) heroShopBtn.addEventListener("click", () => scrollToSection("cosmetics-section"));
    if (btnGotoAccount) btnGotoAccount.addEventListener("click", () => scrollToSection("account-section"));

    // Bộ đếm ngược Flash Deal
    const timerEl = document.getElementById("timer");
    if (timerEl) {
        let totalSeconds = 2 * 60 * 60;
        const countdownInterval = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(countdownInterval);
                timerEl.textContent = "HẾT GIỜ GIỜ VÀNG!";
                return;
            }
            totalSeconds--;
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            timerEl.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    // Cổng thanh toán quét QR
    const paymentRadios = document.querySelectorAll('input[name="payment-group"]');
    const qrContainer = document.getElementById("qr-container");
    const qrText = document.getElementById("qr-text");

    paymentRadios.forEach(radio => {
        radio.addEventListener("change", function () {
            if (this.value === "bank") {
                qrContainer.style.display = "block";
                qrText.innerHTML = "🏦 Vietcombank: STK 0123456789 <br> Chủ TK: Nguyễn Sơn Thúy Ngân";
            } else if (this.value === "momo") {
                qrContainer.style.display = "block";
                qrText.innerHTML = "🍑 Ví MoMo: SĐT 0123.456.789 <br> Chủ TK: Nguyễn Sơn Thúy Ngân";
            } else {
                qrContainer.style.display = "none";
            }
        });
    });

    if (btnCheckout) {
        btnCheckout.addEventListener("click", function () {
            if (cartItems.length === 0) {
                alert("Giỏ hàng của bạn đang trống, vui lòng chọn mua sản phẩm trước khi thanh toán!");
                return;
            }

            const totalMoney = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const selectedMethod = document.querySelector('input[name="payment-group"]:checked').value;

            let methodText = "Thanh toán khi nhận hàng (COD)";
            if (selectedMethod === "bank") methodText = "Chuyển khoản Ngân hàng";
            if (selectedMethod === "momo") methodText = "Ví điện tử MoMo";

            alert(`🎉 ĐẶT HÀNG THÀNH CÔNG!\n\n• Tổng tiền: ${totalMoney.toLocaleString('vi-VN')} đ\n• Hình thức: ${methodText}\n\nChủ shop Nguyễn Sơn Thúy Ngân sẽ liên hệ giao hàng cho bạn ngay nhé!`);

            cartItems = [];
            updateCartUI();
            if (qrContainer) qrContainer.style.display = "none";
            const codRadio = document.querySelector('input[name="payment-group"][value="cod"]');
            if (codRadio) codRadio.checked = true;
            if (cartPopupContainer) cartPopupContainer.style.display = "none";
        });
    }

    // Giao diện điều khiển Chatbot
    const chatbotBubble = document.getElementById("chatbot-bubble");
    const chatbotBox = document.getElementById("chatbot-box");
    const closeChatBox = document.getElementById("close-chat-box");
    const chatbotBody = document.getElementById("chatbot-body");
    const chatOptions = document.querySelectorAll(".chat-opt-btn");

    if (chatbotBubble && chatbotBox) {
        chatbotBubble.addEventListener("click", () => {
            chatbotBox.style.display = "flex";
            chatbotBubble.style.display = "none";
        });
    }

    if (closeChatBox && chatbotBubble && chatbotBox) {
        closeChatBox.addEventListener("click", () => {
            chatbotBox.style.display = "none";
            chatbotBubble.style.display = "block";
        });
    }

    const botReplies = {
        "da-dau": "Đối với làn da dầu mụn, bạn nên tập trung làm sạch sâu. Tham khảo ngay 'Mặt Nạ Tràm Trà Giảm Mụn Tea Tree' đang Flash Sale 50% chỉ còn 30k kìa nha!",
        "freeship": "Bloom Cosmetics miễn phí vận chuyển (Free ship) hoàn toàn cho mọi đơn hàng có giá trị tổng từ 299.000 đ trở lên bạn nhé!",
        "kich-ung": "Bạn cứ yên tâm, Bloom cam kết hoàn tiền hoặc đổi mới sản phẩm miễn phí 100% trong vòng 7 ngày nếu da bạn xuất hiện dấu hiệu kích ứng.",
        "tu-van": "Dạ, để gặp chuyên viên tư vấn trực tiếp, bạn vui lòng gọi Hotline miễn phí: 1900.6789 hoặc điền Form 'Đăng Ký Thành Viên' ngay phía trên để bên mình gọi lại nhé."
    };

    chatOptions.forEach(button => {
        button.addEventListener("click", function () {
            const replyKey = this.getAttribute("data-reply");
            const userQuestionText = this.textContent;

            const userDiv = document.createElement("div");
            userDiv.className = "user-msg";
            userDiv.style.textAlign = "right";
            userDiv.style.margin = "8px 0";
            userDiv.style.color = "#007bff";
            userDiv.innerHTML = `<strong>Bạn:</strong> ${userQuestionText}`;
            chatbotBody.appendChild(userDiv);
            chatbotBody.scrollTop = chatbotBody.scrollHeight;

            setTimeout(() => {
                const botDiv = document.createElement("div");
                botDiv.className = "bot-msg";
                botDiv.style.textAlign = "left";
                botDiv.style.margin = "8px 0";
                botDiv.innerHTML = `<strong>Bot:</strong> ${botReplies[replyKey] || "Mình chưa hiểu câu hỏi, chọn câu hỏi gợi ý bên dưới giúp mình nhé!"}`;
                chatbotBody.appendChild(botDiv);
                chatbotBody.scrollTop = chatbotBody.scrollHeight;
            }, 400);
        });
    });
});