import products from '../Data/products.js';
import React from 'react';
import { Link } from 'react-router-dom';
import "../styles/products.css";
import myImg from '../assets/IMG_0480.JPG';


const Products = () => {
    
    return(
        <div className="products-page fade-in">
            <div className="back-arrow">
                <Link className="back" to="/" aria-label="Back to Home">
                <span style={{fontSize:20, color: '#00bcd4'}}>← Back</span>
                </Link>
            </div>
            <section className="catalogue-cover">
              <div className="cover-left">
                <h2 className="cover-subtitle">PRODUCTS</h2>
                <h1 className="cover-title">CATALOGUE</h1>
                <p className="cover-desc">Design collection 2025-2026</p>
              </div>
              <div className="cover-right">
                <img 
                src={myImg} 
                alt={products.title} 
                className='cover-image'
                />
              </div>
            </section>

            <section className="catalogue-grid">
              {products.map((products, index) => (
                <div key={index} className="catalogue-item">
                  <img 
                  src={products.image} 
                  alt={products.title} 
                  className='catalogue-item-image'
                  />

                  <div className="catalogue-item-content">
                    <h3 className="catalogue-item-title">{products.title}</h3>
                    <p className="ctalogue-item-desc">{products.description}</p>
                    <div className="catalogue-item-links">
                      {products.demo &&(
                        <a href={products.demo} target='_blank' rel='noopener noreferrer'>View Code</a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </section>
        </div>
    );
}

export default Products
