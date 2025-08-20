import React, { useState } from 'react';

import type { CartItem } from '@digital-developer/stores/app.store';

import { QTZFormatter } from '@digital-developer/utils';

import styles from './ProductCard.module.css';

interface ProductCardProps {
  leftLetters: string;
  title: string;
  price: number;
  image: string;
  leftBackgroundColor: 'red' | 'white';
  imgSize: 'medium' | 'large';
  addToCart: (item: CartItem) => void;
  reflection: 'below' | 'right';
}

const ProductCard: React.FC<ProductCardProps> = ({
  leftLetters,
  title,
  price,
  image,
  leftBackgroundColor,
  imgSize,
  addToCart,
  reflection,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('M');

  const sizes = ['S', 'M', 'L', 'XL'];

  const handleSizeClick = (size: string) => {
    setSelectedSize(size);
  };

  const getLeftBackgroundColorStyle = () => {
    if (leftBackgroundColor === 'red') {
      return '#c3363f';
    }

    if (leftBackgroundColor === 'white') {
      return 'white';
    }

    return '#c3363f';
  };

  const getImgSizeStyle = () => {
    if (imgSize === 'medium') {
      return '200px';
    }

    if (imgSize === 'large') {
      return '300px';
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.leftContainer}>
        <div
          style={{
            backgroundColor: getLeftBackgroundColorStyle(),
          }}
          className={styles.letters}
        >
          <span className={styles.lettersText}>{leftLetters}</span>
        </div>
      </div>

      <div className={styles.container}>
        <div
          style={{
            width: getImgSizeStyle(),
            marginLeft: imgSize === 'large' ? '-184px' : '',
          }}
          className={styles.imgContainer}
        >
          <img
            src={image}
            alt='Stormtrooper Helmet'
            style={{
              width: getImgSizeStyle(),
              height: getImgSizeStyle(),
              WebkitBoxReflect: `${reflection} -150px linear-gradient(transparent, rgba(195, 54, 63, 0.1))`,
            }}
            className={styles.img}
          />
        </div>

        <div className={styles.wrapper}>
          <div className={styles.header}>
            <span className={styles.title}>{title}</span>
            <span className={styles.price}>{QTZFormatter(price)}</span>
          </div>

          <div className={styles.content}>
            <span className={styles.size}>
              <span className={styles.sizeTitle}>Talla</span>

              <div className='flex flex-row gap-2 mt-4'>
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`${styles.sizeButton} ${
                      selectedSize === size ? styles.selected : ''
                    }`}
                    onClick={() => handleSizeClick(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </span>

            <div className='flex flex-row justify-start'>
              <button
                className={styles.addToCartButton}
                onClick={() =>
                  addToCart({
                    id: Math.random(),
                    name: title,
                    price: Number(price),
                    quantity: 1,
                    size: selectedSize,
                  })
                }
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
