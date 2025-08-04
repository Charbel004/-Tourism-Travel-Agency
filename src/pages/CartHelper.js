export const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart'));
    return cart ? cart : []; // Return empty array if cart is not found
  };
  
  export const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart)); // Save the updated cart to localStorage
  };