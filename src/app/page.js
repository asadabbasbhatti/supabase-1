"use client";
import { useEffect, useState } from "react";
import styles from "./page.module.css";
import { supabase } from "./supabaseClient";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data, error } = await supabase.from("fahad").select("*");

        if (error) {
          console.error("❌ Supabase error:", error.message, error);
        } else {
          console.log("✅ Data fetched:", data);
          setProducts(data || []);
        }
      } catch (err) {
        console.error("❌ Unexpected error:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <main className={styles.main}>
      <h2>Fetched Items</h2>
      <ul>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((fahad) => (
            <li key={fahad.id}>
              {fahad.name} — {fahad.price}
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
