import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

interface CookieNoticeProps {
  onAccept: () => void;
  onDecline: () => void;
  onManagePreferences: () => void;
}

// Consent keys and helper functions
const COOKIE_CONSENT_KEY = 'cookie_consent_v1';

type ConsentValue = 'accepted' | 'declined' | 'customized' | null;

function getStoredConsent(): ConsentValue {
  if (typeof window === 'undefined') return null;
  try {
    const value = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'declined' || value === 'customized') {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

function setStoredConsent(value: ConsentValue) {
  if (typeof window === 'undefined') return;
  try {
    if (value) {
      localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } else {
      localStorage.removeItem(COOKIE_CONSENT_KEY);
    }
  } catch {}
}

// Modular hook for consent logic
export function useCookieConsent() {
  const [consent, setConsent] = useState<ConsentValue>(null);

  useEffect(() => {
    setConsent(getStoredConsent());
  }, []);

  const accept = () => {
    setStoredConsent('accepted');
    setConsent('accepted');
  };
  const decline = () => {
    setStoredConsent('declined');
    setConsent('declined');
  };
  const customize = () => {
    setStoredConsent('customized');
    setConsent('customized');
  };
  const reset = () => {
    setStoredConsent(null);
    setConsent(null);
  };

  return { consent, accept, decline, customize, reset };
}

export const CookieNotice = () => {
  const [showPreferences, setShowPreferences] = useState(false);
  const { consent, accept, decline, customize } = useCookieConsent();

  // Only show banner if no consent given
  if (consent) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4 md:p-6 z-50 w-full max-w-full sm:max-w-none">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-4">
            <div className="flex items-center gap-3 mb-2 md:mb-0">
              <Cookie className="w-6 h-6 text-gray-700" />
              <h2 className="text-base xs:text-lg font-semibold text-gray-900">Cookie-Hinweis</h2>
            </div>
            <p className="text-xs xs:text-sm text-gray-600 flex-1 mb-2 md:mb-0">
              Wir verwenden Cookies und ähnliche Technologien auf unserer Website und verarbeiten personenbezogene Daten von dir (z. B. IP-Adresse), um die Nutzung unserer Website zu analysieren und zu verbessern.{' '}
              <a
                href="/cookies"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Cookie-Richtlinien lesen
              </a>
            </p>
            <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowPreferences(true)}
                className="px-4 py-2 text-xs xs:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 min-w-[120px]"
              >
                Einstellungen verwalten
              </button>
              <button
                onClick={decline}
                className="px-4 py-2 text-xs xs:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 min-w-[120px]"
              >
                Ablehnen
              </button>
              <button
                onClick={accept}
                className="px-4 py-2 text-xs xs:text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 min-w-[120px]"
              >
                Akzeptieren
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Privacy Settings */}
      {showPreferences && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full relative">
            <h2 className="text-xl font-semibold mb-4">Privatsphäre-Einstellungen</h2>
            <p className="mb-4 text-gray-700">
              Wir verwenden Cookies und ähnliche Technologien auf unserer Website und verarbeiten personenbezogene Daten von dir (z. B. IP-Adresse), um die Nutzung unserer Website zu analysieren und zu verbessern. Die Datenverarbeitung kann auch erst in Folge gesetzter Cookies stattfinden. Wir teilen diese Daten mit Dritten, die wir in den Privatsphäre-Einstellungen benennen.
            </p>
            <div className="mb-4">
              <h3 className="font-medium mb-2">Verwendete Dienste:</h3>
              <ul className="list-disc list-inside text-gray-700">
                <li>
                  <span className="font-semibold">Google Analytics</span> (Google LLC, USA) – Zur Analyse des Nutzerverhaltens auf unserer Website
                </li>
                <li>
                  <span className="font-semibold">Google Tag Manager</span> (Google LLC, USA) – Zur Verwaltung von Website-Tags
                </li>
              </ul>
            </div>
            <p className="mb-6 text-gray-700">
              Die Datenverarbeitung kann mit deiner Einwilligung oder auf Basis eines berechtigten Interesses erfolgen, dem du in den Privatsphäre-Einstellungen widersprechen kannst.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
                onClick={() => setShowPreferences(false)}
              >
                Abbrechen
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={() => {
                  setShowPreferences(false);
                  customize();
                }}
              >
                Einstellungen speichern
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}; 