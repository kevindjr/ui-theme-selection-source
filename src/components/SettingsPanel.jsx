import { useSettings } from "../context/SettingsContext";

function SettingsPanel() {
    const {
        theme,
        language,
        setTheme,
        setLanguage,
        resetSettings,
    } = useSettings();

    return (
        <div>
            <h2>Settings</h2>

            <div>
                <h3>Theme</h3>

                <button onClick={() => setTheme("light")}>
                    Light
                </button>

                <button onClick={() => setTheme("dark")}>
                    Dark
                </button>
            </div>

            <div>
                <h3>Language</h3>

                <button onClick={() => setLanguage("en")}>
                    EN
                </button>

                <button onClick={() => setLanguage("th")}>
                    TH
                </button>
            </div>

            <button onClick={resetSettings}>
                Reset
            </button>
        </div>
    );
}

export default SettingsPanel;