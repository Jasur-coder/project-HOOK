import { createContext, useState } from "react";

export const LanguageContext = createContext(null)

function LanguageContextProvider({children}) {
    const [ lang, setLang ] = useState('rus')

    // function toggleLanguage() {
    //     setLang(prevLanguage => (prevLanguage === 'uz' ? 'rus' : 'uz'))
    // }

    const value = { lang, setLang }
     
    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    )
}

export default LanguageContextProvider