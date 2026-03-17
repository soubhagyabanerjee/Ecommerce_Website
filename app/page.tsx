"use client";

import { useEffect } from "react";
import Script from "next/script";

export default function Home() {
  useEffect(() => {
    // Initialize the modal functionality
    const modal = document.querySelector("[data-modal]");
    const modalCloseBtn = document.querySelector("[data-modal-close]");
    const modalCloseOverlay = document.querySelector("[data-modal-overlay]");

    const modalCloseFunc = function () {
      modal?.classList.add("closed");
    };

    modalCloseOverlay?.addEventListener("click", modalCloseFunc);
    modalCloseBtn?.addEventListener("click", modalCloseFunc);

    // notification toast functionality
    const notificationToast = document.querySelector("[data-toast]");
    const toastCloseBtn = document.querySelector("[data-toast-close]");

    toastCloseBtn?.addEventListener("click", function () {
      notificationToast?.classList.add("closed");
    });

    // mobile menu functionality
    const mobileMenuOpenBtn = document.querySelectorAll(
      "[data-mobile-menu-open-btn]"
    );
    const mobileMenu = document.querySelectorAll("[data-mobile-menu]");
    const mobileMenuCloseBtn = document.querySelectorAll(
      "[data-mobile-menu-close-btn]"
    );
    const overlay = document.querySelector("[data-overlay]");

    for (let i = 0; i < mobileMenuOpenBtn.length; i++) {
      const mobileMenuCloseFunc = function () {
        mobileMenu[i]?.classList.remove("active");
        overlay?.classList.remove("active");
      };

      mobileMenuOpenBtn[i]?.addEventListener("click", function () {
        mobileMenu[i]?.classList.add("active");
        overlay?.classList.add("active");
      });

      mobileMenuCloseBtn[i]?.addEventListener("click", mobileMenuCloseFunc);
      overlay?.addEventListener("click", mobileMenuCloseFunc);
    }

    // accordion functionality
    const accordionBtn = document.querySelectorAll("[data-accordion-btn]");
    const accordion = document.querySelectorAll("[data-accordion]");

    for (let i = 0; i < accordionBtn.length; i++) {
      accordionBtn[i]?.addEventListener("click", function (this: Element) {
        const clickedBtn =
          this.nextElementSibling?.classList.contains("active");

        for (let j = 0; j < accordion.length; j++) {
          if (clickedBtn) break;

          if (accordion[j]?.classList.contains("active")) {
            accordion[j]?.classList.remove("active");
            accordionBtn[j]?.classList.remove("active");
          }
        }

        this.nextElementSibling?.classList.toggle("active");
        this.classList.toggle("active");
      });
    }

    // Cleanup function
    return () => {
      modalCloseOverlay?.removeEventListener("click", modalCloseFunc);
      modalCloseBtn?.removeEventListener("click", modalCloseFunc);
    };
  }, []);

  return (
    <>
      <div className="overlay" data-overlay></div>

      {/* MODAL */}
      <div className="modal" data-modal>
        <div className="modal-close-overlay" data-modal-overlay></div>

        <div className="modal-content">
          <button className="modal-close-btn" data-modal-close>
            <ion-icon name="close-outline"></ion-icon>
          </button>

          <div className="newsletter-img">
            <img
              src="/images/newsletter.png"
              alt="subscribe newsletter"
              width="400"
              height="400"
            />
          </div>

          <div className="newsletter">
            <form action="#">
              <div className="newsletter-header">
                <h3 className="newsletter-title">Subscribe Newsletter.</h3>

                <p className="newsletter-desc">
                  Subscribe the <b>Anon</b> to get latest products and discount
                  update.
                </p>
              </div>

              <input
                type="email"
                name="email"
                className="email-field"
                placeholder="Email Address"
                required
              />

              <button type="submit" className="btn-newsletter">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* NOTIFICATION TOAST */}
      <div className="notification-toast" data-toast>
        <button className="toast-close-btn" data-toast-close>
          <ion-icon name="close-outline"></ion-icon>
        </button>

        <div className="toast-banner">
          <img
            src="/images/products/jewellery-1.jpg"
            alt="Rose Gold Earrings"
            width="80"
            height="70"
          />
        </div>

        <div className="toast-detail">
          <p className="toast-message">Someone in new just bought</p>

          <p className="toast-title">Rose Gold Earrings</p>

          <p className="toast-meta">
            <time dateTime="PT2M">2 Minutes</time> ago
          </p>
        </div>
      </div>

      {/* HEADER */}
      <header>
        <div className="header-top">
          <div className="container">
            <ul className="header-social-container">
              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-facebook"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-twitter"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-instagram"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-linkedin"></ion-icon>
                </a>
              </li>
            </ul>

            <div className="header-alert-news">
              <p>
                <b>Free Shipping</b>
                This Week Order Over - $55
              </p>
            </div>

            <div className="header-top-actions">
              <select name="currency">
                <option value="usd">USD $</option>
                <option value="eur">EUR €</option>
              </select>

              <select name="language">
                <option value="en-US">English</option>
                <option value="es-ES">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>
        </div>

        <div className="header-main">
          <div className="container">
            <a href="#" className="header-logo">
              <img
                src="/images/logo/logo.svg"
                alt="Anon's logo"
                width="120"
                height="36"
              />
            </a>

            <div className="header-search-container">
              <input
                type="search"
                name="search"
                className="search-field"
                placeholder="Enter your product name..."
              />

              <button className="search-btn">
                <ion-icon name="search-outline"></ion-icon>
              </button>
            </div>

            <div className="header-user-actions">
              <button className="action-btn">
                <ion-icon name="person-outline"></ion-icon>
              </button>

              <button className="action-btn">
                <ion-icon name="heart-outline"></ion-icon>
                <span className="count">0</span>
              </button>

              <button className="action-btn">
                <ion-icon name="bag-handle-outline"></ion-icon>
                <span className="count">0</span>
              </button>
            </div>
          </div>
        </div>

        <nav className="desktop-navigation-menu">
          <div className="container">
            <ul className="desktop-menu-category-list">
              <li className="menu-category">
                <a href="#" className="menu-title">
                  Home
                </a>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  Categories
                </a>

                <div className="dropdown-panel">
                  <ul className="dropdown-panel-list">
                    <li className="menu-title">
                      <a href="#">Electronics</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Desktop</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Laptop</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Camera</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Tablet</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Headphone</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">
                        <img
                          src="/images/electronics-banner-1.jpg"
                          alt="headphone collection"
                          width="250"
                          height="119"
                        />
                      </a>
                    </li>
                  </ul>

                  <ul className="dropdown-panel-list">
                    <li className="menu-title">
                      <a href="#">{"Men's"}</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Formal</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Casual</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Sports</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Jacket</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Sunglasses</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">
                        <img
                          src="/images/mens-banner.jpg"
                          alt="men's fashion"
                          width="250"
                          height="119"
                        />
                      </a>
                    </li>
                  </ul>

                  <ul className="dropdown-panel-list">
                    <li className="menu-title">
                      <a href="#">{"Women's"}</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Formal</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Casual</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Perfume</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Cosmetics</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Bags</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">
                        <img
                          src="/images/womens-banner.jpg"
                          alt="women's fashion"
                          width="250"
                          height="119"
                        />
                      </a>
                    </li>
                  </ul>

                  <ul className="dropdown-panel-list">
                    <li className="menu-title">
                      <a href="#">Electronics</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Smart Watch</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Smart TV</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Keyboard</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Mouse</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">Microphone</a>
                    </li>

                    <li className="panel-list-item">
                      <a href="#">
                        <img
                          src="/images/electronics-banner-2.jpg"
                          alt="mouse collection"
                          width="250"
                          height="119"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  {"Men's"}
                </a>

                <ul className="dropdown-list">
                  <li className="dropdown-item">
                    <a href="#">Shirt</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Shorts & Jeans</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Safety Shoes</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Wallet</a>
                  </li>
                </ul>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  {"Women's"}
                </a>

                <ul className="dropdown-list">
                  <li className="dropdown-item">
                    <a href="#">Dress & Frock</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Earrings</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Necklace</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Makeup Kit</a>
                  </li>
                </ul>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  Jewelry
                </a>

                <ul className="dropdown-list">
                  <li className="dropdown-item">
                    <a href="#">Earrings</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Couple Rings</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Necklace</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Bracelets</a>
                  </li>
                </ul>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  Perfume
                </a>

                <ul className="dropdown-list">
                  <li className="dropdown-item">
                    <a href="#">Clothes Perfume</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Deodorant</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Flower Fragrance</a>
                  </li>

                  <li className="dropdown-item">
                    <a href="#">Air Freshener</a>
                  </li>
                </ul>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  Blog
                </a>
              </li>

              <li className="menu-category">
                <a href="#" className="menu-title">
                  Hot Offers
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="mobile-bottom-navigation">
          <button className="action-btn" data-mobile-menu-open-btn>
            <ion-icon name="menu-outline"></ion-icon>
          </button>

          <button className="action-btn">
            <ion-icon name="bag-handle-outline"></ion-icon>

            <span className="count">0</span>
          </button>

          <button className="action-btn">
            <ion-icon name="home-outline"></ion-icon>
          </button>

          <button className="action-btn">
            <ion-icon name="heart-outline"></ion-icon>

            <span className="count">0</span>
          </button>

          <button className="action-btn" data-mobile-menu-open-btn>
            <ion-icon name="grid-outline"></ion-icon>
          </button>
        </div>

        <nav className="mobile-navigation-menu has-scrollbar" data-mobile-menu>
          <div className="menu-top">
            <h2 className="menu-title">Menu</h2>

            <button className="menu-close-btn" data-mobile-menu-close-btn>
              <ion-icon name="close-outline"></ion-icon>
            </button>
          </div>

          <ul className="mobile-menu-category-list">
            <li className="menu-category">
              <a href="#" className="menu-title">
                Home
              </a>
            </li>

            <li className="menu-category">
              <button className="accordion-menu" data-accordion-btn>
                <p className="menu-title">{"Men's"}</p>

                <div>
                  <ion-icon name="add-outline" className="add-icon"></ion-icon>
                  <ion-icon
                    name="remove-outline"
                    className="remove-icon"
                  ></ion-icon>
                </div>
              </button>

              <ul className="submenu-category-list" data-accordion>
                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Shirt
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Shorts & Jeans
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Safety Shoes
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Wallet
                  </a>
                </li>
              </ul>
            </li>

            <li className="menu-category">
              <button className="accordion-menu" data-accordion-btn>
                <p className="menu-title">{"Women's"}</p>

                <div>
                  <ion-icon name="add-outline" className="add-icon"></ion-icon>
                  <ion-icon
                    name="remove-outline"
                    className="remove-icon"
                  ></ion-icon>
                </div>
              </button>

              <ul className="submenu-category-list" data-accordion>
                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Dress & Frock
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Earrings
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Necklace
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Makeup Kit
                  </a>
                </li>
              </ul>
            </li>

            <li className="menu-category">
              <button className="accordion-menu" data-accordion-btn>
                <p className="menu-title">Jewelry</p>

                <div>
                  <ion-icon name="add-outline" className="add-icon"></ion-icon>
                  <ion-icon
                    name="remove-outline"
                    className="remove-icon"
                  ></ion-icon>
                </div>
              </button>

              <ul className="submenu-category-list" data-accordion>
                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Earrings
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Couple Rings
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Necklace
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Bracelets
                  </a>
                </li>
              </ul>
            </li>

            <li className="menu-category">
              <button className="accordion-menu" data-accordion-btn>
                <p className="menu-title">Perfume</p>

                <div>
                  <ion-icon name="add-outline" className="add-icon"></ion-icon>
                  <ion-icon
                    name="remove-outline"
                    className="remove-icon"
                  ></ion-icon>
                </div>
              </button>

              <ul className="submenu-category-list" data-accordion>
                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Clothes Perfume
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Deodorant
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Flower Fragrance
                  </a>
                </li>

                <li className="submenu-category">
                  <a href="#" className="submenu-title">
                    Air Freshener
                  </a>
                </li>
              </ul>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">
                Blog
              </a>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">
                Hot Offers
              </a>
            </li>
          </ul>

          <div className="menu-bottom">
            <ul className="menu-category-list">
              <li className="menu-category">
                <button className="accordion-menu" data-accordion-btn>
                  <p className="menu-title">Language</p>

                  <ion-icon
                    name="caret-back-outline"
                    className="caret-back"
                  ></ion-icon>
                </button>

                <ul className="submenu-category-list" data-accordion>
                  <li className="submenu-category">
                    <a href="#" className="submenu-title">
                      English
                    </a>
                  </li>

                  <li className="submenu-category">
                    <a href="#" className="submenu-title">
                      Español
                    </a>
                  </li>

                  <li className="submenu-category">
                    <a href="#" className="submenu-title">
                      Français
                    </a>
                  </li>
                </ul>
              </li>

              <li className="menu-category">
                <button className="accordion-menu" data-accordion-btn>
                  <p className="menu-title">Currency</p>
                  <ion-icon
                    name="caret-back-outline"
                    className="caret-back"
                  ></ion-icon>
                </button>

                <ul className="submenu-category-list" data-accordion>
                  <li className="submenu-category">
                    <a href="#" className="submenu-title">
                      USD $
                    </a>
                  </li>

                  <li className="submenu-category">
                    <a href="#" className="submenu-title">
                      EUR €
                    </a>
                  </li>
                </ul>
              </li>
            </ul>

            <ul className="menu-social-container">
              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-facebook"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-twitter"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-instagram"></ion-icon>
                </a>
              </li>

              <li>
                <a href="#" className="social-link">
                  <ion-icon name="logo-linkedin"></ion-icon>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* MAIN */}
      <main>
        {/* BANNER */}
        <div className="banner">
          <div className="container">
            <div className="slider-container has-scrollbar">
              <div className="slider-item">
                <img
                  src="/images/banner-1.jpg"
                  alt="women's latest fashion sale"
                  className="banner-img"
                />

                <div className="banner-content">
                  <p className="banner-subtitle">Trending item</p>

                  <h2 className="banner-title">
                    {"Women's latest fashion sale"}
                  </h2>

                  <p className="banner-text">
                    starting at $ <b>20</b>.00
                  </p>

                  <a href="#" className="banner-btn">
                    Shop now
                  </a>
                </div>
              </div>

              <div className="slider-item">
                <img
                  src="/images/banner-2.jpg"
                  alt="modern sunglasses"
                  className="banner-img"
                />

                <div className="banner-content">
                  <p className="banner-subtitle">Trending accessories</p>

                  <h2 className="banner-title">Modern sunglasses</h2>

                  <p className="banner-text">
                    starting at $ <b>15</b>.00
                  </p>

                  <a href="#" className="banner-btn">
                    Shop now
                  </a>
                </div>
              </div>

              <div className="slider-item">
                <img
                  src="/images/banner-3.jpg"
                  alt="new fashion summer sale"
                  className="banner-img"
                />

                <div className="banner-content">
                  <p className="banner-subtitle">Sale Offer</p>

                  <h2 className="banner-title">New fashion summer sale</h2>

                  <p className="banner-text">
                    starting at $ <b>29</b>.99
                  </p>

                  <a href="#" className="banner-btn">
                    Shop now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORY */}
        <div className="category">
          <div className="container">
            <div className="category-item-container has-scrollbar">
              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/dress.svg"
                    alt="dress & frock"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Dress & frock</h3>
                    <p className="category-item-amount">(53)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/coat.svg"
                    alt="winter wear"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Winter wear</h3>
                    <p className="category-item-amount">(58)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/glasses.svg"
                    alt="glasses & lens"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Glasses & lens</h3>
                    <p className="category-item-amount">(68)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/shorts.svg"
                    alt="shorts & jeans"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Shorts & jeans</h3>
                    <p className="category-item-amount">(84)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img src="/images/icons/tee.svg" alt="t-shirts" width="30" />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">T-shirts</h3>
                    <p className="category-item-amount">(35)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/jacket.svg"
                    alt="jacket"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Jacket</h3>
                    <p className="category-item-amount">(16)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img src="/images/icons/watch.svg" alt="watch" width="30" />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Watch</h3>
                    <p className="category-item-amount">(27)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>

              <div className="category-item">
                <div className="category-img-box">
                  <img
                    src="/images/icons/hat.svg"
                    alt="hat & caps"
                    width="30"
                  />
                </div>

                <div className="category-content-box">
                  <div className="category-content-flex">
                    <h3 className="category-item-title">Hat & caps</h3>
                    <p className="category-item-amount">(39)</p>
                  </div>

                  <a href="#" className="category-btn">
                    Show all
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="product-container">
          <div className="container">
            {/* SIDEBAR */}
            <div className="sidebar has-scrollbar" data-mobile-menu>
              <div className="sidebar-category">
                <div className="sidebar-top">
                  <h2 className="sidebar-title">Category</h2>

                  <button
                    className="sidebar-close-btn"
                    data-mobile-menu-close-btn
                  >
                    <ion-icon name="close-outline"></ion-icon>
                  </button>
                </div>

                <ul className="sidebar-menu-category-list">
                  <li className="sidebar-menu-category">
                    <button
                      className="sidebar-accordion-menu"
                      data-accordion-btn
                    >
                      <div className="menu-title-flex">
                        <img
                          src="/images/icons/dress.svg"
                          alt="clothes"
                          width="20"
                          height="20"
                          className="menu-title-img"
                        />
                        <p className="menu-title">Clothes</p>
                      </div>

                      <div>
                        <ion-icon
                          name="add-outline"
                          className="add-icon"
                        ></ion-icon>
                        <ion-icon
                          name="remove-outline"
                          className="remove-icon"
                        ></ion-icon>
                      </div>
                    </button>

                    <ul
                      className="sidebar-submenu-category-list"
                      data-accordion
                    >
                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Shirt</p>
                          <data
                            value="300"
                            className="stock"
                            title="Available Stock"
                          >
                            300
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">shorts & jeans</p>
                          <data
                            value="60"
                            className="stock"
                            title="Available Stock"
                          >
                            60
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">jacket</p>
                          <data
                            value="50"
                            className="stock"
                            title="Available Stock"
                          >
                            50
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">dress & frock</p>
                          <data
                            value="87"
                            className="stock"
                            title="Available Stock"
                          >
                            87
                          </data>
                        </a>
                      </li>
                    </ul>
                  </li>

                  <li className="sidebar-menu-category">
                    <button
                      className="sidebar-accordion-menu"
                      data-accordion-btn
                    >
                      <div className="menu-title-flex">
                        <img
                          src="/images/icons/shoes.svg"
                          alt="footwear"
                          className="menu-title-img"
                          width="20"
                          height="20"
                        />
                        <p className="menu-title">Footwear</p>
                      </div>

                      <div>
                        <ion-icon
                          name="add-outline"
                          className="add-icon"
                        ></ion-icon>
                        <ion-icon
                          name="remove-outline"
                          className="remove-icon"
                        ></ion-icon>
                      </div>
                    </button>

                    <ul
                      className="sidebar-submenu-category-list"
                      data-accordion
                    >
                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Sports</p>
                          <data
                            value="45"
                            className="stock"
                            title="Available Stock"
                          >
                            45
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Formal</p>
                          <data
                            value="75"
                            className="stock"
                            title="Available Stock"
                          >
                            75
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Casual</p>
                          <data
                            value="35"
                            className="stock"
                            title="Available Stock"
                          >
                            35
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Safety Shoes</p>
                          <data
                            value="26"
                            className="stock"
                            title="Available Stock"
                          >
                            26
                          </data>
                        </a>
                      </li>
                    </ul>
                  </li>

                  <li className="sidebar-menu-category">
                    <button
                      className="sidebar-accordion-menu"
                      data-accordion-btn
                    >
                      <div className="menu-title-flex">
                        <img
                          src="/images/icons/jewelry.svg"
                          alt="jewelry"
                          className="menu-title-img"
                          width="20"
                          height="20"
                        />
                        <p className="menu-title">Jewelry</p>
                      </div>

                      <div>
                        <ion-icon
                          name="add-outline"
                          className="add-icon"
                        ></ion-icon>
                        <ion-icon
                          name="remove-outline"
                          className="remove-icon"
                        ></ion-icon>
                      </div>
                    </button>

                    <ul
                      className="sidebar-submenu-category-list"
                      data-accordion
                    >
                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Earrings</p>
                          <data
                            value="46"
                            className="stock"
                            title="Available Stock"
                          >
                            46
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Couple Rings</p>
                          <data
                            value="73"
                            className="stock"
                            title="Available Stock"
                          >
                            73
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Necklace</p>
                          <data
                            value="61"
                            className="stock"
                            title="Available Stock"
                          >
                            61
                          </data>
                        </a>
                      </li>
                    </ul>
                  </li>

                  <li className="sidebar-menu-category">
                    <button
                      className="sidebar-accordion-menu"
                      data-accordion-btn
                    >
                      <div className="menu-title-flex">
                        <img
                          src="/images/icons/perfume.svg"
                          alt="perfume"
                          className="menu-title-img"
                          width="20"
                          height="20"
                        />
                        <p className="menu-title">Perfume</p>
                      </div>

                      <div>
                        <ion-icon
                          name="add-outline"
                          className="add-icon"
                        ></ion-icon>
                        <ion-icon
                          name="remove-outline"
                          className="remove-icon"
                        ></ion-icon>
                      </div>
                    </button>

                    <ul
                      className="sidebar-submenu-category-list"
                      data-accordion
                    >
                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Clothes Perfume</p>
                          <data
                            value="12"
                            className="stock"
                            title="Available Stock"
                          >
                            12 pcs
                          </data>
                        </a>
                      </li>

                      <li className="sidebar-submenu-category">
                        <a href="#" className="sidebar-submenu-title">
                          <p className="product-name">Deodorant</p>
                          <data
                            value="60"
                            className="stock"
                            title="Available Stock"
                          >
                            60 pcs
                          </data>
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="product-showcase">
                <h3 className="showcase-heading">best sellers</h3>

                <div className="showcase-wrapper">
                  <div className="showcase-container">
                    <div className="showcase">
                      <a href="#" className="showcase-img-box">
                        <img
                          src="/images/products/1.jpg"
                          alt="baby fabric shoes"
                          width="75"
                          height="75"
                          className="showcase-img"
                        />
                      </a>

                      <div className="showcase-content">
                        <a href="#">
                          <h4 className="showcase-title">baby fabric shoes</h4>
                        </a>

                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                        </div>

                        <div className="price-box">
                          <del>$5.00</del>
                          <p className="price">$4.00</p>
                        </div>
                      </div>
                    </div>

                    <div className="showcase">
                      <a href="#" className="showcase-img-box">
                        <img
                          src="/images/products/2.jpg"
                          alt="men's hoodies t-shirt"
                          width="75"
                          height="75"
                          className="showcase-img"
                        />
                      </a>

                      <div className="showcase-content">
                        <a href="#">
                          <h4 className="showcase-title">
                            {"men's hoodies t-shirt"}
                          </h4>
                        </a>

                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star-half-outline"></ion-icon>
                        </div>

                        <div className="price-box">
                          <del>$17.00</del>
                          <p className="price">$7.00</p>
                        </div>
                      </div>
                    </div>

                    <div className="showcase">
                      <a href="#" className="showcase-img-box">
                        <img
                          src="/images/products/3.jpg"
                          alt="girls t-shirt"
                          width="75"
                          height="75"
                          className="showcase-img"
                        />
                      </a>

                      <div className="showcase-content">
                        <a href="#">
                          <h4 className="showcase-title">girls t-shirt</h4>
                        </a>

                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star-half-outline"></ion-icon>
                        </div>

                        <div className="price-box">
                          <del>$5.00</del>
                          <p className="price">$3.00</p>
                        </div>
                      </div>
                    </div>

                    <div className="showcase">
                      <a href="#" className="showcase-img-box">
                        <img
                          src="/images/products/4.jpg"
                          alt="woolen hat for men"
                          width="75"
                          height="75"
                          className="showcase-img"
                        />
                      </a>

                      <div className="showcase-content">
                        <a href="#">
                          <h4 className="showcase-title">woolen hat for men</h4>
                        </a>

                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                        </div>

                        <div className="price-box">
                          <del>$15.00</del>
                          <p className="price">$12.00</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PRODUCT BOX */}
            <div className="product-box">
              <div className="product-minimal">
                <div className="product-showcase">
                  <h2 className="title">New Arrivals</h2>

                  <div className="showcase-wrapper has-scrollbar">
                    <div className="showcase-container">
                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/clothes-1.jpg"
                            alt="relaxed short full sleeve t-shirt"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Relaxed Short full Sleeve T-Shirt
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Clothes
                          </a>

                          <div className="price-box">
                            <p className="price">$45.00</p>
                            <del>$12.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/clothes-2.jpg"
                            alt="girls pink embro design top"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Girls pbread Embro design Top
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Clothes
                          </a>

                          <div className="price-box">
                            <p className="price">$61.00</p>
                            <del>$9.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/clothes-3.jpg"
                            alt="black floral wrap midi skirt"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Black Floral Wrap Midi Skirt
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Clothes
                          </a>

                          <div className="price-box">
                            <p className="price">$76.00</p>
                            <del>$25.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/shirt-1.jpg"
                            alt="pure garment dyed cotton shirt"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Pure Garment Dyed Cotton Shirt
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            {"Men's Fashion"}
                          </a>

                          <div className="price-box">
                            <p className="price">$68.00</p>
                            <del>$31.00</del>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="showcase-container">
                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/jacket-5.jpg"
                            alt="men yarn fleece full-zip jacket"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              MEN Yarn Fleece Full-Zip Jacket
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Winter wear
                          </a>

                          <div className="price-box">
                            <p className="price">$61.00</p>
                            <del>$11.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/jacket-1.jpg"
                            alt="mens winter leathers jackets"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Mens Winter Leathers Jackets
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Winter wear
                          </a>

                          <div className="price-box">
                            <p className="price">$32.00</p>
                            <del>$20.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/jacket-3.jpg"
                            alt="mens winter leathers jackets"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Mens Winter Leathers Jackets
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Jackets
                          </a>

                          <div className="price-box">
                            <p className="price">$50.00</p>
                            <del>$25.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/shorts-1.jpg"
                            alt="better basics french terry sweatshorts"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Better Basics French Terry Sweatshorts
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Shorts
                          </a>

                          <div className="price-box">
                            <p className="price">$20.00</p>
                            <del>$10.00</del>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="product-showcase">
                  <h2 className="title">Trending</h2>

                  <div className="showcase-wrapper has-scrollbar">
                    <div className="showcase-container">
                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/sports-1.jpg"
                            alt="running & trekking shoes - blue"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Running & Trekking Shoes - Blue
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Sports
                          </a>

                          <div className="price-box">
                            <p className="price">$49.00</p>
                            <del>$15.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/sports-2.jpg"
                            alt="trekking & running shoes"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Trekking & Running Shoes
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Sports
                          </a>

                          <div className="price-box">
                            <p className="price">$78.00</p>
                            <del>$36.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/party-wear-1.jpg"
                            alt="womens party wear shoes"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Womens Party Wear Shoes
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Party wear
                          </a>

                          <div className="price-box">
                            <p className="price">$94.00</p>
                            <del>$42.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/sports-3.jpg"
                            alt="sports claw women's shoes"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              {"Sports Claw Women's Shoes"}
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Sports
                          </a>

                          <div className="price-box">
                            <p className="price">$54.00</p>
                            <del>$65.00</del>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="showcase-container">
                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/sports-6.jpg"
                            alt="air suspended running shoes"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Air Suspended Running Shoes
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Sports
                          </a>

                          <div className="price-box">
                            <p className="price">$78.00</p>
                            <del>$29.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/watch-3.jpg"
                            alt="pocket watch leather strap"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Pocket Watch Leather Strap
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Watches
                          </a>

                          <div className="price-box">
                            <p className="price">$150.00</p>
                            <del>$100.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/jewellery-3.jpg"
                            alt="silver deer heart necklace"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Silver Deer Heart Necklace
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Jewellery
                          </a>

                          <div className="price-box">
                            <p className="price">$84.00</p>
                            <del>$30.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/perfume.jpg"
                            alt="titan edge ceramic men's watch"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              {"Titan Edge Ceramic Men's Watch"}
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Watches
                          </a>

                          <div className="price-box">
                            <p className="price">$45.00</p>
                            <del>$12.00</del>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="product-showcase">
                  <h2 className="title">Top Rated</h2>

                  <div className="showcase-wrapper has-scrollbar">
                    <div className="showcase-container">
                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/watch-1.jpg"
                            alt="pocket watch leather strap"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Pocket Watch Leather Strap
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Watches
                          </a>

                          <div className="price-box">
                            <p className="price">$50.00</p>
                            <del>$34.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/jewellery-2.jpg"
                            alt="silver deer heart necklace"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Silver Deer Heart Necklace
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Jewellery
                          </a>

                          <div className="price-box">
                            <p className="price">$84.00</p>
                            <del>$30.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/perfume.jpg"
                            alt="perfume"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              {"Men's Perfume Collection"}
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Perfume
                          </a>

                          <div className="price-box">
                            <p className="price">$45.00</p>
                            <del>$12.00</del>
                          </div>
                        </div>
                      </div>

                      <div className="showcase">
                        <a href="#" className="showcase-img-box">
                          <img
                            src="/images/products/shampoo.jpg"
                            alt="shampoo"
                            width="70"
                            className="showcase-img"
                          />
                        </a>

                        <div className="showcase-content">
                          <a href="#">
                            <h4 className="showcase-title">
                              Premium Shampoo Collection
                            </h4>
                          </a>

                          <a href="#" className="showcase-category">
                            Cosmetics
                          </a>

                          <div className="price-box">
                            <p className="price">$15.00</p>
                            <del>$8.00</del>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PRODUCT FEATURED */}
              <div className="product-featured">
                <h2 className="title">Deal of the day</h2>

                <div className="showcase-wrapper has-scrollbar">
                  <div className="showcase-container">
                    <div className="showcase">
                      <div className="showcase-banner">
                        <img
                          src="/images/products/shampoo.jpg"
                          alt="shampoo, bodywash"
                          className="showcase-img"
                        />
                      </div>

                      <div className="showcase-content">
                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star-outline"></ion-icon>
                          <ion-icon name="star-outline"></ion-icon>
                        </div>

                        <a href="#">
                          <h3 className="showcase-title">
                            shampoo, bodywash, and facewash package
                          </h3>
                        </a>

                        <p className="showcase-desc">
                          Lorem ipsum dolor sit amet consectetur Lorem ipsum
                          dolor dolor sit amet consectetur Lorem ipsum dolor
                        </p>

                        <div className="price-box">
                          <p className="price">$150.00</p>

                          <del>$200.00</del>
                        </div>

                        <button className="add-cart-btn">add to cart</button>

                        <div className="showcase-status">
                          <div className="wrapper">
                            <p>
                              already sold: <b>20</b>
                            </p>

                            <p>
                              available: <b>40</b>
                            </p>
                          </div>

                          <div className="showcase-status-bar"></div>
                        </div>

                        <div className="countdown-box">
                          <p className="countdown-desc">Hurry Up! Offer ends in:</p>

                          <div className="countdown">
                            <div className="countdown-content">
                              <p className="display-number">360</p>
                              <p className="display-text">Days</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">24</p>
                              <p className="display-text">Hours</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">59</p>
                              <p className="display-text">Min</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">00</p>
                              <p className="display-text">Sec</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="showcase-container">
                    <div className="showcase">
                      <div className="showcase-banner">
                        <img
                          src="/images/products/jewellery-1.jpg"
                          alt="Rose Gold earrings"
                          className="showcase-img"
                        />
                      </div>

                      <div className="showcase-content">
                        <div className="showcase-rating">
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star"></ion-icon>
                          <ion-icon name="star-outline"></ion-icon>
                          <ion-icon name="star-outline"></ion-icon>
                        </div>

                        <h3 className="showcase-title">
                          <a href="#" className="showcase-title">
                            Rose Gold earrings
                          </a>
                        </h3>

                        <p className="showcase-desc">
                          Lorem ipsum dolor sit amet consectetur Lorem ipsum
                          dolor dolor sit amet consectetur Lorem ipsum dolor
                        </p>

                        <div className="price-box">
                          <p className="price">$1990.00</p>

                          <del>$2000.00</del>
                        </div>

                        <button className="add-cart-btn">add to cart</button>

                        <div className="showcase-status">
                          <div className="wrapper">
                            <p>
                              already sold: <b>15</b>
                            </p>

                            <p>
                              available: <b>40</b>
                            </p>
                          </div>

                          <div className="showcase-status-bar"></div>
                        </div>

                        <div className="countdown-box">
                          <p className="countdown-desc">Hurry Up! Offer ends in:</p>

                          <div className="countdown">
                            <div className="countdown-content">
                              <p className="display-number">360</p>
                              <p className="display-text">Days</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">24</p>
                              <p className="display-text">Hours</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">59</p>
                              <p className="display-text">Min</p>
                            </div>

                            <div className="countdown-content">
                              <p className="display-number">00</p>
                              <p className="display-text">Sec</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PRODUCT GRID */}
              <div className="product-main">
                <h2 className="title">New Products</h2>

                <div className="product-grid">
                  <div className="showcase">
                    <div className="showcase-banner">
                      <img
                        src="/images/products/jacket-3.jpg"
                        alt="Mens Winter Leathers Jackets"
                        width="300"
                        className="product-img default"
                      />
                      <img
                        src="/images/products/jacket-4.jpg"
                        alt="Mens Winter Leathers Jackets"
                        width="300"
                        className="product-img hover"
                      />

                      <p className="showcase-badge">15%</p>

                      <div className="showcase-actions">
                        <button className="btn-action">
                          <ion-icon name="heart-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="eye-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="repeat-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="bag-add-outline"></ion-icon>
                        </button>
                      </div>
                    </div>

                    <div className="showcase-content">
                      <a href="#" className="showcase-category">
                        jacket
                      </a>

                      <a href="#">
                        <h3 className="showcase-title">
                          Mens Winter Leathers Jackets
                        </h3>
                      </a>

                      <div className="showcase-rating">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                      </div>

                      <div className="price-box">
                        <p className="price">$48.00</p>
                        <del>$75.00</del>
                      </div>
                    </div>
                  </div>

                  <div className="showcase">
                    <div className="showcase-banner">
                      <img
                        src="/images/products/shirt-1.jpg"
                        alt="Pure Garment Dyed Cotton Shirt"
                        className="product-img default"
                        width="300"
                      />
                      <img
                        src="/images/products/shirt-2.jpg"
                        alt="Pure Garment Dyed Cotton Shirt"
                        className="product-img hover"
                        width="300"
                      />

                      <p className="showcase-badge angle black">sale</p>

                      <div className="showcase-actions">
                        <button className="btn-action">
                          <ion-icon name="heart-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="eye-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="repeat-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="bag-add-outline"></ion-icon>
                        </button>
                      </div>
                    </div>

                    <div className="showcase-content">
                      <a href="#" className="showcase-category">
                        shirt
                      </a>

                      <h3>
                        <a href="#" className="showcase-title">
                          Pure Garment Dyed Cotton Shirt
                        </a>
                      </h3>

                      <div className="showcase-rating">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                      </div>

                      <div className="price-box">
                        <p className="price">$45.00</p>
                        <del>$56.00</del>
                      </div>
                    </div>
                  </div>

                  <div className="showcase">
                    <div className="showcase-banner">
                      <img
                        src="/images/products/jacket-5.jpg"
                        alt="MEN Yarn Fleece Full-Zip Jacket"
                        className="product-img default"
                        width="300"
                      />
                      <img
                        src="/images/products/jacket-6.jpg"
                        alt="MEN Yarn Fleece Full-Zip Jacket"
                        className="product-img hover"
                        width="300"
                      />

                      <div className="showcase-actions">
                        <button className="btn-action">
                          <ion-icon name="heart-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="eye-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="repeat-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="bag-add-outline"></ion-icon>
                        </button>
                      </div>
                    </div>

                    <div className="showcase-content">
                      <a href="#" className="showcase-category">
                        jacket
                      </a>

                      <h3>
                        <a href="#" className="showcase-title">
                          MEN Yarn Fleece Full-Zip Jacket
                        </a>
                      </h3>

                      <div className="showcase-rating">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                        <ion-icon name="star-outline"></ion-icon>
                      </div>

                      <div className="price-box">
                        <p className="price">$58.00</p>
                        <del>$65.00</del>
                      </div>
                    </div>
                  </div>

                  <div className="showcase">
                    <div className="showcase-banner">
                      <img
                        src="/images/products/clothes-3.jpg"
                        alt="Black Floral Wrap Midi Skirt"
                        className="product-img default"
                        width="300"
                      />
                      <img
                        src="/images/products/clothes-4.jpg"
                        alt="Black Floral Wrap Midi Skirt"
                        className="product-img hover"
                        width="300"
                      />

                      <p className="showcase-badge angle pink">new</p>

                      <div className="showcase-actions">
                        <button className="btn-action">
                          <ion-icon name="heart-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="eye-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="repeat-outline"></ion-icon>
                        </button>

                        <button className="btn-action">
                          <ion-icon name="bag-add-outline"></ion-icon>
                        </button>
                      </div>
                    </div>

                    <div className="showcase-content">
                      <a href="#" className="showcase-category">
                        skirt
                      </a>

                      <h3>
                        <a href="#" className="showcase-title">
                          Black Floral Wrap Midi Skirt
                        </a>
                      </h3>

                      <div className="showcase-rating">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                      </div>

                      <div className="price-box">
                        <p className="price">$25.00</p>
                        <del>$35.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="cta-container">
          <img
            src="/images/cta-banner.jpg"
            alt="summer collection"
            className="cta-banner"
          />

          <a href="#" className="cta-content">
            <p className="discount">25% Discount</p>

            <h2 className="cta-title">Summer collection</h2>

            <p className="cta-text">Starting @ $10</p>

            <button className="cta-btn">Shop now</button>
          </a>
        </div>

        {/* BLOG */}
        <div className="blog">
          <div className="container">
            <div className="blog-container has-scrollbar">
              <div className="blog-card">
                <a href="#">
                  <img
                    src="/images/blog-1.jpg"
                    alt="Clothes Retail KPIs 2021 Guide for Apparel Brands"
                    width="300"
                    className="blog-banner"
                  />
                </a>

                <div className="blog-content">
                  <a href="#" className="blog-category">
                    Fashion
                  </a>

                  <a href="#">
                    <h3 className="blog-title">
                      Clothes Retail KPIs 2021 Guide for Apparel Brands
                    </h3>
                  </a>

                  <p className="blog-meta">
                    By <cite>Mr Admin</cite> / <time dateTime="2022-04-06">Apr 06, 2022</time>
                  </p>
                </div>
              </div>

              <div className="blog-card">
                <a href="#">
                  <img
                    src="/images/blog-2.jpg"
                    alt="Curbside fashion Trends: How to Win the Pickup Experience"
                    width="300"
                    className="blog-banner"
                  />
                </a>

                <div className="blog-content">
                  <a href="#" className="blog-category">
                    Clothes
                  </a>

                  <h3>
                    <a href="#" className="blog-title">
                      Curbside fashion Trends: How to Win the Pickup Experience
                    </a>
                  </h3>

                  <p className="blog-meta">
                    By <cite>Mr Robin</cite> / <time dateTime="2022-01-18">Jan 18, 2022</time>
                  </p>
                </div>
              </div>

              <div className="blog-card">
                <a href="#">
                  <img
                    src="/images/blog-3.jpg"
                    alt="EBT vendors  Convey will go on After Mobile"
                    width="300"
                    className="blog-banner"
                  />
                </a>

                <div className="blog-content">
                  <a href="#" className="blog-category">
                    Shoes
                  </a>

                  <h3>
                    <a href="#" className="blog-title">
                      EBT vendors Convey will go on After Mobile
                    </a>
                  </h3>

                  <p className="blog-meta">
                    By <cite>Mr Selena</cite> / <time dateTime="2022-02-10">Feb 10, 2022</time>
                  </p>
                </div>
              </div>

              <div className="blog-card">
                <a href="#">
                  <img
                    src="/images/blog-4.jpg"
                    alt="Fashion Store Developments in New York This Summer"
                    width="300"
                    className="blog-banner"
                  />
                </a>

                <div className="blog-content">
                  <a href="#" className="blog-category">
                    Clothes
                  </a>

                  <h3>
                    <a href="#" className="blog-title">
                      Fashion Store Developments in New York This Summer
                    </a>
                  </h3>

                  <p className="blog-meta">
                    By <cite>Mr Jewin</cite> / <time dateTime="2022-02-27">Feb 27, 2022</time>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="footer-category">
          <div className="container">
            <h2 className="footer-category-title">Brand Directory</h2>

            <div className="footer-category-box">
              <h3 className="category-box-title">Fashion :</h3>

              <a href="#" className="footer-category-link">
                T-shirt
              </a>
              <a href="#" className="footer-category-link">
                Shirts
              </a>
              <a href="#" className="footer-category-link">
                shorts & jeans
              </a>
              <a href="#" className="footer-category-link">
                jacket
              </a>
              <a href="#" className="footer-category-link">
                dress & frock
              </a>
              <a href="#" className="footer-category-link">
                innerwear
              </a>
              <a href="#" className="footer-category-link">
                hosiery
              </a>
            </div>

            <div className="footer-category-box">
              <h3 className="category-box-title">Footwear :</h3>

              <a href="#" className="footer-category-link">
                sport
              </a>
              <a href="#" className="footer-category-link">
                formal
              </a>
              <a href="#" className="footer-category-link">
                boots
              </a>
              <a href="#" className="footer-category-link">
                casual
              </a>
              <a href="#" className="footer-category-link">
                cowboy shoes
              </a>
              <a href="#" className="footer-category-link">
                safety shoes
              </a>
              <a href="#" className="footer-category-link">
                party wear shoes
              </a>
              <a href="#" className="footer-category-link">
                sandals
              </a>
            </div>

            <div className="footer-category-box">
              <h3 className="category-box-title">Jewellery :</h3>

              <a href="#" className="footer-category-link">
                Earrings
              </a>
              <a href="#" className="footer-category-link">
                Couple rings
              </a>
              <a href="#" className="footer-category-link">
                Necklace
              </a>
              <a href="#" className="footer-category-link">
                bracelets
              </a>
            </div>

            <div className="footer-category-box">
              <h3 className="category-box-title">Cosmetics :</h3>

              <a href="#" className="footer-category-link">
                Shampoo
              </a>
              <a href="#" className="footer-category-link">
                Bodywash
              </a>
              <a href="#" className="footer-category-link">
                facewash
              </a>
              <a href="#" className="footer-category-link">
                makeup
              </a>
              <a href="#" className="footer-category-link">
                perfume
              </a>
              <a href="#" className="footer-category-link">
                body oil
              </a>
            </div>
          </div>
        </div>

        <div className="footer-nav">
          <div className="container">
            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Popular Categories</h2>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Fashion
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Electronics
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Cosmetic
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Health
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Watches
                </a>
              </li>
            </ul>

            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Products</h2>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Prices drop
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  New products
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Best sales
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Contact us
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Sitemap
                </a>
              </li>
            </ul>

            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Our Company</h2>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Delivery
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Legal Notice
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Terms and conditions
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  About us
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Secure payment
                </a>
              </li>
            </ul>

            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Services</h2>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Prices drop
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  New products
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Best sales
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Contact us
                </a>
              </li>

              <li className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  Sitemap
                </a>
              </li>
            </ul>

            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Contact</h2>
              </li>

              <li className="footer-nav-item flex">
                <div className="icon-box">
                  <ion-icon name="location-outline"></ion-icon>
                </div>

                <address className="content">
                  419 State 414 Rte Beaver Dams, New York(NY), 14812, USA
                </address>
              </li>

              <li className="footer-nav-item flex">
                <div className="icon-box">
                  <ion-icon name="call-outline"></ion-icon>
                </div>

                <a href="tel:+607936-8058" className="footer-nav-link">
                  (607) 936-8058
                </a>
              </li>

              <li className="footer-nav-item flex">
                <div className="icon-box">
                  <ion-icon name="mail-outline"></ion-icon>
                </div>

                <a href="mailto:example@gmail.com" className="footer-nav-link">
                  example@gmail.com
                </a>
              </li>
            </ul>

            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <h2 className="nav-title">Follow Us</h2>
              </li>

              <li>
                <ul className="social-link">
                  <li className="footer-nav-item">
                    <a href="#" className="footer-nav-link">
                      <ion-icon name="logo-facebook"></ion-icon>
                    </a>
                  </li>

                  <li className="footer-nav-item">
                    <a href="#" className="footer-nav-link">
                      <ion-icon name="logo-twitter"></ion-icon>
                    </a>
                  </li>

                  <li className="footer-nav-item">
                    <a href="#" className="footer-nav-link">
                      <ion-icon name="logo-linkedin"></ion-icon>
                    </a>
                  </li>

                  <li className="footer-nav-item">
                    <a href="#" className="footer-nav-link">
                      <ion-icon name="logo-instagram"></ion-icon>
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <img
              src="/images/payment.png"
              alt="payment method"
              className="payment-img"
            />

            <p className="copyright">
              Copyright © <a href="#">Anon</a> all rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

// Declare custom ion-icon element for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "ion-icon": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { name: string },
        HTMLElement
      >;
    }
  }
}
