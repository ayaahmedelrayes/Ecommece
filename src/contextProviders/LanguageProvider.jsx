import { useState } from "react";
import { LanguageContext } from '../contexts/LanguageContext'
export const LangProvider =({children})=>{
    const [lang,setLang]=useState("en")
    return(
        <LanguageContext.Provider value={{lang,setLang}}>
            {children}
        </ LanguageContext.Provider>
    )
}
