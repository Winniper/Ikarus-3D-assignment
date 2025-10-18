import React, { useState } from 'react';
import styled from 'styled-components';
import { useStyles } from '../context/StyleContext';

/**
 * Styled Components matching Figma design exactly
 */

// Main container for the entire product view
const ProductContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #3A3A3A;
  font-family: ${props => props.$fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  flex-direction: ${props => props.$isMobile ? 'column' : 'row'};
  
  /* Force all children to inherit font-family */
  * {
    font-family: inherit;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

// Left section containing gallery and main product view
const LeftSection = styled.div`
  flex: 1;
  display: flex;
  gap: 0;
  padding: ${props => props.$isMobile ? '0' : '24px'};
  flex-direction: ${props => props.$isMobile ? 'column' : 'row'};
  height: ${props => props.$isMobile ? '65vh' : 'auto'};
  min-height: ${props => props.$isMobile ? '65vh' : '0'};
  overflow: hidden;
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 0;
    height: 65vh;
    min-height: 65vh;
  }
`;

// Vertical gallery thumbnails
const GalleryThumbnails = styled.div`
  display: ${props => props.$isMobile ? 'none' : 'flex'};
  flex-direction: column;
  gap: ${props => props.$spacing}px;
  margin-right: 16px;
  justify-content: ${props => {
    if (props.$alignment === 'grid-center') return 'center';
    if (props.$alignment === 'grid-right') return 'flex-end';
    return 'flex-start';
  }};
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const ThumbnailImage = styled.div`
  width: 80px;
  height: 80px;
  background: white;
  border-radius: ${props => props.$borderRadius}px;
  cursor: pointer;
  overflow: hidden;
  border: ${props => props.$strokeWeight}px solid ${props => props.$active ? '#D95B43' : props.$strokeColor};
  transition: border-color 0.2s;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  &:hover {
    border-color: #D95B43;
  }
`;

// Main product view container
const MainProductView = styled.div`
  flex: 1;
  background: ${props => props.$bgColor};
  border-radius: ${props => props.$isMobile ? '0 0 24px 24px' : props.$cornerRadius + 'px'};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${props => props.$isMobile ? '40px 20px' : (props.$padding || 20) + 'px'};
  border: ${props => props.$strokeWeight}px solid ${props => props.$strokeColor};
  margin: 0;
  min-height: 0;
  
  @media (max-width: 768px) {
    border-radius: 0 0 24px 24px;
    margin: 0;
    padding: 40px 20px;
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
  transform: scale(${props => props.$zoom || 1}) rotate(${props => props.$rotation || 0}deg);
  transition: transform 0.3s ease;
  cursor: ${props => props.$isPanMode ? 'move' : 'default'};
`;

// View photos button (top-left)
const ViewPhotosButton = styled.button`
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 100;
  
  &:hover {
    background: rgba(0, 0, 0, 0.9);
  }
`;

// Control buttons stack (right side)
const ControlsStack = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 100;
`;

const ControlButton = styled.button`
  width: 40px;
  height: 40px;
  background: white;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  color: #333;
  transition: all 0.2s;
  
  &:hover {
    background: #F5F5F5;
    border-color: #D95B43;
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const ZoomIndicator = styled.div`
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  opacity: ${props => props.$visible ? 1 : 0};
  transition: opacity 0.3s;
  pointer-events: none;
  z-index: 10;
`;

// View in room button (bottom)
const ViewInRoomButton = styled.button`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background: white;
  border: 1px solid #E5E5E5;
  padding: 10px 20px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: #F9F9F9;
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

// Right section - Customization panel
const CustomizationPanel = styled.div`
  width: ${props => props.$isMobile ? '100%' : '420px'};
  height: ${props => props.$isMobile ? '35vh' : 'auto'};
  min-height: ${props => props.$isMobile ? '35vh' : 'auto'};
  max-height: ${props => props.$isMobile ? '35vh' : '100%'};
  background: white;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  border-radius: ${props => props.$isMobile ? '24px 24px 0 0' : '0'};
  box-shadow: ${props => props.$isMobile ? '0 -4px 20px rgba(0, 0, 0, 0.1)' : 'none'};
  
  @media (max-width: 768px) {
    width: 100%;
    height: 35vh;
    min-height: 35vh;
    max-height: 35vh;
    border-radius: 24px 24px 0 0;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  }
`;

// Panel header
const PanelHeader = styled.div`
  padding: 24px 24px 16px 24px;
  border-bottom: 1px solid #E5E5E5;
`;

const ProductTitle = styled.h1`
  font-family: ${props => props.$fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: ${props => Math.min(props.$fontSize * 1.5, 32)}px;
  font-weight: ${props => Math.min(props.$fontWeight + 200, 700)};
  color: #1A1A1A;
  margin: 0 0 8px 0;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: #F0F0F0;
  border-radius: 2px;
  margin-bottom: 16px;
  
  &::after {
    content: '';
    display: block;
    width: 60%;
    height: 100%;
    background: #D95B43;
    border-radius: 2px;
  }
`;

const CustomizeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0;
`;

const CustomizeTitle = styled.h2`
  font-family: ${props => props.$fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: ${props => props.$fontSize}px;
  font-weight: ${props => props.$fontWeight};
  color: #1A1A1A;
  margin: 0;
`;

const FilterIcon = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666;
  font-size: 20px;
`;

// Accordion sections
const AccordionSection = styled.div`
  border-bottom: 1px solid #E5E5E5;
`;

const AccordionHeader = styled.div`
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  background: ${props => props.$expanded ? '#FAF7F5' : 'white'};
  transition: background 0.2s;
  
  &:hover {
    background: #FAF7F5;
  }
`;

const AccordionTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
`;

const AccordionNumber = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #666;
`;

const AccordionLabel = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #1A1A1A;
`;

const AccordionValue = styled.span`
  font-size: 13px;
  color: #999;
  margin-right: auto;
  margin-left: 12px;
`;

const AccordionChevron = styled.span`
  font-size: 18px;
  color: #666;
  transition: transform 0.2s;
  transform: ${props => props.$expanded ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

const AccordionContent = styled.div`
  padding: ${props => props.$expanded ? '16px 24px 24px 24px' : '0 24px'};
  max-height: ${props => props.$expanded ? '500px' : '0'};
  overflow: hidden;
  transition: all 0.3s ease;
`;

// Material preview
const MaterialPreview = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

const MaterialImage = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 4px;
  background-color: ${props => props.$color};
  border: 1px solid #E5E5E5;
`;

const MaterialInfo = styled.div`
  flex: 1;
`;

const MaterialName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1A1A1A;
`;

const MaterialCategory = styled.div`
  font-size: 12px;
  color: #999;
  margin-top: 2px;
`;

// Color swatches
const SwatchSection = styled.div`
  margin-bottom: 20px;
`;

const SwatchLabel = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #999;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
`;

const SwatchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
`;

const ColorSwatch = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${props => props.$color};
  border: ${props => props.$selected ? '3px solid #1A1A1A' : '2px solid #E5E5E5'};
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  box-shadow: ${props => props.$selected ? '0 0 0 2px white, 0 0 0 4px #1A1A1A' : 'none'};
  
  &:hover {
    transform: scale(1.1);
    box-shadow: ${props => props.$selected 
      ? '0 0 0 2px white, 0 0 0 4px #1A1A1A' 
      : '0 0 0 2px white, 0 0 0 4px #999'};
  }
`;

// Price and CTA section
const PriceSection = styled.div`
  padding: 20px 24px;
  border-top: 1px solid #E5E5E5;
  margin-top: auto;
`;

const PriceContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const PriceLabel = styled.span`
  font-size: 14px;
  color: #666;
  font-weight: 500;
`;

const PriceValue = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CurrentPrice = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: #1A1A1A;
`;

const OriginalPrice = styled.span`
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: 14px 24px;
  background: ${props => props.$bgColor};
  color: ${props => props.$textColor};
  border: none;
  border-radius: ${props => props.$borderRadius}px;
  font-family: ${props => props.$fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: ${props => props.$fontSize}px;
  font-weight: ${props => props.$fontWeight};
  cursor: pointer;
  transition: all 0.2s;
  text-align: ${props => props.$alignment};
  box-shadow: ${props => {
    if (props.$shadow === 'small') return '0 2px 4px rgba(0,0,0,0.1)';
    if (props.$shadow === 'medium') return '0 4px 8px rgba(0,0,0,0.15)';
    if (props.$shadow === 'large') return '0 8px 16px rgba(0,0,0,0.2)';
    return 'none';
  }};
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;

// AR button for mobile
const ARButton = styled.button`
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 48px;
  height: 48px;
  background: white;
  border: 1px solid #E5E5E5;
  border-radius: 50%;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    display: flex;
  }
  
  &:hover {
    background: #F9F9F9;
  }
`;

/**
 * Main ProductDisplayCard Component
 */
const ProductDisplayCard = () => {
  const { styles, updateStyle } = useStyles();
  const [expandedSection, setExpandedSection] = useState('armFinish');
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isPanMode, setIsPanMode] = useState(false);
  const [showZoomIndicator, setShowZoomIndicator] = useState(false);

  // Sample product data
  const productData = {
    title: 'Cozy Lounge chair',
    price: 200,
    originalPrice: 245,
    mainImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=1200&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=1200&h=1200&fit=crop',
    ],
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleColorSelect = (color) => {
    updateStyle('selectedArmFinish', color);
  };

  // Control button handlers
  const handleFullscreen = () => {
    const element = document.querySelector('main') || document.body;
    if (!document.fullscreenElement) {
      element.requestFullscreen?.() || element.webkitRequestFullscreen?.();
    } else {
      document.exitFullscreen?.() || document.webkitExitFullscreen?.();
    }
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setIsPanMode(false);
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 3));
    setShowZoomIndicator(true);
    setTimeout(() => setShowZoomIndicator(false), 1500);
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5));
    setShowZoomIndicator(true);
    setTimeout(() => setShowZoomIndicator(false), 1500);
  };

  const isMobile = styles.layout_design === 'mobile';

  return (
    <ProductContainer $isMobile={isMobile} $fontFamily={styles.typography.fontFamily}>
      {/* Left Section - Gallery + Main Product View */}
      <LeftSection $isMobile={isMobile}>
        {/* Gallery Thumbnails */}
        <GalleryThumbnails
          $spacing={styles.gallery.spacing}
          $alignment={styles.gallery.alignment}
          $isMobile={isMobile}
        >
          {productData.thumbnails.map((thumb, idx) => (
            <ThumbnailImage
              key={idx}
              $active={activeImage === idx}
              $borderRadius={styles.gallery.borderRadius}
              $strokeColor={styles.stroke.color}
              $strokeWeight={styles.stroke.weight}
              onClick={() => setActiveImage(idx)}
            >
              <img src={thumb} alt={`View ${idx + 1}`} />
            </ThumbnailImage>
          ))}
        </GalleryThumbnails>

        {/* Main Product View */}
        <MainProductView
          $bgColor={styles.layout.sectionBackgroundColor}
          $cornerRadius={styles.layout.cardCornerRadius}
          $padding={styles.layout.containerPadding}
          $strokeColor={styles.stroke.color}
          $strokeWeight={styles.stroke.weight}
          $isMobile={isMobile}
        >
          <ZoomIndicator $visible={showZoomIndicator}>
            {Math.round(zoom * 100)}%
          </ZoomIndicator>

          <ViewPhotosButton>
            <span>📷</span>
            View photos
          </ViewPhotosButton>

          <ControlsStack>
            <ControlButton onClick={handleFullscreen} title="Fullscreen">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
              </svg>
            </ControlButton>
            <ControlButton onClick={handleRotate} title="Rotate 90°">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
              </svg>
            </ControlButton>
            <ControlButton onClick={handleReset} title="Reset View">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </ControlButton>
            <ControlButton onClick={handleZoomIn} title="Zoom In">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </ControlButton>
            <ControlButton onClick={handleZoomOut} title="Zoom Out">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </ControlButton>
          </ControlsStack>

          <ProductImage 
            src={productData.thumbnails[activeImage]} 
            alt={productData.title}
            $zoom={zoom}
            $rotation={rotation}
            $isPanMode={isPanMode}
          />

          <ViewInRoomButton>
            <span>⌖</span>
            View in your room
          </ViewInRoomButton>

          <ARButton>
            <span style={{ fontSize: '20px' }}>⌖</span>
          </ARButton>
        </MainProductView>
      </LeftSection>

      {/* Right Section - Customization Panel */}
      <CustomizationPanel $isMobile={isMobile}>
        <PanelHeader>
          <ProductTitle
            $fontFamily={styles.typography.fontFamily}
            $fontSize={styles.typography.fontSize}
            $fontWeight={styles.typography.fontWeight}
          >
            {productData.title}
          </ProductTitle>
          <ProgressBar />
          <CustomizeHeader>
            <CustomizeTitle
              $fontFamily={styles.typography.fontFamily}
              $fontSize={styles.typography.fontSize}
              $fontWeight={styles.typography.fontWeight}
            >
              Customize your Chair
            </CustomizeTitle>
            <FilterIcon>☰</FilterIcon>
          </CustomizeHeader>
        </PanelHeader>

        {/* Accordion Section 1 - Arms */}
        <AccordionSection>
          <AccordionHeader
            $expanded={expandedSection === 'arms'}
            onClick={() => toggleSection('arms')}
          >
            <AccordionTitle>
              <AccordionNumber>1.</AccordionNumber>
              <AccordionLabel>Arms</AccordionLabel>
              <AccordionValue>{styles.selectedArms}</AccordionValue>
            </AccordionTitle>
            <AccordionChevron $expanded={expandedSection === 'arms'}>
              ⌄
            </AccordionChevron>
          </AccordionHeader>
          <AccordionContent $expanded={expandedSection === 'arms'}>
            <div style={{ padding: '12px 0', color: '#666' }}>
              Arms selection options...
            </div>
          </AccordionContent>
        </AccordionSection>

        {/* Accordion Section 2 - Arm Finish */}
        <AccordionSection>
          <AccordionHeader
            $expanded={expandedSection === 'armFinish'}
            onClick={() => toggleSection('armFinish')}
          >
            <AccordionTitle>
              <AccordionNumber>2.</AccordionNumber>
              <AccordionLabel>Arms Finish</AccordionLabel>
              <AccordionValue>{styles.selectedArmFinish?.name}</AccordionValue>
            </AccordionTitle>
            <AccordionChevron $expanded={expandedSection === 'armFinish'}>
              ⌄
            </AccordionChevron>
          </AccordionHeader>
          <AccordionContent $expanded={expandedSection === 'armFinish'}>
            <MaterialPreview>
              <MaterialImage $color={styles.selectedArmFinish?.color} />
              <MaterialInfo>
                <MaterialName>{styles.selectedArmFinish?.name}</MaterialName>
                <MaterialCategory>{styles.selectedArmFinish?.category}</MaterialCategory>
              </MaterialInfo>
            </MaterialPreview>

            {/* Leather Swatches */}
            <SwatchSection>
              <SwatchLabel>LEATHER</SwatchLabel>
              <SwatchGrid>
                {styles.armFinishOptions.LEATHER.map((option, idx) => (
                  <ColorSwatch
                    key={idx}
                    $color={option.color}
                    $selected={styles.selectedArmFinish?.name === option.name}
                    onClick={() => handleColorSelect(option)}
                    title={option.name}
                  />
                ))}
              </SwatchGrid>
            </SwatchSection>

            {/* Silicon Swatches */}
            <SwatchSection>
              <SwatchLabel>SILICON</SwatchLabel>
              <SwatchGrid>
                {styles.armFinishOptions.SILICON.map((option, idx) => (
                  <ColorSwatch
                    key={idx}
                    $color={option.color}
                    $selected={styles.selectedArmFinish?.name === option.name}
                    onClick={() => handleColorSelect(option)}
                    title={option.name}
                  />
                ))}
              </SwatchGrid>
            </SwatchSection>
          </AccordionContent>
        </AccordionSection>

        {/* Accordion Section 3 - Legs Finish */}
        <AccordionSection>
          <AccordionHeader
            $expanded={expandedSection === 'legsFinish'}
            onClick={() => toggleSection('legsFinish')}
          >
            <AccordionTitle>
              <AccordionNumber>3.</AccordionNumber>
              <AccordionLabel>Legs Finish</AccordionLabel>
              <AccordionValue>{styles.selectedLegsFinish?.name}</AccordionValue>
            </AccordionTitle>
            <AccordionChevron $expanded={expandedSection === 'legsFinish'}>
              ⌄
            </AccordionChevron>
          </AccordionHeader>
          <AccordionContent $expanded={expandedSection === 'legsFinish'}>
            <MaterialPreview>
              <MaterialImage $color={styles.selectedLegsFinish?.color} />
              <MaterialInfo>
                <MaterialName>{styles.selectedLegsFinish?.name}</MaterialName>
                <MaterialCategory>ALUMINIUM</MaterialCategory>
              </MaterialInfo>
            </MaterialPreview>
          </AccordionContent>
        </AccordionSection>

        {/* Price and Add to Cart */}
        <PriceSection>
          <PriceContainer>
            <PriceLabel>Product Price</PriceLabel>
            <PriceValue>
              <CurrentPrice>$ {productData.price}</CurrentPrice>
              <OriginalPrice>$ {productData.originalPrice}</OriginalPrice>
            </PriceValue>
          </PriceContainer>
          <AddToCartButton
            $bgColor={styles.button.backgroundColor}
            $textColor={styles.button.textColor}
            $borderRadius={styles.button.borderRadius}
            $shadow={styles.button.shadow}
            $alignment={styles.button.alignment}
            $fontFamily={styles.typography.fontFamily}
            $fontSize={styles.typography.fontSize}
            $fontWeight={styles.typography.fontWeight}
          >
            Add to cart
          </AddToCartButton>
        </PriceSection>
      </CustomizationPanel>
    </ProductContainer>
  );
};

export default ProductDisplayCard;
