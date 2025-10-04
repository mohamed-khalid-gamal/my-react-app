import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageSwitcherProps {
  variant?: 'navbar' | 'footer' | 'dropdown';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ 
  variant = 'navbar',
  className = ''
}) => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setIsOpen(false);
    
    // Store preference
    localStorage.setItem('i18nextLng', langCode);
    
    // Update document direction
    const dir = langCode === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = langCode;
  };

  if (variant === 'dropdown') {
    return (
      <div className={`language-switcher-dropdown ${className}`} style={{ position: 'relative' }}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '8px',
            color: '#D4AF37',
            cursor: 'pointer',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.9rem',
            transition: 'all 0.3s ease',
            minWidth: '120px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)';
            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)';
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>{currentLanguage.flag}</span>
          <span>{currentLanguage.name}</span>
          <span style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>▼</span>
        </button>

        {isOpen && (
          <>
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 998
              }}
              onClick={() => setIsOpen(false)}
            />
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                left: 0,
                right: 0,
                background: 'linear-gradient(135deg, #1a1a1a 0%, #0f1115 100%)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
                zIndex: 999,
                animation: 'slideDown 0.2s ease-out'
              }}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 16px',
                    background: i18n.language === lang.code 
                      ? 'rgba(212, 175, 55, 0.2)' 
                      : 'transparent',
                    border: 'none',
                    color: i18n.language === lang.code ? '#D4AF37' : '#ffffff',
                    cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (i18n.language !== lang.code) {
                      e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (i18n.language !== lang.code) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>{lang.flag}</span>
                  <span>{lang.name}</span>
                  {i18n.language === lang.code && (
                    <span style={{ marginLeft: 'auto', color: '#D4AF37' }}>✓</span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}

        <style>
          {`
            @keyframes slideDown {
              from {
                opacity: 0;
                transform: translateY(-10px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>
      </div>
    );
  }

  // Simple toggle button for navbar
  return (
    <button
      onClick={() => changeLanguage(i18n.language === 'en' ? 'ar' : 'en')}
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        background: 'rgba(212, 175, 55, 0.1)',
        border: '1px solid rgba(212, 175, 55, 0.3)',
        borderRadius: '6px',
        color: '#D4AF37',
        cursor: 'pointer',
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.85rem',
        fontWeight: 500,
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      title={t('language.switch')}
      aria-label={t('language.switch')}
    >
      <span style={{ fontSize: '1.1rem' }}>
        {i18n.language === 'ar' ? '🇬🇧' : '🇸🇦'}
      </span>
      <span>{i18n.language === 'ar' ? 'EN' : 'ع'}</span>
    </button>
  );
};

export default LanguageSwitcher;
