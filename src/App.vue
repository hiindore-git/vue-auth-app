<template>
  <router-view />
</template>

<style>
.auth-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
}

@media (max-width: 860px) {
  .auth-shell {
    grid-template-columns: 1fr;
  }
}

.auth-shell__brand {
  background: var(--ink);
  color: var(--paper);
  padding: 3rem 3rem 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.auth-shell__brand::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(250, 247, 240, 0.05) 0,
    rgba(250, 247, 240, 0.05) 1px,
    transparent 1px,
    transparent 42px
  );
  pointer-events: none;
}

@media (max-width: 860px) {
  .auth-shell__brand {
    padding: 2rem;
  }
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--brass);
}

.brand-mark__glyph {
  width: 26px;
  height: 26px;
  border: 1px solid var(--brass);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 0.95rem;
}

.brand-copy h1 {
  font-size: 2.3rem;
  line-height: 1.15;
  max-width: 22ch;
  margin-bottom: 1rem;
}

.brand-copy p {
  color: #c7cadd;
  max-width: 34ch;
  line-height: 1.55;
}

.brand-ledger {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: #8b91ac;
  border-top: 1px solid rgba(250, 247, 240, 0.15);
  padding-top: 1rem;
  display: flex;
  justify-content: space-between;
}

.auth-shell__panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}

.auth-card__header {
  margin-bottom: 2rem;
}

.auth-card__header h2 {
  font-size: 1.6rem;
  margin-bottom: 0.4rem;
}

.auth-card__header p {
  color: var(--text-muted);
  font-size: 0.92rem;
}

.auth-card__switch {
  margin-top: 1.6rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  text-align: center;
}

.auth-card__switch a {
  font-weight: 600;
  text-decoration: none;
}
</style>
