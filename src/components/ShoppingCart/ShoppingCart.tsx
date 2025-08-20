import { useRef, useState } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import { shallow } from 'zustand/shallow';

import { ShoppingCartIcon, XMarkIcon } from '@heroicons/react/24/outline';

import { QTZFormatter } from '@digital-developer/utils';
import useAppStore from '@digital-developer/stores/app.store';

import styles from './ShoppingCart.module.css';

const ShoppingCart = () => {
  const { cart, removeItemFromCart } = useAppStore(
    (state) => ({
      cart: state.cart,
      removeItemFromCart: state.removeItemFromCart,
    }),
    shallow
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleRemove = (itemId: number) => {
    removeItemFromCart(itemId);
  };

  const handleOutsideClick = (event: MouseEvent) => {
    if (menuRef.current?.contains(event.target as Node)) {
      return;
    }

    setIsMenuOpen(false);
  };

  return (
    <div className={styles.container}>
      <button ref={menuRef} className={styles.wrapper} onClick={handleClick}>
        <div className='relative'>
          <span className='bg-red-500 rounded-full absolute top-[-12px] right-[-12px] text-white text-sm font-bold w-7 h-7 flex justify-center items-center'>
            {cart.items.length}
          </span>
        </div>

        <ShoppingCartIcon className='w-10 h-10 text-zinc-700' />
      </button>

      {isMenuOpen && (
        <OutsideClickHandler
          onOutsideClick={(event: MouseEvent) => {
            handleOutsideClick(event);
          }}
        >
          <div className={styles.menu}>
            {cart.items.length > 0 ? (
              <ul className={styles.cartList}>
                {cart.items.map((item) => (
                  <li key={item.id} className={styles.cartItem}>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>
                        {item.name} ({item.size})
                      </span>
                      <span> - </span>
                      <span className={styles.itemPrice}>
                        {QTZFormatter(item.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className={styles.removeButton}
                    >
                      <XMarkIcon className='w-4 h-4 text-white' />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.emptyMessage}>Tu carrito está vacío.</p>
            )}
          </div>
        </OutsideClickHandler>
      )}
    </div>
  );
};

export default ShoppingCart;
