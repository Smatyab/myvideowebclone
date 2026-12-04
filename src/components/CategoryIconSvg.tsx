import React from 'react';
import { CategoryId } from '../utils/invitationData';

interface CategoryIconSvgProps {
  categoryId: CategoryId;
  className?: string;
}

export const CategoryIconSvg: React.FC<CategoryIconSvgProps> = ({
  categoryId,
  className = 'w-7 h-7',
}) => {
  switch (categoryId) {
    case 'wedding':
      // Bride & Groom under ceremonial arch with heart
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 5.5C19.2 4.1 21.3 4.2 22.1 5.7C22.8 7 21.8 8.7 18 11.2C14.2 8.7 13.2 7 13.9 5.7C14.7 4.2 16.8 4.1 18 5.5Z"
            fill="currentColor"
          />
          <circle cx="13" cy="14.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="23" cy="15" r="2.4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M20.5 13.5C21.8 11.8 24.5 11.8 25.8 13.8C26.5 15 26.8 17.2 26.8 19"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M8.8 28.5V22.2C8.8 19.9 10.6 18.4 13 18.4C15.4 18.4 17.2 19.9 17.2 22.2V28.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18.6 28.5L20 20.6C20.3 19.3 21.5 18.5 23 18.5C24.5 18.5 25.7 19.3 26 20.6L27.6 28.5H18.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'engagement':
      // Two interlocking diamond rings
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="14.5" cy="21" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="21.5" cy="21" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12.2 12.2L14.5 9.5L16.8 12.2L14.5 14.5L12.2 12.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 12.5L21.5 10.2L23.5 12.5L21.5 14.5L19.5 12.5Z"
            fill="currentColor"
          />
          <path
            d="M18 6.5V8.2M10 9.5L11.2 10.5M26 9.5L24.8 10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'baby-shower':
      // Pair of cute baby booties
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 13.5C9.5 12.1 10.6 11 12 11H15C16.4 11 17.5 12.1 17.5 13.5V19C17.5 21.8 15.3 24 12.5 24H10.5C8.8 24 7.5 22.7 7.5 21C7.5 19.5 8.6 18.2 9.5 17.8V13.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M19.5 14.5C19.5 13.1 20.6 12 22 12H25C26.4 12 27.5 13.1 27.5 14.5V19.5C27.5 22.5 29 24.5 25.5 25H21.5C19.8 25 18.5 23.7 18.5 22V14.5H19.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="12.5" cy="18" r="1.3" fill="currentColor" />
          <circle cx="23.5" cy="19" r="1.3" fill="currentColor" />
        </svg>
      );

    case 'naming-ceremony':
      // Swaddled baby with gentle halo smile
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="12.5" r="4.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M16.5 12.5C16.8 13.2 17.4 13.5 18 13.5C18.6 13.5 19.2 13.2 19.5 12.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12.5 18.5C12.5 16.5 14.8 15.8 18 15.8C21.2 15.8 23.5 16.5 23.5 18.5C23.5 23.5 21.2 28.5 18 28.5C14.8 28.5 12.5 23.5 12.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M13.5 20.5L22 24.5M22.5 20.5L14 24.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'thread-ceremony':
      // Seated Vedic initiate with sacred Janeu thread
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="11.5" r="3.4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M19.5 8.4C21.2 7.5 22.8 8 23.2 9.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M13 24.5V18.2C13 16.4 14.5 15 16.3 15H19.7C21.5 15 23 16.4 23 18.2V24.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M14.5 15.5L21.5 23.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M10.5 26.8H25.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'mundan-ceremony':
      // Baby with traditional topknot tuft & lotus leaf
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="17.5" r="6.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M18 11C18 8.5 20.2 7 22.2 8.2C21 9.5 20.2 10.5 18 11Z"
            fill="currentColor"
          />
          <circle cx="15.8" cy="16.8" r="0.9" fill="currentColor" />
          <circle cx="20.2" cy="16.8" r="0.9" fill="currentColor" />
          <path
            d="M16.2 19.8C16.8 20.7 19.2 20.7 19.8 19.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M12.5 26.8C14.2 25.2 21.8 25.2 23.5 26.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'pooja':
      // Auspicious Kalash with coconut & mango leaves
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 7.5C19.8 7.5 21.2 9.2 21.2 11.2C21.2 12.8 19.8 14 18 14C16.2 14 14.8 12.8 14.8 11.2C14.8 9.2 16.2 7.5 18 7.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M14.5 13.5C12 12 10.2 13.5 10.5 15.8C12.5 15.5 14 14.8 14.5 13.5ZM21.5 13.5C24 12 25.8 13.5 25.5 15.8C23.5 15.5 22 14.8 21.5 13.5Z"
            fill="currentColor"
          />
          <path
            d="M12.5 16.5H23.5L24.8 21.5C25.3 24.8 22.5 28 18 28C13.5 28 10.7 24.8 11.2 21.5L12.5 16.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M18 19.5V24.5M15.5 22H20.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'anniversary':
      // Couple embrace with sparkling heart crest
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 10.5C16 7.8 11.5 8.2 11.5 12.2C11.5 15.8 18 19.8 18 19.8C18 19.8 24.5 15.8 24.5 12.2C24.5 8.2 20 7.8 18 10.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 26.5C11.5 23.2 14.5 21.8 18 21.8C21.5 21.8 24.5 23.2 25.5 26.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="18" cy="6" r="1.2" fill="currentColor" />
          <circle cx="9" cy="11" r="1" fill="currentColor" />
          <circle cx="27" cy="11" r="1" fill="currentColor" />
        </svg>
      );

    case 'inauguration':
      // Ceremonial ribbon cutting with sparkle star
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 17.5C12.5 15.5 23.5 20.5 28.5 18.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="23.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="21.5" cy="23.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16.2 21.8L22.5 11.5M19.8 21.8L13.5 11.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M18 6.5V9M12 8.5L13.5 10M24 8.5L22.5 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'birthday':
      // Festive two-tier birthday cake with 3 lit candles
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect
            x="9.5"
            y="20"
            width="17"
            height="7.5"
            rx="1.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="12"
            y="14.5"
            width="12"
            height="5.5"
            rx="1.4"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M10 23.5C12 24.8 14 22.5 16 23.8C18 25 20 22.5 22 23.8C24 24.8 25.5 23.2 26 23.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M15 11.2V14.5M18 10.5V14.5M21 11.2V14.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="15" cy="9.2" r="1" fill="currentColor" />
          <circle cx="18" cy="8.5" r="1.1" fill="currentColor" />
          <circle cx="21" cy="9.2" r="1" fill="currentColor" />
        </svg>
      );

    case 'festival':
    default:
      // Traditional ornate Diya lamp with glowing flame
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 7.5C18 7.5 21.5 11.2 21.5 14C21.5 16 19.9 17.5 18 17.5C16.1 17.5 14.5 16 14.5 14C14.5 11.2 18 7.5 18 7.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 20.5H27.5C26.8 25.2 23 28 18 28C13 28 9.2 25.2 8.5 20.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 23.5C15.5 25 20.5 25 23.5 23.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
