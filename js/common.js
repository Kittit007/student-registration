const EcoCommon = (() => {
  const CATEGORIES = [
    "ทั้งหมด",
    "ทั่วไป",
    "ยานพาหนะ",
    "หนังสือ",
    "แฟชั่น",
    "ของแต่งบ้าน",
    "อิเล็กทรอนิกส์",
  ];

  const INITIAL_STATE = {
    user: {
      uid: "user-eco-01",
      name: "กิตติกร รักษ์โลก",
      email: "eco.member@ecoswap.app",
      phone: "081-234-5678",
      address: "123 ถนนนางรอง อ.นางรอง จ.บุรีรัมย์ 31110",
      ecoPoints: 25,
      totalCarbonSaved: 4.5,
      wishlist: ["prod-2"],
    },
    products: [
      {
        id: "prod-1",
        title: "จักรยานพับได้ 6 เกียร์ สภาพพร้อมปั่น",
        description: "ใช้งานน้อย เก็บในบ้านตลอด พับใส่ท้ายรถเก๋งได้สบาย เบรกและเกียร์นุ่ม",
        price: 2800,
        condition: "สภาพ 92%",
        category: "ยานพาหนะ",
        imageUrl: "",
        sellerId: "seller-green-02",
        sellerName: "ปั่นรักษ์โลก Shop",
        carbonSavedKg: 8.5,
        status: "available",
        buyerId: null,
        buyerName: null,
        createdAt: Date.now() - 1000 * 60 * 45,
      },
      {
        id: "prod-2",
        title: "ชุดหนังสือออกแบบ UX/UI & Flutter มือสอง",
        description: "เนื้อหาครบถ้วน ไม่มีรอยขีดเขียน ปกหุ้มพลาสติกใสอย่างดี",
        price: 450,
        condition: "สภาพ 95%",
        category: "หนังสือ",
        imageUrl: "",
        sellerId: "seller-book-03",
        sellerName: "มุมหนังสือรีไซเคิล",
        carbonSavedKg: 2.2,
        status: "available",
        buyerId: null,
        buyerName: null,
        createdAt: Date.now() - 1000 * 60 * 120,
      },
      {
        id: "prod-3",
        title: "โคมไฟตั้งโต๊ะมินิมอล หลอด LED ประหยัดไฟ",
        description: "ปรับความสว่างได้ 3 ระดับ แสงถนอมสายตา แถมสายชาร์จให้พร้อม",
        price: 290,
        condition: "สภาพ 90%",
        category: "ของแต่งบ้าน",
        imageUrl: "",
        sellerId: "user-eco-01",
        sellerName: "กิตติกร รักษ์โลก",
        carbonSavedKg: 1.8,
        status: "available",
        buyerId: null,
        buyerName: null,
        createdAt: Date.now() - 1000 * 60 * 200,
      },
    ],
    orders: [
      {
        id: "ord-1001",
        productId: "prod-old-1",
        productTitle: "กระเป๋าผ้าแคนวาสสกรีนลายรักษ์โลก",
        price: 180,
        shippingFee: 0,
        totalAmount: 180,
        carbonSavedKg: 1.5,
        buyerId: "user-eco-01",
        buyerName: "กิตติกร รักษ์โลก",
        sellerId: "seller-green-02",
        sellerName: "ปั่นรักษ์โลก Shop",
        shippingAddress: "นัดรับสินค้าด้วยตนเอง (Self Pick-up)",
        phone: "081-234-5678",
        paymentMethod: "PromptPay QR",
        status: "shipped",
        trackingNumber: "TH88291045",
        createdAt: Date.now() - 1000 * 60 * 60 * 24,
      },
    ],
    chats: [
      {
        id: "prod-1_user-eco-01",
        productId: "prod-1",
        productTitle: "จักรยานพับได้ 6 เกียร์ สภาพพร้อมปั่น",
        productPrice: 2800,
        otherUserName: "ปั่นรักษ์โลก Shop",
        lastMessage: "สวัสดีครับ สอบถามเรื่องจักรยานพับได้ครับ",
        messages: [
          { sender: "other", text: "สวัสดีครับ สนใจจักรยานพับได้สอบถามได้เลยครับ", offerPrice: null },
          { sender: "me", text: "สวัสดีครับ สอบถามเรื่องจักรยานพับได้ครับ", offerPrice: null },
        ],
      },
    ],
  };

  function getLocalState() {
    try {
      const saved = localStorage.getItem("ecoswap_multipage_v1");
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return JSON.parse(JSON.stringify(INITIAL_STATE));
  }

  function saveLocalState(state) {
    try {
      localStorage.setItem("ecoswap_multipage_v1", JSON.stringify(state));
    } catch (_) {}
  }

  function resetLocalState() {
    const fresh = JSON.parse(JSON.stringify(INITIAL_STATE));
    saveLocalState(fresh);
    return fresh;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function renderBottomNav(activeKey) {
    const nav = document.getElementById("bottomNav");
    if (!nav) return;
    const items = [
      { key: "market", href: "index.html", icon: "🏪", label: "ตลาดสินค้า" },
      { key: "chat", href: "chat.html", icon: "💬", label: "แชทต่อรอง" },
      { key: "orders", href: "orders.html", icon: "🧾", label: "คำสั่งซื้อ" },
      { key: "profile", href: "profile.html", icon: "👤", label: "บัญชีของฉัน" },
    ];
    nav.innerHTML = items
      .map(
        (it) => `
          <a href="${it.href}" class="nav-item ${activeKey === it.key ? "active" : ""}">
            <span class="nav-icon">${it.icon}</span>
            <span>${it.label}</span>
          </a>
        `
      )
      .join("");
  }

  function statusLabel(st) {
    if (st === "pending_shipment") return "รอผู้ขายจัดส่ง";
    if (st === "shipped") return "อยู่ระหว่างจัดส่ง";
    if (st === "completed") return "สำเร็จแล้ว";
    if (st === "cancelled") return "ยกเลิกแล้ว";
    return st;
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  async function getCurrentUserAndProfile() {
    if (window.isSupabaseConfigured && window.sb) {
      const { data: { user } } = await window.sb.auth.getUser();
      if (!user) return null;
      const { data: prof } = await window.sb.from("profiles").select("*").eq("id", user.id).single();
      return {
        uid: user.id,
        name: prof?.name || user.user_metadata?.name || "สมาชิกรักษ์โลก",
        email: prof?.email || user.email || "",
        phone: prof?.phone || "",
        address: prof?.address || "",
        ecoPoints: prof?.eco_points ?? 10,
        totalCarbonSaved: Number(prof?.total_carbon_saved ?? 0),
        wishlist: Array.isArray(prof?.wishlist) ? prof.wishlist : [],
      };
    }
    return getLocalState().user;
  }

  // อัปโหลดรูปภาพ (ถ้าเชื่อม Supabase จะอัปขึ้น Storage; ถ้ายังไม่เชื่อมจะแปลงเป็น Base64 เพื่อทดลองใน Local ได้ทันที)
  async function uploadProductImage(file, userId) {
    if (!file) return "";
    if (window.isSupabaseConfigured && window.sb) {
      const bucket = window.SUPABASE_STORAGE_BUCKET || "product-images";
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const filePath = `${userId}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await window.sb.storage.from(bucket).upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });
      if (error) throw error;
      const { data } = window.sb.storage.from(bucket).getPublicUrl(filePath);
      return data.publicUrl;
    }

    // โหมดทดลอง Local: ย่อขนาดและแปลงเป็น Base64 Data URL
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSize = 800;
          let { width, height } = img;
          if (width > maxSize || height > maxSize) {
            if (width > height) {
              height = Math.round((height * maxSize) / width);
              width = maxSize;
            } else {
              width = Math.round((width * maxSize) / height);
              height = maxSize;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  return {
    CATEGORIES,
    getLocalState,
    saveLocalState,
    resetLocalState,
    escapeHtml,
    showToast,
    renderBottomNav,
    statusLabel,
    getParam,
    getCurrentUserAndProfile,
    uploadProductImage,
  };
})();
