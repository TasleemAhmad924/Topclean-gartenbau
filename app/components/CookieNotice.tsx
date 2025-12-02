'use client';

import React, { useState, useEffect } from 'react';
import { Cookie, X, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';

// Consent keys and helper functions
const COOKIE_CONSENT_KEY = 'cookie_consent_v1';

// Updated type to support granular consent
type ConsentState = {
    essential: boolean;
    statistics: boolean;
    marketing: boolean;
    timestamp: string;
} | null;

function getStoredConsent(): ConsentState {
    if (typeof window === 'undefined') return null;
    try {
        const value = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (value) {
            return JSON.parse(value);
        }
        return null;
    } catch {
        return null;
    }
}

function setStoredConsent(value: ConsentState) {
    if (typeof window === 'undefined') return;
    try {
        if (value) {
            localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(value));
        } else {
            localStorage.removeItem(COOKIE_CONSENT_KEY);
        }
    } catch { }
}

export function useCookieConsent() {
    const [consent, setConsent] = useState<ConsentState>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setConsent(getStoredConsent());
        setIsLoaded(true);
    }, []);

    const acceptAll = () => {
        const newState: ConsentState = {
            essential: true,
            statistics: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };
        setStoredConsent(newState);
        setConsent(newState);
    };

    const declineAll = () => {
        const newState: ConsentState = {
            essential: true,
            statistics: false,
            marketing: false,
            timestamp: new Date().toISOString()
        };
        setStoredConsent(newState);
        setConsent(newState);
    };

    const savePreferences = (statistics: boolean) => {
        const newState: ConsentState = {
            essential: true,
            statistics: statistics,
            marketing: false, // Default to false if not explicitly asked
            timestamp: new Date().toISOString()
        };
        setStoredConsent(newState);
        setConsent(newState);
    };

    return { consent, acceptAll, declineAll, savePreferences, isLoaded };
}

// Reusable Toggle Component
const Toggle = ({ checked, onChange, disabled = false }: { checked: boolean; onChange?: () => void; disabled?: boolean }) => (
    <button
        onClick={onChange}
        disabled={disabled}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#1A2E22] focus:ring-offset-2 ${checked ? 'bg-[#1A2E22]' : 'bg-gray-200'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
        <span className={`${checked ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition`} />
    </button>
);

const CookieNotice = () => {
    const { consent, acceptAll, declineAll, savePreferences, isLoaded } = useCookieConsent();
    const [isVisible, setIsVisible] = useState(false);
    const [showPreferences, setShowPreferences] = useState(false);

    // Local state for the preferences modal
    const [statsEnabled, setStatsEnabled] = useState(false);
    const [showAnalyticsDetails, setShowAnalyticsDetails] = useState(false);

    useEffect(() => {
        if (isLoaded && !consent) {
            const timer = setTimeout(() => setIsVisible(true), 500);
            return () => clearTimeout(timer);
        } else {
            setIsVisible(false);
        }

        if (consent) {
            setStatsEnabled(consent.statistics);
        }
    }, [isLoaded, consent]);

    if (!isLoaded || (consent && !showPreferences)) return null;

    return (
        <>
            {/* Main Banner */}
            {!consent && (
                <div
                    className={`fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-[60] transition-all duration-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'
                        }`}
                >
                    <div className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-2xl shadow-xl p-6 md:p-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-[#F2F2EE] rounded-full shrink-0">
                                <Cookie className="w-6 h-6 text-[#1A2E22]" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-[#1A2E22] mb-2">
                                    Cookie-Einstellungen
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Wir bei <strong>Topclean Garten- & Landschaftsbau</strong> nutzen Cookies, um Ihr Erlebnis auf unserer Website zu verbessern. Einige sind notwendig, andere helfen uns, unser Angebot zu optimieren.
                                    <br />
                                    <span className="inline-flex flex-wrap gap-x-4 mt-2">
                                        <Link href="/datenschutz" className="text-[#1A2E22] underline hover:text-[#D4E87C] transition-colors font-medium">
                                            Datenschutzerklärung lesen
                                        </Link>
                                        <Link href="/impressum" className="text-[#1A2E22] underline hover:text-[#D4E87C] transition-colors font-medium">
                                            Impressum
                                        </Link>
                                    </span>
                                </p>

                                <div className="flex flex-col gap-2 pt-2">
                                    <button
                                        onClick={acceptAll}
                                        className="w-full bg-[#1A2E22] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-black hover:scale-[1.02] transition-all duration-200 shadow-sm"
                                    >
                                        Akzeptieren
                                    </button>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <button
                                            onClick={declineAll}
                                            className="flex-1 bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 hover:text-[#1A2E22] transition-all duration-200"
                                        >
                                            Nur notwendige
                                        </button>
                                        <button
                                            onClick={() => setShowPreferences(true)}
                                            className="flex-1 bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 hover:text-[#1A2E22] transition-all duration-200"
                                        >
                                            Einstellungen
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal for Privacy Settings */}
            {showPreferences && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[70] p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col relative animate-in zoom-in-95 duration-200">

                        {/* Header */}
                        <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center shrink-0">
                            <h2 className="text-2xl font-bold text-[#1A2E22]">Privatsphäre-Einstellungen</h2>
                            <button
                                onClick={() => setShowPreferences(false)}
                                className="p-2 text-gray-400 hover:text-[#1A2E22] transition-colors rounded-full hover:bg-gray-100"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
                            <p className="mb-6 text-gray-600 text-sm leading-relaxed">
                                Wir verwenden Cookies und ähnliche Technologien auf unserer Website und verarbeiten personenbezogene Daten von dir (z. B. IP-Adresse), um die Nutzung unserer Website zu analysieren und zu verbessern. Die Datenverarbeitung kann auch erst in Folge gesetzter Cookies stattfinden. Wir teilen diese Daten mit Dritten, die wir in den Privatsphäre-Einstellungen benennen.
                            </p>

                            {/* Verwendete Dienste */}
                            <div className="mb-8">
                                <h3 className="font-bold text-[#1A2E22] mb-4 text-sm uppercase tracking-wide">Verwendete Dienste:</h3>
                                <div className="space-y-6">
                                    {/* Google Analytics */}
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <span className="font-bold text-[#1A2E22] block text-base">Google Analytics</span>
                                            <span className="text-sm text-gray-600 block mt-1">Google LLC, USA – Zur Analyse des Nutzerverhaltens auf unserer Website</span>
                                        </div>
                                        <Toggle checked={statsEnabled} onChange={() => setStatsEnabled(!statsEnabled)} />
                                    </div>

                                    {/* Google Tag Manager */}
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <span className="font-bold text-[#1A2E22] block text-base">Google Tag Manager</span>
                                            <span className="text-sm text-gray-600 block mt-1">Google LLC, USA – Zur Verwaltung von Website-Tags</span>
                                        </div>
                                        <Toggle checked={statsEnabled} onChange={() => setStatsEnabled(!statsEnabled)} />
                                    </div>
                                </div>
                            </div>

                            {/* Google Consent Mode */}
                            <div className="mb-8">
                                <h3 className="font-bold text-[#1A2E22] mb-3 text-lg">Google Consent Mode</h3>
                                <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                                    <p>Wir nutzen den Google Consent Mode, um sicherzustellen, dass Google-Dienste nur mit deiner Zustimmung Daten verarbeiten.</p>
                                    <p>Der Google Consent Mode ist ein Standard für die Einholung von Einwilligungen zur Verarbeitung personenbezogener Daten und zum Setzen von Cookies durch teilnehmende Partner. Es besteht die Möglichkeit Einwilligungen zur Datenverarbeitung für definierte Zwecke zu erteilen, sodass auf dieser Website eingesetzte Google-Services und die mit Google Tag integrierten Tags von Drittanbietern Daten nur im gewünschten Maße verarbeiten können.</p>
                                    <p>Wenn du nicht einwilligst, erhältst du ein Service, der für dich weniger personalisiert ist. Die wichtigsten Leistungen bleiben jedoch dieselben und es gibt keine fehlenden Features, die nicht unbedingt deine Einwilligung erfordern.</p>
                                    <p>Unabhängig davon besteht im Abschnitt "Nicht standardisierte Datenverarbeitung" die Möglichkeit, in den Einsatz von Services einzuwilligen oder das Recht auf Widerspruch gegen berechtigte Interessen auszuüben. Einzelheiten zur spezifischen Datenverarbeitung sind in dem benannten Abschnitt zu finden.</p>
                                    <p>Weitere Informationen zur Verarbeitung personenbezogener Daten durch Google und Partner findest du <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#1A2E22] underline hover:text-[#D4E87C]">hier</a>.</p>
                                </div>
                            </div>

                            {/* Datenverarbeitung */}
                            <div className="mb-8">
                                <h3 className="font-bold text-[#1A2E22] mb-3 text-lg">Datenverarbeitung</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Die Datenverarbeitung kann mit deiner Einwilligung oder auf Basis eines berechtigten Interesses erfolgen, dem du in den Privatsphäre-Einstellungen widersprechen kannst. Die Datenverarbeitung kann auch erst in Folge gesetzter Cookies stattfinden. Wir teilen diese Daten mit Dritten, die wir in den Privatsphäre-Einstellungen benennen.
                                </p>
                            </div>

                            {/* Drittland-Übermittlungen */}
                            <div className="mb-8">
                                <h3 className="font-bold text-[#1A2E22] mb-3 text-lg">Drittland-Übermittlungen</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Einige der von uns verwendeten Dienste übermitteln personenbezogene Daten in Drittländer außerhalb des Europäischen Wirtschaftsraums (EWR). Die Kommission der Europäischen Union hat für einige Drittländer ein Angemessenheitsbeschluss erlassen. In anderen Fällen erfolgt die Übermittlung auf Grundlage von Standardvertragsklauseln oder anderen geeigneten Garantien.
                                </p>
                            </div>

                            {/* Cookie-Einstellungen (Toggles) */}
                            <div className="mb-8">
                                <h3 className="font-bold text-[#1A2E22] mb-4 text-lg">Cookie-Einstellungen</h3>

                                {/* Essential */}
                                <div className="border border-gray-200 rounded-xl p-4 mb-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-bold text-[#1A2E22]">Essenzielle Services</span>
                                        <Toggle checked={true} disabled={true} />
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden.
                                    </p>
                                </div>

                                {/* Statistics */}
                                <div className="border border-gray-200 rounded-xl p-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-bold text-[#1A2E22]">Statistik-Services</span>
                                        <Toggle checked={statsEnabled} onChange={() => setStatsEnabled(!statsEnabled)} />
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3">
                                        Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren.
                                    </p>

                                    {/* Collapsible Details */}
                                    <div className="mt-2">
                                        <button
                                            onClick={() => setShowAnalyticsDetails(!showAnalyticsDetails)}
                                            className="flex items-center gap-1 text-xs font-semibold text-[#1A2E22] hover:underline"
                                        >
                                            {showAnalyticsDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                            Details zu Google Analytics
                                        </button>

                                        {showAnalyticsDetails && (
                                            <div className="mt-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-600 leading-relaxed">
                                                Google Analytics ist ein Webanalysedienst von Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA ("Google"). Google Analytics verwendet sogenannte "Cookies", Textdateien, die auf Ihrem Computer gespeichert werden und die eine Analyse der Benutzung der Website durch Sie ermöglichen. Die durch das Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert. Im Falle der Aktivierung der IP-Anonymisierung auf dieser Website, wird Ihre IP-Adresse von Google jedoch innerhalb von Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum zuvor gekürzt. Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort gekürzt. Im Auftrag des Betreibers dieser Website wird Google diese Informationen benutzen, um Ihre Nutzung der Website auszuwerten, um Reports über die Websiteaktivitäten zusammenzustellen und um weitere mit der Websitenutzung und der Internetnutzung verbundene Dienstleistungen gegenüber dem Websitebetreiber zu erbringen. Die im Rahmen von Google Analytics von Ihrem Browser übermittelte IP-Adresse wird nicht mit anderen Daten von Google zusammengeführt.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Under 16 Notice */}
                            <div className="bg-[#D4E87C]/10 border border-[#D4E87C] rounded-xl p-4 mb-4">
                                <p className="text-xs text-[#1A2E22] text-center font-medium">
                                    <strong>Du bist unter 16 Jahre alt?</strong> Dann kannst du nicht in optionale Services einwilligen. Bitte bitte deine Eltern oder Erziehungsberechtigten, diese Einwilligung mit dir zu treffen.
                                </p>
                            </div>

                            {/* Links */}
                            <div className="flex justify-center gap-6 text-sm">
                                <Link href="/datenschutz" className="text-[#1A2E22] underline hover:text-[#D4E87C] transition-colors">
                                    Datenschutzerklärung
                                </Link>
                                <Link href="/impressum" className="text-[#1A2E22] underline hover:text-[#D4E87C] transition-colors">
                                    Impressum
                                </Link>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-end shrink-0 bg-white rounded-b-2xl">
                            <button
                                className="px-5 py-2.5 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                                onClick={() => setShowPreferences(false)}
                            >
                                Abbrechen
                            </button>
                            <button
                                className="bg-[#1A2E22] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-black hover:scale-[1.02] transition-all duration-200 shadow-sm"
                                onClick={() => {
                                    savePreferences(statsEnabled);
                                    setShowPreferences(false);
                                }}
                            >
                                Auswahl übernehmen
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CookieNotice;
