import React, { createContext, useState, useCallback } from 'react';

/**
 * StyleContext - Manages all customizable styles for the ProductDisplayCard
 * Provides central state management using React Context API
 */
export const StyleContext = createContext();

export const StyleProvider = ({ children }) => {
  // Initial state with all customizable properties matching the Figma design
  const [styles, setStyles] = useState({
    // Product customization state
    selectedArms: 'Fixed Arms',
    selectedArmFinish: {
      name: 'Leather Brown',
      category: 'LEATHER',
      color: '#8B6F47'
    },
    selectedLegsFinish: {
      name: 'Steel',
      category: 'ALUMINIUM',
      color: '#C0C0C0'
    },
    
    // Material options
    armFinishOptions: {
      LEATHER: [
        { name: 'Leather Brown', color: '#8B6F47', image: null },
        { name: 'Forest Green', color: '#4A6741', image: null },
        { name: 'Charcoal Gray', color: '#54616B', image: null },
        { name: 'Sage Green', color: '#87A96B', image: null },
        { name: 'Navy Blue', color: '#2F4858', image: null },
        { name: 'Plum Purple', color: '#6B5B7B', image: null },
        { name: 'Steel Blue', color: '#4A6572', image: null },
        { name: 'Burgundy', color: '#722F37', image: null },
        { name: 'Maroon', color: '#6D2E35', image: null },
        { name: 'Teal', color: '#3B8B8F', image: null },
      ],
      SILICON: [
        { name: 'Olive', color: '#5B5548', image: null },
        { name: 'Forest', color: '#4A6741', image: null },
        { name: 'Sage', color: '#6B8E6C', image: null },
        { name: 'Pine', color: '#5F7B66', image: null },
        { name: 'Purple', color: '#6B5B7B', image: null },
      ],
    },
    
    // UI state
    expandedSection: 'armFinish', // 'arms', 'armFinish', 'legsFinish'
    layout_design: 'desktop', // 'desktop' or 'mobile'
    
    // Legacy properties (keeping for compatibility)
    typography: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: 14,
    },
    button: {
      borderRadius: 4,
      shadow: 'none',
      alignment: 'left',
      backgroundColor: '#D95B43',
      textColor: '#FFFFFF',
    },
    gallery: {
      alignment: 'grid-left',
      spacing: 8,
      borderRadius: 0,
    },
    layout: {
      cardCornerRadius: 0,
      containerPadding: 0,
      sectionBackgroundColor: '#FFFFFF',
    },
    stroke: {
      color: '#E5E5E5',
      weight: 1,
    },
  });

  /**
   * Update a style property - supports both flat and nested properties
   * @param {string} category - Top-level category (e.g., 'selectedArmFinish', 'typography')
   * @param {string|any} property - Property name within the category, or the value if updating flat property
   * @param {any} value - New value (optional if property is the value)
   */
  const updateStyle = useCallback((category, property, value) => {
    setStyles((prevStyles) => {
      // If only two arguments, update flat property
      if (value === undefined) {
        return {
          ...prevStyles,
          [category]: property,
        };
      }
      // If three arguments, update nested property
      return {
        ...prevStyles,
        [category]: {
          ...prevStyles[category],
          [property]: value,
        },
      };
    });
  }, []);

  /**
   * Update multiple styles at once
   * @param {object} newStyles - Object with category and property updates
   */
  const updateStyles = useCallback((newStyles) => {
    setStyles((prevStyles) => ({
      ...prevStyles,
      ...newStyles,
    }));
  }, []);

  /**
   * Reset styles to initial state
   */
  const resetStyles = useCallback(() => {
    setStyles({
      // Product customization state
      selectedArms: 'Fixed Arms',
      selectedArmFinish: {
        name: 'Leather Brown',
        category: 'LEATHER',
        color: '#8B6F47'
      },
      selectedLegsFinish: {
        name: 'Steel',
        category: 'ALUMINIUM',
        color: '#C0C0C0'
      },
      
      // Material options
      armFinishOptions: {
        LEATHER: [
          { name: 'Leather Brown', color: '#8B6F47', image: null },
          { name: 'Forest Green', color: '#4A6741', image: null },
          { name: 'Charcoal Gray', color: '#54616B', image: null },
          { name: 'Sage Green', color: '#87A96B', image: null },
          { name: 'Navy Blue', color: '#2F4858', image: null },
          { name: 'Plum Purple', color: '#6B5B7B', image: null },
          { name: 'Steel Blue', color: '#4A6572', image: null },
          { name: 'Burgundy', color: '#722F37', image: null },
          { name: 'Maroon', color: '#6D2E35', image: null },
          { name: 'Teal', color: '#3B8B8F', image: null },
        ],
        SILICON: [
          { name: 'Olive', color: '#5B5548', image: null },
          { name: 'Forest', color: '#4A6741', image: null },
          { name: 'Sage', color: '#6B8E6C', image: null },
          { name: 'Pine', color: '#5F7B66', image: null },
          { name: 'Purple', color: '#6B5B7B', image: null },
        ],
      },
      
      // UI state
      expandedSection: 'armFinish',
      layout_design: 'desktop',
      
      // Legacy properties (keeping for compatibility)
      typography: {
        fontFamily: 'Inter',
        fontWeight: 400,
        fontSize: 14,
      },
      button: {
        borderRadius: 4,
        shadow: 'none',
        alignment: 'left',
        backgroundColor: '#D95B43',
        textColor: '#FFFFFF',
      },
      gallery: {
        alignment: 'grid-left',
        spacing: 8,
        borderRadius: 0,
      },
      layout: {
        cardCornerRadius: 0,
        containerPadding: 0,
        sectionBackgroundColor: '#FFFFFF',
      },
      stroke: {
        color: '#E5E5E5',
        weight: 1,
      },
    });
  }, []);

  /**
   * Export current styles as JSON
   */
  const exportStyles = useCallback(() => {
    return JSON.stringify(styles, null, 2);
  }, [styles]);

  /**
   * Download styles as JSON file
   */
  const downloadStyles = useCallback(() => {
    const dataStr = JSON.stringify(styles, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ui-styles.json';
    link.click();
    URL.revokeObjectURL(url);
  }, [styles]);

  const value = {
    styles,
    updateStyle,
    updateStyles,
    resetStyles,
    exportStyles,
    downloadStyles,
  };

  return (
    <StyleContext.Provider value={value}>
      {children}
    </StyleContext.Provider>
  );
};

/**
 * Custom hook to use StyleContext
 */
export const useStyles = () => {
  const context = React.useContext(StyleContext);
  if (!context) {
    throw new Error('useStyles must be used within a StyleProvider');
  }
  return context;
};
