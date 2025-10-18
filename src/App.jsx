import React from 'react';
import styled from 'styled-components';
import { StyleProvider, useStyles } from './context/StyleContext';
import ProductDisplayCard from './components/ProductDisplayCard';
import Editor from './components/Editor';

/**
 * Main App Component with Split-Screen Layout
 * Left: Product Display (Preview) - 60%
 * Right: Dynamic UI Editor - 40%
 */

const AppContainer = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const PreviewSection = styled.div`
  flex: 0 0 60%;
  height: 100%;
  overflow: hidden;
  background: #3A3A3A;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 1024px) {
    flex: 1;
    min-height: 50vh;
  }
`;

const PhoneFrame = styled.div`
  width: min(420px, 90vw);
  height: min(90vh, 900px);
  min-height: 600px;
  background: #1a1a1a;
  border-radius: clamp(30px, 4vw, 45px);
  padding: clamp(10px, 1.5vw, 14px);
  box-shadow: 
    0 0 0 2px #2a2a2a,
    0 0 0 clamp(6px, 1vw, 10px) #1a1a1a,
    0 25px 70px rgba(0, 0, 0, 0.6),
    inset 0 0 8px rgba(255, 255, 255, 0.1);
  position: relative;
  display: flex;
  flex-direction: column;
  
  /* Notch */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: clamp(120px, 35%, 160px);
    height: clamp(24px, 3vh, 30px);
    background: #1a1a1a;
    border-radius: 0 0 clamp(16px, 2vw, 22px) clamp(16px, 2vw, 22px);
    z-index: 10;
  }
  
  /* Camera */
  &::after {
    content: '';
    position: absolute;
    top: clamp(8px, 1.2vh, 11px);
    left: 50%;
    transform: translateX(-50%);
    width: clamp(8px, 1vw, 11px);
    height: clamp(8px, 1vw, 11px);
    background: #0a0a0a;
    border-radius: 50%;
    z-index: 11;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
  }
  
  @media (max-width: 1400px) {
    width: min(380px, 85vw);
    height: min(85vh, 800px);
    min-height: 550px;
  }
  
  @media (max-width: 1024px) {
    width: min(360px, 80vw);
    height: min(80vh, 750px);
    min-height: 500px;
  }
  
  @media (max-width: 768px) {
    width: min(340px, 90vw);
    height: min(75vh, 700px);
    min-height: 450px;
  }
`;

const PhoneScreen = styled.div`
  flex: 1;
  background: white;
  border-radius: clamp(28px, 3.5vw, 35px);
  overflow: hidden;
  position: relative;
`;

const DesktopView = styled.div`
  width: 100%;
  height: 100%;
`;

const EditorSection = styled.div`
  flex: 0 0 40%;
  height: 100%;
  overflow: hidden;
  background: white;
  border-left: 2px solid #E5E5E5;
  
  @media (max-width: 1024px) {
    flex: 1;
    min-height: 50vh;
    border-left: none;
    border-top: 2px solid #E5E5E5;
  }
`;

function AppContent() {
  const { styles } = useStyles();
  const isMobile = styles.layout_design === 'mobile';

  return (
    <AppContainer>
      <PreviewSection>
        {isMobile ? (
          <PhoneFrame>
            <PhoneScreen>
              <ProductDisplayCard />
            </PhoneScreen>
          </PhoneFrame>
        ) : (
          <DesktopView>
            <ProductDisplayCard />
          </DesktopView>
        )}
      </PreviewSection>
      <EditorSection>
        <Editor />
      </EditorSection>
    </AppContainer>
  );
}

function App() {
  return (
    <StyleProvider>
      <AppContent />
    </StyleProvider>
  );
}

export default App;
