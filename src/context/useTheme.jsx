import { createContext, useState } from "react";

export const ThemeContext = createContext(null)

function ThemContextProvider({children}) {
    const [ theme, setTheme ] = useState('light')

    function toggleTheme() {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
    }

    const value = { theme, toggleTheme }
     
    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemContextProvider