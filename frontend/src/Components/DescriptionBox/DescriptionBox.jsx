import React, { useState } from 'react'

const DescriptionBox = ({ product }) => {
  const [activeSection, setActiveSection] = useState('details');

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '60px auto',
      padding: '0 20px',
      fontFamily: "'Inter', sans-serif"
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '2.5rem',
      color: '#1a202c',
      marginBottom: '15px',
      fontWeight: '700'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#718096',
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: '1.6'
    },
    tabContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '30px',
      marginBottom: '50px',
      borderBottom: '2px solid #e2e8f0',
      paddingBottom: '20px'
    },
    tab: {
      padding: '15px 30px',
      background: 'transparent',
      border: 'none',
      fontSize: '16px',
      fontWeight: '600',
      color: '#718096',
      cursor: 'pointer',
      borderRadius: '25px',
      transition: 'all 0.3s ease',
      position: 'relative'
    },
    activeTab: {
      color: '#2d3748',
      background: '#f7fafc',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'start'
    },
    featuresCard: {
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
      padding: '40px',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
    },
    featuresTitle: {
      fontSize: '1.5rem',
      color: '#2d3748',
      marginBottom: '25px',
      fontWeight: '600'
    },
    featureGrid: {
      display: 'grid',
      gap: '20px'
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      padding: '15px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      transition: 'transform 0.2s ease'
    },
    featureIcon: {
      width: '24px',
      height: '24px',
      background: '#667eea',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '12px',
      fontWeight: 'bold'
    },
    featureText: {
      color: '#4a5568',
      fontWeight: '500'
    },
    specsCard: {
      background: 'white',
      border: '2px solid #e2e8f0',
      padding: '40px',
      borderRadius: '20px'
    },
    specsTitle: {
      fontSize: '1.5rem',
      color: '#2d3748',
      marginBottom: '25px',
      fontWeight: '600'
    },
    specsGrid: {
      display: 'grid',
      gap: '15px'
    },
    specRow: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: '1px solid #f1f5f9'
    },
    specLabel: {
      color: '#718096',
      fontWeight: '500'
    },
    specValue: {
      color: '#2d3748',
      fontWeight: '600'
    },
    careSection: {
      background: 'linear-gradient(135deg, #fed7d7 0%, #feebc8 100%)',
      padding: '30px',
      borderRadius: '15px',
      marginTop: '30px'
    },
    careTitle: {
      fontSize: '1.2rem',
      color: '#744210',
      marginBottom: '15px',
      fontWeight: '600'
    },
    careText: {
      color: '#744210',
      lineHeight: '1.6'
    }
  };

  const features = [
    { icon: '✓', text: 'Premium cushioning for all-day comfort' },
    { icon: '♻', text: 'Eco-friendly materials & sustainable production' },
    { icon: '🛡', text: 'Water-resistant treatment protects elements' },
    { icon: '🌬', text: 'Breathable mesh lining keeps feet cool & dry' },
    { icon: '⚡', text: 'Lightweight design for maximum agility' },
    { icon: '👟', text: 'Advanced arch support technology' }
  ];

  const specifications = [
    { label: 'Upper Material', value: 'Genuine Leather & Textile' },
    { label: 'Outsole', value: 'Premium Rubber with Grip' },
    { label: 'Insole', value: 'Memory Foam Cushioning' },
    { label: 'Weight', value: '320g (Size US 9)' },
    { label: 'Closure', value: 'Traditional Lace-up' },
    { label: 'Available Sizes', value: 'US 6 - US 13' },
    { label: 'Width Options', value: 'Standard, Wide' },
    { label: 'Country of Origin', value: 'Vietnam' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Premium Footwear Excellence</h2>
        <p style={styles.subtitle}>
          Experience unparalleled comfort and style with our meticulously crafted shoes, 
          designed for those who demand both performance and sophistication.
        </p>
      </div>

      <div style={styles.tabContainer}>
        <button 
          style={{
            ...styles.tab,
            ...(activeSection === 'details' ? styles.activeTab : {})
          }}
          onClick={() => setActiveSection('details')}
        >
          Product Details
        </button>
        <button 
          style={{
            ...styles.tab,
            ...(activeSection === 'sizing' ? styles.activeTab : {})
          }}
          onClick={() => setActiveSection('sizing')}
        >
          Sizing Guide
        </button>
        <button 
          style={{
            ...styles.tab,
            ...(activeSection === 'care' ? styles.activeTab : {})
          }}
          onClick={() => setActiveSection('care')}
        >
          Care Instructions
        </button>
      </div>

      {activeSection === 'details' && (
        <div style={styles.contentGrid}>
          <div style={styles.featuresCard}>
            <h3 style={styles.featuresTitle}>Advanced Features</h3>
            <div style={styles.featureGrid}>
              {features.map((feature, index) => (
                <div key={index} style={styles.featureItem}>
                  <div style={styles.featureIcon}>{feature.icon}</div>
                  <span style={styles.featureText}>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.specsCard}>
            <h3 style={styles.specsTitle}>Technical Specifications</h3>
            <div style={styles.specsGrid}>
              {specifications.map((spec, index) => (
                <div key={index} style={styles.specRow}>
                  <span style={styles.specLabel}>{spec.label}</span>
                  <span style={styles.specValue}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'sizing' && (
        <div style={styles.featuresCard}>
          <h3 style={styles.featuresTitle}>Find Your Perfect Fit</h3>
          <p style={{color: '#4a5568', lineHeight: '1.6', marginBottom: '20px'}}>
            Our shoes run true to size. For the best fit, we recommend measuring your foot 
            and comparing with our detailed size chart. Most customers find their regular 
            size works perfectly.
          </p>
          <div style={styles.specsGrid}>
            <div style={styles.specRow}>
              <span style={styles.specLabel}>US Size</span>
              <span style={styles.specValue}>Foot Length (inches)</span>
            </div>
            {['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'].map((size, index) => (
              <div key={size} style={styles.specRow}>
                <span style={styles.specLabel}>{size}</span>
                <span style={styles.specValue}>{9 + index * 0.3}" - {9.3 + index * 0.3}"</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'care' && (
        <div>
          <div style={styles.contentGrid}>
            <div style={styles.featuresCard}>
              <h3 style={styles.featuresTitle}>Maintenance Guide</h3>
              <div style={styles.featureGrid}>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🧽</div>
                  <span style={styles.featureText}>Clean with soft brush and mild soap</span>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>💧</div>
                  <span style={styles.featureText}>Air dry naturally, avoid direct heat</span>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🛡</div>
                  <span style={styles.featureText}>Apply leather conditioner monthly</span>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>📦</div>
                  <span style={styles.featureText}>Store with shoe trees to maintain shape</span>
                </div>
              </div>
            </div>

            <div style={styles.specsCard}>
              <h3 style={styles.specsTitle}>Protection Tips</h3>
              <div style={styles.specsGrid}>
                <div style={styles.specRow}>
                  <span style={styles.specLabel}>Water Exposure</span>
                  <span style={styles.specValue}>Use waterproof spray</span>
                </div>
                <div style={styles.specRow}>
                  <span style={styles.specLabel}>Storage</span>
                  <span style={styles.specValue}>Cool, dry place</span>
                </div>
                <div style={styles.specRow}>
                  <span style={styles.specLabel}>Cleaning</span>
                  <span style={styles.specValue}>Gentle brush only</span>
                </div>
                <div style={styles.specRow}>
                  <span style={styles.specLabel}>Rotation</span>
                  <span style={styles.specValue}>24+ hours between wears</span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.careSection}>
            <h4 style={styles.careTitle}>Pro Care Tip</h4>
            <p style={styles.careText}>
              For extended longevity, rotate between multiple pairs of shoes and allow 
              each pair to air out for at least 24 hours between wears. This helps 
              maintain the shoe's structure and prevents odor buildup.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default DescriptionBox