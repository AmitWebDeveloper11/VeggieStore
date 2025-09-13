import React, { useState, useEffect, useRef } from 'react';
import './style.css'
const App = () => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    dp: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxzpi_mnAISQqbbM0DuZfSgBJBmDYjkb3n1A&s'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const dealSliderRef = useRef(null);
  const searchInputRef = useRef(null);

  const allProducts = [
    { name: "Cabbage", price: 20.00, image: "https://img.freepik.com/premium-photo/green-cabbage-vegetables-isolated-white_80510-721.jpg" },
    { name: "Broccoli", price: 15.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlGKsR_qvjGXK6Nwwsqam3sXiv5nAi5-HB8g&s" },
    { name: "Carrot", price: 12.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMWaTqpXsX9ZrWb8lwDX2VDJ8oIu-sFZUa_g&s" },
    { name: "Bell Pepper", price: 18.00, image: "https://media.istockphoto.com/id/153564958/photo/colorful-peppers.jpg?s=612x612&w=0&k=20&c=7Ce6whyOFcnTQi74emPSwAdaXEcdMQI1JVNjfeTRP-Y=" },
    { name: "Tomato", price: 10.00, image: "https://t3.ftcdn.net/jpg/00/34/61/76/360_F_34617669_p9r4GrR83TBEXCZrRny6AaigqPUEPFp5.jpg" },
    { name: "Onion", price: 8.50, image: "https://media.istockphoto.com/id/499146870/photo/red-onions.jpg?s=612x612&w=0&k=20&c=OaZUynAtxIJyPaSgAsAGWwAbpTs_EfKF5zT_UvBDpbY=" },
    { name: "Potato", price: 7.00, image: "https://t3.ftcdn.net/jpg/00/41/30/10/360_F_41301053_AbLi3hlosbLajBo7lQdNyfGz9eusxY1x.jpg" },
    { name: "Lettuce", price: 9.50, image: "https://media.istockphoto.com/id/182889875/photo/leaf-of-green-romaine-lettuce-with-white-background.jpg?s=612x612&w=0&k=20&c=kYijfxJUMs9hI4ml-SAhhcXspUYVwHkyVgnhZK3iojU=" },
    { name: "Spinach", price: 11.00, image: "https://media.istockphoto.com/id/1006196472/photo/bunch-of-spinach-leaves-on-isolated-white-background.jpg?s=612x612&w=0&k=20&c=OAIswtUC1aMNDwtMEFIaZv6fSIftsoAV-cgJZSGLJ7A=" },
    { name: "Cucumber", price: 6.00, image: "https://wallpapers.com/images/hd/cucumber-3752-x-2544-background-dsmylkgsg1lir4v2.jpg" },
    { name: "Zucchini", price: 13.00, image: "https://media.istockphoto.com/id/1149201983/photo/fresh-whole-and-sliced-zucchini-isolated-on-white-background-from-top-view-courgette-zucchini.jpg?s=612x612&w=0&k=20&c=8r6T0Lk1iRw0mkbSCMSMKuamrFyvo0QrQD25_jiq10w=" },
    { name: "Eggplant", price: 14.00, image: "https://media.istockphoto.com/id/514845664/photo/fresh-local-thai-eggplants-aubergine-vegetable-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=G0nrmw8ioBY4GgMZ_XiME6Abi23XZ-ep_tQnOJMOZ2g=" },
    { name: "Garlic", price: 5.00, image: "https://c4.wallpaperflare.com/wallpaper/39/786/516/garlic-three-head-white-background-wallpaper-preview.jpg" },
    { name: "Ginger", price: 16.00, image: "https://c1.wallpaperflare.com/preview/234/986/492/root-ginger-useful.jpg" },
    { name: "Kale", price: 17.00, image: "https://media.istockphoto.com/id/135091129/photo/kale.jpg?s=612x612&w=0&k=20&c=Hp7jsS7S1tkFQuHM3-xzM9egFuLA8dI_MYUWuYGUh1U=" },
    { name: "Asparagus", price: 22.00, image: "https://c1.wallpaperflare.com/preview/523/994/406/asparagus-green-bundle-vegetable.jpg" },
    { name: "Corn", price: 9.00, image: "https://t3.ftcdn.net/jpg/00/78/37/68/360_F_78376843_DWf4xvIua3T0xZPKdmzUuVnpn9oEyTQ2.jpg" },
    { name: "Mushrooms", price: 25.00, image: "https://c4.wallpaperflare.com/wallpaper/809/309/233/mushrooms-vegetables-herbs-wallpaper-preview.jpg" },
    { name: "Sweet Potato", price: 11.50, image: "https://media.istockphoto.com/id/104091897/photo/sweet-potatoes.jpg?s=612x612&w=0&k=20&c=5h4dp1TqijcYhqzEyfuGHpLBmDW7HJiIkFj5cxjT-PY=" },
    { name: "Lemon", price: 4.50, image: "https://w0.peakpx.com/wallpaper/12/695/HD-wallpaper-lemons-lleaf-green-lamaie-fruit-yellow-lemon.jpg" },
    { name: "Lime", price: 4.00, image: "https://www.bivano.com/fileadmin/images/bivano/limette-gross.jpg" },
    { name: "Orange", price: 7.50, image: "https://images8.alphacoders.com/407/407970.jpg" },
    { name: "Apple", price: 10.50, image: "https://images5.alphacoders.com/408/408046.jpg" },
    { name: "Banana", price: 5.50, image: "https://c1.wallpaperflare.com/preview/784/399/607/banana-minimum-fruit-tropical.jpg" },
    { name: "Grapes", price: 25.00, image: "https://wallpaperswide.com/download/fresh_green_grapes-wallpaper-3840x2160.jpg" },
    { name: "Strawberry", price: 15.00, image: "https://images8.alphacoders.com/407/407638.jpg" },
    { name: "Blueberry", price: 28.00, image: "https://images4.alphacoders.com/651/651286.jpg" },
    { name: "Raspberry", price: 29.00, image: "https://images6.alphacoders.com/716/716039.jpg" },
    { name: "Blackberry", price: 27.00, image: "https://images3.alphacoders.com/117/1171993.jpg" },
    { name: "Cherry", price: 35.00, image: "https://wallpapercave.com/wp/wp12786196.jpg" },
    { name: "Watermelon", price: 30.00, image: "https://thumbs.dreamstime.com/b/watermelon-whole-half-white-background-34060792.jpg" },
    { name: "Cantaloupe", price: 22.00, image: "https://c4.wallpaperflare.com/wallpaper/912/705/307/melon-cut-ripe-leaves-wallpaper-preview.jpg" },
    { name: "Pineapple", price: 19.00, image: "https://thumbs.dreamstime.com/b/pineapple-slices-isolated-white-30985039.jpg" },
    { name: "Mango", price: 18.00, image: "https://t4.ftcdn.net/jpg/00/99/07/25/360_F_99072593_6rdXXrxVEz7pSItOhfCB6y4oKDANeQLa.jpg" },
    { name: "Kiwi", price: 14.50, image: "https://media.istockphoto.com/id/834807852/photo/whole-kiwi-fruit-and-half-kiwi-fruit-on-white.jpg?s=612x612&w=0&k=20&c=zliUVnZlYPcOxEDYef7PMmOEEODFr8FUkTYqqFVaRG8=" },
    { name: "Peach", price: 11.00, image: "https://images5.alphacoders.com/433/433126.jpg" },
    { name: "Plum", price: 10.00, image: "https://media.istockphoto.com/id/687478414/photo/red-cherry-plum-with-green-leaves-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=vje7nFHGnWl-cHDA8wP_UZHryRT5LkAFwn7_8qKtiyc=" },
    { name: "Apricot", price: 13.00, image: "https://w0.peakpx.com/wallpaper/510/11/HD-wallpaper-apricots-orange-food-sweet-dessert-leaf-fruit-green-apricot-white.jpg" },
    { name: "Nectarine", price: 12.50, image: "https://t3.ftcdn.net/jpg/00/62/58/38/360_F_62583813_DG2RVz0Ppp8MO1S9ZkdTWLvpfr5lDjrG.jpg" },
    { name: "Fig", price: 26.00, image: "https://c4.wallpaperflare.com/wallpaper/883/33/153/white-background-fruit-figs-figs-wallpaper-preview.jpg" },
    { name: "Pomegranate", price: 23.00, image: "https://i.pinimg.com/736x/b9/31/3b/b9313bdb9d1ac7154916093ab092bac7.jpg" },
    { name: "Avocado", price: 8.50, image: "https://media.istockphoto.com/id/157070012/photo/avocado-isolated-on-a-white-background.jpg?s=612x612&w=0&k=20&c=mVjHoixEUq__rrB1F3qjMKcchSIniBBwIpS7wlOdiWc=" },
    { name: "Coconut", price: 19.50, image: "https://img.freepik.com/premium-photo/coconut-high-quality-4k-hdr_889056-35967.jpg" },
    { name: "Artichoke", price: 17.50, image: "https://media.istockphoto.com/id/177555650/photo/artichoke.jpg?s=612x612&w=0&k=20&c=z7B19j0w4LlgKvPLsAKa38zds1BOw6TKtO21p7tKIGk=" },
    { name: "Beetroot", price: 9.20, image: "https://media.istockphoto.com/id/164066366/photo/whole-beetroot-next-to-one-cut-in-half-on-a-white-background.jpg?s=612x612&w=0&k=20&c=-rRDO0iZNrntlDaSfu9JEQ85BseVfk3kyS1ffAfR6FM=" },
    { name: "Celery", price: 7.80, image: "https://media.istockphoto.com/id/492464736/photo/fresh-celery-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=ezU7mfSslZFyzZV2yngLsaCAYOkexCMRyjdGJqyFwnA=" },
    { name: "Leek", price: 11.20, image: "https://media.istockphoto.com/id/528293198/photo/fresh-leek.jpg?s=612x612&w=0&k=20&c=EvcB9M2rH77ZNWJLm8F5ePwBK_tW_S3-ezZKlhW3xAo=" },
    { name: "Parsnip", price: 8.90, image: "https://t4.ftcdn.net/jpg/15/57/59/43/360_F_1557594368_EikkXswS9625VIdpszERYTixIpdclVFU.jpg" },
    { name: "Radish", price: 6.70, image: "https://media.istockphoto.com/id/158690297/photo/daikon-radishes-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=k_KVuE_UbE-shIiG2z2xY8Fu7BqKy_bk4D9NfZdrTfM=" },
    { name: "Turnip", price: 9.80, image: "https://wallpapers.com/images/hd/root-vegetable-turnips-f3no4jbodla5yetm.jpg" },
    { name: "Okra", price: 15.50, image: "https://www.shutterstock.com/shutterstock/videos/1106155151/thumb/1.jpg?ip=x480" },
  ];

  const dealProducts = [
    { name: "Mini Strawberry", price: 15.00, image: "https://i.pinimg.com/736x/3f/84/20/3f84208fd9e81271f333ec6f145750f8.jpg", oldPrice: 20.00 },
    { name: "Fresh Mango", price: 18.00, image: "https://media.istockphoto.com/id/168370138/photo/mango.jpg?s=612x612&w=0&k=20&c=ENq2BrUV8dNH2rth_ZYBBtS9RWDwCbI25SfulxirmnQ=", oldPrice: 25.00 },
    { name: "Avocado", price: 8.50, image: "https://media.istockphoto.com/id/183338365/photo/avocados-with-pit.jpg?s=612x612&w=0&k=20&c=PVhc7OwhNQIYhlBRGI-KZO_pXZ6rWR8IfJ1GhihWtnE=", oldPrice: 10.00 },
    { name: "Kiwi", price: 14.50, image: "https://wallpapers.com/images/hd/kiwi-1920-x-1200-background-shz75w144eileg18.jpg", oldPrice: 18.00 },
    { name: "Onion", price: 7.00, image: "https://media.istockphoto.com/id/499146870/photo/red-onions.jpg?s=612x612&w=0&k=20&c=OaZUynAtxIJyPaSgAsAGWwAbpTs_EfKF5zT_UvBDpbY=", oldPrice: 9.00 },
    { name: "Tomato", price: 8.00, image: "https://t3.ftcdn.net/jpg/00/34/61/76/360_F_34617669_p9r4GrR83TBEXCZrRny6AaigqPUEPFp5.jpg", oldPrice: 10.00 },
    { name: "Apple", price: 9.00, image: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg", oldPrice: 12.00 },
    { name: "Bell Pepper", price: 16.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1NGOJ_xGBIeaJTRDgPaEeRnHi_QWrleOQtSmKb2u0fzBQlEbGl__BUa0F1S7s_y-MMb0&usqp=CAU", oldPrice: 20.00 },
    { name: "Banana", price: 4.50, image: "https://rare-gallery.com/uploads/posts/860109-Bananas-Closeup-White-background-Two.jpg", oldPrice: 6.00 },
    { name: "Grapes", price: 22.00, image: "https://cpimg.tistatic.com/7617644/b/4/fresh-green-grapes.jpg", oldPrice: 28.00 },
    { name: "Spinach", price: 9.00, image: "https://media.istockphoto.com/id/1006196472/photo/bunch-of-spinach-leaves-on-isolated-white-background.jpg?s=612x612&w=0&k=20&c=OAIswtUC1aMNDwtMEFIaZv6fSIftsoAV-cgJZSGLJ7A=", oldPrice: 11.00 },
  ];

  const addToCart = (name, price) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.name === name);
      if (existingItem) {
        return prev.map(item =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const product = allProducts.find(p => p.name === name) || dealProducts.find(p => p.name === name);
      return [...prev, { ...product, name, price, quantity: 1 }];
    });
  };

  const updateCartQuantity = (name, action) => {
    setCart(prev => {
      const item = prev.find(item => item.name === name);
      if (action === 'increase') {
        return prev.map(item =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else if (action === 'decrease' && item.quantity > 1) {
        return prev.map(item =>
          item.name === name ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev;
    });
  };

  const removeFromCart = (name) => {
    setCart(prev => prev.filter(item => item.name !== name));
  };

  const toggleFavorite = (name) => {
    const product = allProducts.find(p => p.name === name) || dealProducts.find(p => p.name === name);
    setFavorites(prev => {
      const existingFav = prev.find(item => item.name === name);
      if (existingFav) {
        return prev.filter(item => item.name !== name);
      }
      return [...prev, { ...product }];
    });
  };

  const removeFromFavorites = (name) => {
    setFavorites(prev => prev.filter(item => item.name !== name));
  };

  const showProductModal = (name, price, image) => {
    setModalProduct({ name, price, image });
  };

  const closeModal = () => {
    setModalProduct(null);
  };

  const handleEditProfile = (e) => {
    e.preventDefault();
    const newName = e.target.elements.name.value;
    const newEmail = e.target.elements.email.value;
    setUserProfile(prev => ({ ...prev, name: newName, email: newEmail }));
    setIsEditingProfile(false);
  };

  const logout = () => {
    setUserProfile(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowAllProducts(true);
  };
  
  const handleViewAllClick = () => {
    setShowAllProducts(true);
  };

  const scrollDeals = (direction) => {
    if (dealSliderRef.current) {
      const scrollAmount = 250; 
      dealSliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const productsToDisplay = showAllProducts || searchTerm.length > 0 ? filteredProducts : filteredProducts.slice(0, 25);
  
  const ProductCard = ({ product, isDeal = false }) => (
    <div className={`product-card bg-white rounded-2xl shadow-md p-4 text-center product-card-hover transition-transform duration-300 ${isDeal ? 'slider-card w-48 mx-3' : ''}`}>
      <img src={product.image} alt={product.name} className="w-full h-auto rounded-lg mb-4 cursor-pointer product-image" onClick={() => showProductModal(product.name, product.price, product.image)} />
      <div className="product-card-content">
        <div className="flex justify-between items-center">
          <h4 className="product-name font-medium text-gray-800 cursor-pointer product-name-click" onClick={() => showProductModal(product.name, product.price, product.image)}>{product.name}</h4>
          <button className={`favorite-btn ${favorites.some(item => item.name === product.name) ? 'text-red-500' : 'text-gray-400'} hover:text-red-500`} onClick={() => toggleFavorite(product.name)}>
            <i className="fas fa-heart"></i>
          </button>
        </div>
        {isDeal && product.oldPrice && <p className="text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</p>}
        <p className="product-price text-lg font-bold text-green-600 mt-2">${product.price.toFixed(2)}</p>
      </div>
      <button className="add-to-cart bg-green-600 text-white w-full py-2 mt-3 rounded-full text-sm font-medium hover:bg-green-700 transition-colors" onClick={() => addToCart(product.name, product.price)}>
        Add to Cart
      </button>
    </div>
  );

  const CartItem = ({ item }) => (
    <div className="flex items-center space-x-4 bg-gray-50 p-3 rounded-lg">
      <div className="flex-1">
        <p className="font-medium text-gray-800">{item.name}</p>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)} x {item.quantity}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-1 rounded-full bg-gray-200 hover:bg-gray-300" onClick={() => updateCartQuantity(item.name, 'decrease')}>
          <i className="fas fa-minus text-xs"></i>
        </button>
        <span className="text-sm font-semibold">{item.quantity}</span>
        <button className="p-1 rounded-full bg-gray-200 hover:bg-gray-300" onClick={() => updateCartQuantity(item.name, 'increase')}>
          <i className="fas fa-plus text-xs"></i>
        </button>
        <button className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500" onClick={() => removeFromCart(item.name)}>
          <i className="fas fa-trash-alt text-xs"></i>
        </button>
      </div>
    </div>
  );

  const FavoriteItem = ({ item }) => (
    <div className="flex items-center space-x-4 bg-gray-50 p-3 rounded-lg">
      <div className="flex-1">
        <p className="font-medium text-gray-800">{item.name}</p>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-1 rounded-full bg-green-100 hover:bg-green-200 text-green-500" onClick={() => addToCart(item.name, item.price)}>
          <i className="fas fa-shopping-cart text-xs"></i>
        </button>
        <button className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500" onClick={() => removeFromFavorites(item.name)}>
          <i className="fas fa-trash-alt text-xs"></i>
        </button>
      </div>
    </div>
  );

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalFavoriteItems = favorites.length;

  useEffect(() => {
    if (isProfileOpen && !userProfile) {
      setIsEditingProfile(true);
    }
  }, [isProfileOpen, userProfile]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <div className="antialiased">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold flex items-center text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            Veggie Store
          </a>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">Home</a>
            <a href="#products-section" className="text-gray-600 hover:text-green-600 transition-colors">Products</a>
            <a href="https://www.amitpandey.site/" className="text-gray-600 hover:text-green-600 transition-colors flex items-center">
              <i className="fas fa-question-circle mr-1"></i>
              Help
            </a>
          </nav>
          <div className="flex items-center space-x-4 relative">
            <div className={`search-container ${isSearchOpen ? 'flex' : 'hidden'} md:flex items-center rounded-full bg-gray-100 px-3 ${isSearchOpen ? 'absolute left-0 right-0 top-16 z-50' : ''} md:static md:top-auto md:left-auto md:right-auto`}>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent outline-none text-sm py-1 pr-2"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <button className="text-gray-500 hover:text-gray-700 focus:outline-none" onClick={() => { setSearchTerm(''); setShowAllProducts(false); }}>
                <i className="fas fa-times text-xs"></i>
              </button>
            </div>
            <button className="md:hidden bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <i className="fas fa-search text-gray-600"></i>
            </button>
            <div className="relative">
              <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setIsFavoritesOpen(!isFavoritesOpen)}>
                <i className="fas fa-heart text-gray-600"></i>
              </button>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">{totalFavoriteItems}</span>
            </div>
            <div className="relative">
              <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setIsCartOpen(!isCartOpen)}>
                <i className="fas fa-shopping-cart text-gray-600"></i>
              </button>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">{totalCartItems}</span>
            </div>
            <button className="hidden md:block bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setIsProfileOpen(!isProfileOpen)}>
              <i className="fas fa-user text-gray-600"></i>
            </button>
            <button className="md:hidden p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <i className="fas fa-bars text-gray-600"></i>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-y-0 right-0 w-64 bg-white z-40 shadow-xl p-4 md:hidden transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end mb-4">
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>
        <nav className="flex flex-col space-y-4">
          <a href="#" className="text-gray-800 hover:text-green-600 font-medium transition-colors">Home</a>
          <a href="#products-section" className="text-gray-800 hover:text-green-600 font-medium transition-colors">Products</a>
          <a href="https://www.amitpandey.site/" className="text-gray-800 hover:text-green-600 font-medium transition-colors flex items-center">
            <i className="fas fa-question-circle mr-1"></i>
            Help
          </a>
          <button onClick={() => { setIsProfileOpen(true); setIsMobileMenuOpen(false); }} className="text-gray-800 hover:text-green-600 font-medium transition-colors flex items-center">
            <i className="fas fa-user mr-1"></i>
            Profile
          </button>
        </nav>
      </div>

      <div className={`fixed inset-y-0 right-0 w-80 bg-white z-40 shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Your Cart</h3>
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" onClick={() => setIsCartOpen(false)}>
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>
        <div className="space-y-4">
          {cart.map(item => <CartItem key={item.name} item={item} />)}
        </div>
        <div className="mt-6 border-t pt-4">
          <div className="flex justify-between items-center font-bold text-lg text-gray-800">
            <span>Total:</span>
            <span>${totalCartPrice.toFixed(2)}</span>
          </div>
          <button className="bg-green-600 text-white w-full py-3 mt-4 rounded-full font-bold hover:bg-green-700 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>

      <div className={`fixed inset-y-0 right-0 w-80 bg-white z-40 shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ${isProfileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Profile</h3>
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" onClick={() => setIsProfileOpen(false)}>
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>
        <form onSubmit={handleEditProfile} className="space-y-4">
          {!userProfile || isEditingProfile ? (
            <>
              <img src={userProfile?.dp || 'https://via.placeholder.com/150'} alt="DP" className="w-24 h-24 rounded-full mx-auto mb-4" />
              <input name="name" defaultValue={userProfile?.name || ''} type="text" placeholder="Name" className="w-full p-2 border rounded mb-2" required />
              <input name="email" defaultValue={userProfile?.email || ''} type="email" placeholder="Email" className="w-full p-2 border rounded mb-2" required />
              <button type="submit" className="bg-green-600 text-white w-full py-2 rounded-full hover:bg-green-700 transition-colors">
                Save
              </button>
            </>
          ) : (
            <>
              <img src={userProfile.dp} alt="DP" className="w-24 h-24 rounded-full mx-auto mb-4" />
              <p className="text-center font-bold">{userProfile.name}</p>
              <p className="text-center text-gray-500">{userProfile.email}</p>
              <button type="button" className="bg-blue-500 text-white w-full py-2 rounded-full font-bold hover:bg-blue-700 transition-colors" onClick={() => setIsEditingProfile(true)}>
                Edit Profile
              </button>
              <button type="button" className="bg-red-500 text-white w-full py-2 mt-2 rounded-full font-bold hover:bg-red-700 transition-colors" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </form>
      </div>

      <div className={`fixed inset-y-0 right-0 w-80 bg-white z-40 shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ${isFavoritesOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Favorites</h3>
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" onClick={() => setIsFavoritesOpen(false)}>
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>
        <div className="space-y-4">
          {favorites.length > 0 ? (
            favorites.map(item => <FavoriteItem key={item.name} item={item} />)
          ) : (
            <div className="text-center text-gray-500">
              <p>No favorites added yet.</p>
            </div>
          )}
        </div>
      </div>

      {modalProduct && (
        <div id="product-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div id="product-modal-content" className="bg-white p-6 rounded-lg max-w-md w-full">
            <span className="text-2xl cursor-pointer float-right" onClick={closeModal}>&times;</span>
            <div id="modal-body">
              <img src={modalProduct.image} alt={modalProduct.name} className="w-full h-auto rounded-lg mb-4" />
              <h2 className="text-2xl font-bold">{modalProduct.name}</h2>
              <p className="text-lg text-green-600">${modalProduct.price.toFixed(2)}</p>
              <button
                className="bg-green-600 text-white w-full py-2 mt-3 rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
                onClick={() => { addToCart(modalProduct.name, modalProduct.price); closeModal(); }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <div className="bg-white rounded-2xl shadow-md p-6 lg:p-12 flex flex-col md:flex-row items-center justify-between">
            <div className="flex-1 mb-6 md:mb-0">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
                Dry Fruits<br />
                <span className="text-green-600">Up to 75% OFF</span>
              </h2>
              <p className="text-gray-500 mb-6 max-w-md">Healthy food, healthy life. Fresh from the farm, straight to your table.</p>
             <a href="#products-section">
              <button className="bg-green-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
                Explore Now 
              </button> 
             </a>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <img src="https://media.istockphoto.com/id/540107022/photo/vegetables-and-fruits.jpg?s=612x612&w=0&k=20&c=U2mF77zJS0TfsTpHkS-2bZUOIueo4GoIoM04ZHNgASg=" alt="Hero Image" className="rounded-xl shadow-lg" />
            </div>
          </div>
        </section>
        
        <hr />

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold text-gray-800">Deal of the Week</h3>
          </div>
          <div className="relative">
            <div ref={dealSliderRef} id="deal-slider" className="flex overflow-x-scroll whitespace-nowrap scroll-smooth space-x-6">
              {dealProducts.map(product => <ProductCard key={product.name} product={product} isDeal={true} />)}
            </div>
            <button className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors focus:outline-none" onClick={() => scrollDeals('left')}>
              <i className="fas fa-chevron-left text-gray-600"></i>
            </button>
            <button className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors focus:outline-none" onClick={() => scrollDeals('right')}>
              <i className="fas fa-chevron-right text-gray-600"></i>
            </button>
          </div>
        </section>

        <hr />

        <section id="products-section" className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold text-gray-800">All Products</h3>
            {!showAllProducts && (
              <a href="#" className="text-green-600 font-medium flex items-center" onClick={(e) => { e.preventDefault(); handleViewAllClick(); }}>
                View All
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            )}
          </div>
          <div id="products-container" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {productsToDisplay.map(product => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-search-minus text-6xl text-gray-400 mb-4"></i>
              <h4 className="text-2xl font-bold text-gray-700 mb-2">Product Not Found</h4>
              <p className="text-gray-500">We couldn't find any products matching your search. Please try searching for something else or browse our full selection below.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-white shadow-inner rounded-t-2xl py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>&copy; 1991 Veggie Store. All rights reserved.</p>
          <hr />
          <p>&copy; @Amit Pandey.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;