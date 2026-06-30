"use client";

import Link from "next/link";
import { Home, AlertTriangle } from "lucide-react";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconWrapper}>
          <AlertTriangle size={36} className={styles.icon} />
        </div>
        
        <h1 className={styles.errorCode}>404</h1>
        
        <div className={styles.textContainer}>
          <h2 className={styles.titleES}>Página no encontrada</h2>
          <p className={styles.descES}>
            El recurso al que intentas acceder no existe o fue movido de dirección.
          </p>
          
          <div className={styles.divider}></div>
          
          <h2 className={styles.titleEN}>Page Not Found</h2>
          <p className={styles.descEN}>
            The link you followed may be broken, or the page may have been removed.
          </p>
        </div>

        <Link href="/" className={styles.homeBtn}>
          <Home size={16} /> Volver al Inicio / Return Home
        </Link>
      </div>
    </div>
  );
}
