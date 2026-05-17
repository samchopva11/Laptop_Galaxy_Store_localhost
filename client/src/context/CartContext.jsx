import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { user } = useContext(AuthContext); // Get information current user

  //Dùng useEffect để load giỏ hàng. Nếu đã Login thì lấy trên DB, chưa Login thì lấy ở LocalStorage.
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        try {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          const { data } = await axios.get('http:/laptopgalaxystore.vercel.app/api/carts', config);

          //Gộp giỏ hàng hiện tại ở Local vào DB
          const localCart = JSON.parse(localStorage.getItem('cartItems')) || [];
          if (localCart.length > 0) {
            let mergedCart = [...data];
            localCart.forEach(localItem => {
              const exists = mergedCart.find(item => item.product === localItem.product);
              if (exists) {
                exists.qty += localItem.qty;
              } else {
                mergedCart.push(localItem);
              }
            });
            setCartItems(mergedCart);
            saveCart(mergedCart);
            localStorage.removeItem('cartItems');
          } else {
            setCartItems(data);
          }
        } catch (error) {
          console.error("Lỗi tải giỏ hàng: ", error);
        }
      } else {
        const savedCart = localStorage.getItem('cartItems');
        if (savedCart) {
          setCartItems(JSON.parse(savedCart))
        } else {
          setCartItems([]);
        }
      }
    };
    loadCart();
  }, [user] //Chạy lại mỗi khi user login/logout

  );
  // Hàm trung gian để lưu giỏ hàng (sẽ gọi API nếu có user, hoặc lưu LocalStorage nếu là guest)
  const saveCart = async (updatedItems) => {
    if (user) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // SỬA: Dùng URL deployment
        await axios.put('http://laptopgalaxystore.vercel.app/api/carts', { cartItems: updatedItems }, config);
      } catch (error) {
        console.error("Lỗi đồng bộ giỏ hàng:", error);
      }
    } else {
      localStorage.setItem('cartItems', JSON.stringify(updatedItems));
    }
  };

  // Hàm thêm sản phẩm vào giỏ hàng
  const addToCart = (product, qty = 1) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.product === product._id);
      let updated;
      if (exists) {
        updated = prev.map(item =>
          item.product === product._id ? { ...item, qty: item.qty + qty } : item
        );
      } else {
        updated = [...prev, {
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          qty: qty
        }];
      }
      saveCart(updated); // Gọi hàm saveCart mới
      return updated;
    });
  };
  // Hàm cập nhật số lượng sản phẩm trong giỏ hàng
  const updateCartQty = (id, qty) => {
    setCartItems(prev => {
      const updated = prev.map(item =>
        item.product === id ? { ...item, qty: Math.max(1, qty) } : item
      );
      saveCart(updated); // Gọi hàm saveCart mới
      return updated;
    });
  };
  // Hàm xóa sản phẩm khỏi giỏ hàng
  const removeFromCart = (id) => {
    setCartItems(prev => {
      const updated = prev.filter(item => item.product !== id);
      saveCart(updated); // Gọi hàm saveCart mới
      return updated;
    });
  };
  // Hàm xóa toàn bộ giỏ hàng
  const clearCart = () => {
    setCartItems([]);
    saveCart([]); // Gọi hàm saveCart mới
    localStorage.removeItem('cartItems');
  };
  // Export toàn bộ Context
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateCartQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
