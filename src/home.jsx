/* ================================
   HOME PAGE
================================ */

.home-page {
  width: 100%;
  min-height: 100vh;
}


/* ================================
   HERO SECTION
================================ */

.home-section {
  position: relative;

  width: 100%;
  min-height: 100vh;

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  align-items: center;
  justify-content: center;

  margin: 0;
  padding-top: 72px;
}


/* ================================
   BACKGROUND OVERLAY
================================ */

.background-overlay {
  position: absolute;

  top: 0;
  left: 0;

  width: 100%;
  height: 100%;

  background: linear-gradient(
    rgba(20, 0, 50, 0.55),
    rgba(10, 0, 30, 0.7)
  );

  z-index: 1;
}


/* ================================
   HOME CONTENT
================================ */

.home-content {
  position: relative;

  z-index: 2;

  text-align: center;

  max-width: 800px;

  padding: 30px;
}


.home-content h1 {
  margin-bottom: 15px;

  font-size: 48px;
  font-weight: 800;

  color: white;

  text-shadow:
    0 4px 15px rgba(0, 0, 0, 0.6);
}


.home-content p {
  margin-bottom: 30px;

  font-size: 20px;

  color: white;
}


/* ================================
   BROWSE EVENTS BUTTON
================================ */

.view-events-btn {
  border: none;

  padding: 15px 35px;

  border-radius: 10px;

  font-size: 17px;
  font-weight: 700;

  color: white;

  background: linear-gradient(
    90deg,
    #13bff3,
    #b642f5
  );

  cursor: pointer;

  transition: 0.3s;
}


.view-events-btn:hover {
  transform: translateY(-3px);

  box-shadow:
    0 8px 25px rgba(130, 60, 255, 0.5);
}


/* ================================
   ABOUT SECTION
================================ */

.about-section {
  min-height: 350px;

  padding: 80px 10%;

  text-align: center;

  background: #16002d;

  color: white;
}


.about-section h2 {
  margin-bottom: 25px;

  font-size: 36px;

  color: #ff72f3;
}


.about-section p {
  max-width: 800px;

  margin: auto;

  font-size: 18px;

  line-height: 1.8;

  color: #ddd;
}


/* ================================
   CONTACT SECTION
================================ */

.contact-section {
  min-height: 350px;

  padding: 80px 10%;

  text-align: center;

  background: #08001a;

  color: white;
}


.contact-section h2 {
  margin-bottom: 30px;

  font-size: 36px;

  color: #ff72f3;
}


.contact-box {
  max-width: 500px;

  margin: auto;

  padding: 30px;

  border-radius: 15px;

  background: rgba(255, 255, 255, 0.08);

  border: 1px solid rgba(255, 255, 255, 0.15);
}


.contact-box p {
  margin: 15px 0;

  font-size: 17px;

  color: #ddd;
}


/* ================================
   MOBILE RESPONSIVE
================================ */

@media (max-width: 768px) {

  .home-section {
    min-height: 100vh;

    padding-top: 65px;
  }

  .home-content {
    padding: 20px;
  }

  .home-content h1 {
    font-size: 35px;
  }

  .home-content p {
    font-size: 17px;
  }

  .view-events-btn {
    padding: 13px 28px;

    font-size: 16px;
  }

  .about-section,
  .contact-section {
    padding: 60px 20px;
  }

  .about-section h2,
  .contact-section h2 {
    font-size: 30px;
  }

}