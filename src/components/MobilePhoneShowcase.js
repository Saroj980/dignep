"use client";
import React, { useEffect, useState } from "react";
import styles from "./MobilePhoneShowcase.module.css";

const PHONES = [
  {
    src: "/bright-mobile-upright.png",
    label: "FinTech & Analytics App",
    alt: "FinTech and Analytics Mobile App"
  },
  {
    src: "/bright-mobile-store.png",
    label: "E-Commerce Store App",
    alt: "E-Commerce Shopping Mobile App"
  },
  {
    src: "/bright-mobile-booking.png",
    label: "Booking & Service App",
    alt: "Appointment Booking Mobile App"
  }
];

export default function MobilePhoneShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % PHONES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const leftIdx = (active + PHONES.length - 1) % PHONES.length;
  const rightIdx = (active + 1) % PHONES.length;

  const slots = [
    { idx: leftIdx, cls: styles.phoneLeft },
    { idx: active, cls: styles.phoneCenter },
    { idx: rightIdx, cls: styles.phoneRight }
  ];

  return (
    <div className={styles.wrap}>
      <div className={styles.stage}>
        {slots.map(({ idx, cls }) => {
          const phone = PHONES[idx];
          return (
            <button
              key={phone.src}
              type="button"
              onClick={() => setActive(idx)}
              className={`${styles.phoneBtn} ${cls}`}
              aria-label={`View ${phone.label}`}
            >
              <img src={phone.src} alt={phone.alt} className={styles.phoneImg} />
            </button>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => setActive(leftIdx)}
          aria-label="Previous mobile app"
        >
          ←
        </button>
        <span className={styles.activeLabel}>{PHONES[active].label}</span>
        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => setActive(rightIdx)}
          aria-label="Next mobile app"
        >
          →
        </button>
      </div>
    </div>
  );
}

