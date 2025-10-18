import React, { useState } from 'react';
import styled from 'styled-components';
import { useStyles } from '../context/StyleContext';

/**
 * Dynamic UI Editor Component
 * Provides comprehensive controls for customizing the product display in real-time
 */

// Editor Container
const EditorContainer = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
  overflow-y: auto;
  padding: 24px;
  font-family: 'Inter', sans-serif;
  
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const EditorHeader = styled.div`
  margin-bottom: 32px;
  padding: 32px;
  margin: -24px -24px 32px -24px;
  background: #6366f1;
  border-radius: 0;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    margin: -16px -16px 24px -16px;
    padding: 24px 16px;
  }
`;

const EditorTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #FFFFFF;
  margin: 0 0 8px 0;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

const EditorSubtitle = styled.p`
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  position: relative;
  z-index: 1;
  font-weight: 400;
  letter-spacing: 0.3px;
  
  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

// Section Styles
const Section = styled.div`
  margin-bottom: 24px;
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid #e9ecef;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 20px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #1A1A1A;
  margin: 0 0 20px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &::before {
    content: '';
    width: 4px;
    height: 18px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 2px;
  }
`;

const ControlGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #E5E5E5;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
  
  &:focus {
    outline: none;
    border-color: #D95B43;
    box-shadow: 0 0 0 3px rgba(217, 91, 67, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #E5E5E5;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  
  &:focus {
    outline: none;
    border-color: #D95B43;
    box-shadow: 0 0 0 3px rgba(217, 91, 67, 0.1);
  }
`;

const RangeInput = styled.input`
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #E5E5E5;
  outline: none;
  -webkit-appearance: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #D95B43;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      transform: scale(1.2);
    }
  }
  
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #D95B43;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
    
    &:hover {
      transform: scale(1.2);
    }
  }
`;

const RangeValue = styled.span`
  display: inline-block;
  min-width: 40px;
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  color: #666;
`;

const RangeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ColorInput = styled.input`
  width: 60px;
  height: 40px;
  border: 1px solid #E5E5E5;
  border-radius: 6px;
  cursor: pointer;
  
  &::-webkit-color-swatch-wrapper {
    padding: 4px;
  }
  
  &::-webkit-color-swatch {
    border: none;
    border-radius: 4px;
  }
`;

const ColorContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ColorValue = styled.span`
  font-size: 13px;
  font-family: 'Courier New', monospace;
  color: #666;
  flex: 1;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const OptionButton = styled.button`
  padding: 8px 16px;
  border: 2px solid ${props => props.$active ? '#D95B43' : '#E5E5E5'};
  background: ${props => props.$active ? '#FFF5F3' : 'white'};
  color: ${props => props.$active ? '#D95B43' : '#666'};
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
  
  &:hover {
    border-color: #D95B43;
    background: #FFF5F3;
  }
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 12px 20px;
  background: ${props => props.$primary ? '#D95B43' : '#F5F5F5'};
  color: ${props => props.$primary ? 'white' : '#333'};
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
  margin-bottom: 8px;
  
  &:hover {
    background: ${props => props.$primary ? '#C24B35' : '#E5E5E5'};
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #E5E5E5;
  margin: 24px 0;
`;

const Editor = () => {
  const { styles, updateStyle, exportStyles, resetStyles } = useStyles();
  const [activeTab, setActiveTab] = useState('typography');

  const handleExport = () => {
    const json = exportStyles();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `furniture-config-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all customizations to default?')) {
      resetStyles();
    }
  };

  return (
    <EditorContainer>
      <EditorHeader>
        <EditorTitle>
          UI Customization Editor
        </EditorTitle>
        <EditorSubtitle>
          Customize your product display in real-time with powerful controls
        </EditorSubtitle>
      </EditorHeader>

      {/* Typography Section */}
      <Section>
        <SectionTitle>Typography</SectionTitle>
        
        <ControlGroup>
          <Label>Font Family</Label>
          <Select
            value={styles.typography.fontFamily}
            onChange={(e) => updateStyle('typography', 'fontFamily', e.target.value)}
          >
            <option value="Inter">Inter</option>
            <option value="Roboto">Roboto</option>
            <option value="Poppins">Poppins</option>
            <option value="Open Sans">Open Sans</option>
            <option value="Lato">Lato</option>
          </Select>
        </ControlGroup>

        <ControlGroup>
          <Label>Font Weight</Label>
          <ButtonGroup>
            {[300, 400, 500, 600, 700].map((weight) => (
              <OptionButton
                key={weight}
                $active={styles.typography.fontWeight === weight}
                onClick={() => updateStyle('typography', 'fontWeight', weight)}
              >
                {weight}
              </OptionButton>
            ))}
          </ButtonGroup>
        </ControlGroup>

        <ControlGroup>
          <Label>Font Size (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="10"
              max="60"
              value={styles.typography.fontSize}
              onChange={(e) => updateStyle('typography', 'fontSize', parseInt(e.target.value))}
            />
            <RangeValue>{styles.typography.fontSize}px</RangeValue>
          </RangeContainer>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Button Section */}
      <Section>
        <SectionTitle>Button Styles</SectionTitle>

        <ControlGroup>
          <Label>Border Radius (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="0"
              max="30"
              value={styles.button.borderRadius}
              onChange={(e) => updateStyle('button', 'borderRadius', parseInt(e.target.value))}
            />
            <RangeValue>{styles.button.borderRadius}px</RangeValue>
          </RangeContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Shadow</Label>
          <ButtonGroup>
            {['none', 'small', 'medium', 'large'].map((shadow) => (
              <OptionButton
                key={shadow}
                $active={styles.button.shadow === shadow}
                onClick={() => updateStyle('button', 'shadow', shadow)}
              >
                {shadow.charAt(0).toUpperCase() + shadow.slice(1)}
              </OptionButton>
            ))}
          </ButtonGroup>
        </ControlGroup>

        <ControlGroup>
          <Label>Alignment</Label>
          <ButtonGroup>
            {['left', 'center', 'right'].map((align) => (
              <OptionButton
                key={align}
                $active={styles.button.alignment === align}
                onClick={() => updateStyle('button', 'alignment', align)}
              >
                {align.charAt(0).toUpperCase() + align.slice(1)}
              </OptionButton>
            ))}
          </ButtonGroup>
        </ControlGroup>

        <ControlGroup>
          <Label>Background Color</Label>
          <ColorContainer>
            <ColorInput
              type="color"
              value={styles.button.backgroundColor}
              onChange={(e) => updateStyle('button', 'backgroundColor', e.target.value)}
            />
            <ColorValue>{styles.button.backgroundColor}</ColorValue>
          </ColorContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Text Color</Label>
          <ColorContainer>
            <ColorInput
              type="color"
              value={styles.button.textColor}
              onChange={(e) => updateStyle('button', 'textColor', e.target.value)}
            />
            <ColorValue>{styles.button.textColor}</ColorValue>
          </ColorContainer>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Gallery Section */}
      <Section>
        <SectionTitle>Gallery / Images</SectionTitle>

        <ControlGroup>
          <Label>Gallery Alignment</Label>
          <ButtonGroup>
            {['grid-left', 'grid-center', 'grid-right'].map((align) => (
              <OptionButton
                key={align}
                $active={styles.gallery.alignment === align}
                onClick={() => updateStyle('gallery', 'alignment', align)}
              >
                {align.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </OptionButton>
            ))}
          </ButtonGroup>
        </ControlGroup>

        <ControlGroup>
          <Label>Spacing between Images (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="0"
              max="30"
              value={styles.gallery.spacing}
              onChange={(e) => updateStyle('gallery', 'spacing', parseInt(e.target.value))}
            />
            <RangeValue>{styles.gallery.spacing}px</RangeValue>
          </RangeContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Image Border Radius (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="0"
              max="30"
              value={styles.gallery.borderRadius}
              onChange={(e) => updateStyle('gallery', 'borderRadius', parseInt(e.target.value))}
            />
            <RangeValue>{styles.gallery.borderRadius}px</RangeValue>
          </RangeContainer>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Layout Section */}
      <Section>
        <SectionTitle>General Layout</SectionTitle>

        <ControlGroup>
          <Label>Card Corner Radius (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="0"
              max="30"
              value={styles.layout.cardCornerRadius}
              onChange={(e) => updateStyle('layout', 'cardCornerRadius', parseInt(e.target.value))}
            />
            <RangeValue>{styles.layout.cardCornerRadius}px</RangeValue>
          </RangeContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Container Padding (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="10"
              max="50"
              value={styles.layout.containerPadding}
              onChange={(e) => updateStyle('layout', 'containerPadding', parseInt(e.target.value))}
            />
            <RangeValue>{styles.layout.containerPadding}px</RangeValue>
          </RangeContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Section Background Color</Label>
          <ColorContainer>
            <ColorInput
              type="color"
              value={styles.layout.sectionBackgroundColor}
              onChange={(e) => updateStyle('layout', 'sectionBackgroundColor', e.target.value)}
            />
            <ColorValue>{styles.layout.sectionBackgroundColor}</ColorValue>
          </ColorContainer>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Stroke/Border Section */}
      <Section>
        <SectionTitle>Stroke / Border</SectionTitle>

        <ControlGroup>
          <Label>Stroke Color</Label>
          <ColorContainer>
            <ColorInput
              type="color"
              value={styles.stroke.color}
              onChange={(e) => updateStyle('stroke', 'color', e.target.value)}
            />
            <ColorValue>{styles.stroke.color}</ColorValue>
          </ColorContainer>
        </ControlGroup>

        <ControlGroup>
          <Label>Stroke Weight (px)</Label>
          <RangeContainer>
            <RangeInput
              type="range"
              min="0"
              max="5"
              value={styles.stroke.weight}
              onChange={(e) => updateStyle('stroke', 'weight', parseInt(e.target.value))}
            />
            <RangeValue>{styles.stroke.weight}px</RangeValue>
          </RangeContainer>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Layout Switching */}
      <Section>
        <SectionTitle>Layout Design</SectionTitle>

        <ControlGroup>
          <Label>View Mode</Label>
          <ButtonGroup>
            <OptionButton
              $active={styles.layout_design === 'desktop'}
              onClick={() => updateStyle('layout_design', 'desktop')}
              style={{ flex: 1 }}
            >
              🖥️ Desktop
            </OptionButton>
            <OptionButton
              $active={styles.layout_design === 'mobile'}
              onClick={() => updateStyle('layout_design', 'mobile')}
              style={{ flex: 1 }}
            >
              📱 Mobile
            </OptionButton>
          </ButtonGroup>
        </ControlGroup>
      </Section>

      <Divider />

      {/* Export/Reset Actions */}
      <Section>
        <SectionTitle>Actions</SectionTitle>
        
        <ActionButton $primary onClick={handleExport}>
          📥 Export Configuration (JSON)
        </ActionButton>
        
        <ActionButton onClick={handleReset}>
          🔄 Reset to Default
        </ActionButton>
      </Section>
    </EditorContainer>
  );
};

export default Editor;
