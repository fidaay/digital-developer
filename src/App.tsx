import React from 'react';
import { Bounce, ToastContainer, toast } from 'react-toastify';

import stormTrooperHelmet from '@digital-developer/assets/img/storm-trooper-helmet-s.webp';
import yeezy from '@digital-developer/assets/img/yeezy.webp';

import ProductCard from '@digital-developer/components/Cards/ProductCard';
import ShoppingCart from '@digital-developer/components/ShoppingCart';

import useAppStore, { type CartItem } from './stores/app.store';

import styles from './App.module.css';

const App: React.FC = () => {
  const { addToCart } = useAppStore();

  const handleAddToCart = (item: CartItem) => {
    toast.success(
      `${item.name} (${item.size}) exitosamente agregado al carrito`,
      {
        position: 'bottom-center',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        transition: Bounce,
        rtl: false,
        icon: <span className='text-lg'>💾</span>,
        style: {
          minWidth: 'fit-content',
          padding: '12px 24px',
        },
      }
    );

    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      size: item.size,
    });
  };

  return (
    <div className={styles.container}>
      <ToastContainer />

      <div className='flex flex-col relative w-full h-screen'>
        <div className='flex flex-col justify-center items-center w-full'>
          <h1 className={styles.title}>Digital Developer</h1>
        </div>

        <div className={styles.shoppingCartContainer}>
          <ShoppingCart />
        </div>

        <div className={styles.productsContainer}>
          <ProductCard
            leftLetters='Digital Developer'
            title='Casco Stormtrooper'
            price={1390.0}
            image={stormTrooperHelmet}
            leftBackgroundColor='red'
            imgSize='medium'
            addToCart={handleAddToCart}
            reflection='right'
          />
          <ProductCard
            leftLetters=''
            title={`Yeezy Boost`}
            price={1478.4}
            image={yeezy}
            leftBackgroundColor='white'
            imgSize='large'
            addToCart={handleAddToCart}
            reflection='right'
          />
        </div>
      </div>
    </div>
  );
};

export default App;
