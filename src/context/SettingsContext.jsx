import { createContext, useContext, useEffect, useState } from "react";


const SettingsContext = createContext();

export function SettingsProvider({ children }) {
    const [theme, setTheme] = useState("light");
    const [language, setLanguage] = useState("en");
    const [loading, setLoading] = useState(true);

    const resetSettings = () => {
        setTheme("light");
        setLanguage("en");
    }; 
    
    useEffect(() => {
        const loadSettings = async () => {
            const savedSettings = localStorage.getItem("app-settings");

            if (savedSettings) {
                const settings = JSON.parse(savedSettings);

                setTheme(settings.theme);
                setLanguage(settings.language);
            }

            setLoading(false);
        };

        loadSettings();
    }, []);

    useEffect(() => {
        if (loading) return;
        
        const settings = {
            theme,
            language,
        };

        localStorage.setItem("app-settings", JSON.stringify(settings));
    }, [theme, language]);

    return (
        <SettingsContext.Provider
            value={{
                theme,
                language,
                setTheme,
                setLanguage,
                resetSettings,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    return useContext(SettingsContext);
}