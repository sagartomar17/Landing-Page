import { useRef } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import { Button } from "primereact/button";
import styles from "./Landing.module.css";

const RED = "#c0392b";

export default function Landing() {
  const op = useRef(null);

  const handleLogout = () => {
    console.log("Logged out");
  };

  return (
    <>
      <nav
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e0e0e0",
          padding: "0 32px",
          height: "76px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontSize: "28px",
              fontStyle: "italic",
              fontWeight: 700,
              color: "#2bb3c0",
              letterSpacing: "0.5px",
            }}
          >
            freyr
          </span>
          <span
            style={{
              fontSize: "9px",
              fontWeight: 600,
              color: "#6b7280",
              lineHeight: 1.3,
              letterSpacing: "0.3px",
            }}
          >
            GLOBAL REGULATORY
            <br />
            SOLUTIONS &amp; SERVICES
          </span>
          <i
            className="pi pi-home"
            style={{
              fontSize: "24px",
              color: RED,
              cursor: "pointer",
              marginLeft: "12px",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
          onClick={(e) => op.current.toggle(e)}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              backgroundColor: RED,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <i
              className="pi pi-user"
              style={{ fontSize: "16px", color: "#fff" }}
            />
          </div>
          <i
            className="pi pi-chevron-down"
            style={{ fontSize: "11px", color: RED }}
          />

          <OverlayPanel ref={op} style={{ width: "200px" }}>
            <div style={{ padding: "8px 8px 4px 8px" }}>
              <Button
                label="Log Out"
                icon="pi pi-sign-out"
                className="p-button-text p-button-danger"
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => {
                  op.current.hide();
                  handleLogout();
                }}
              />
            </div>
          </OverlayPanel>
        </div>
      </nav>

      <main className={styles.content}>
        <h1 className={styles["page-title"]}>Welcome to Landing Page</h1>

        <section className={styles.card}>
          <h2 className={styles["card-title"]}>CSR Hyperlinking</h2>
          <p className={styles["card-subtitle"]}>
            CSR Hyperlinking for PDF files.
          </p>
          <button
            type="button"
            className={styles["cta-button"]}
            onClick={() => console.log("CSR Hyperlinking clicked")}
          >
            Go to CSR Hyperlinking
          </button>
        </section>
      </main>
    </>
  );
}
