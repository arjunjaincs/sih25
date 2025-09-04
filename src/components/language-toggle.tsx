"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import { motion } from "framer-motion"
import { Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
]

const translations = {
  en: {
    // Navigation
    "KMRL DocuFlow": "KMRL DocuFlow",
    "Employee Portal": "Employee Portal",
    "Welcome to": "Welcome to",
    "Access your department's document dashboard and stay updated with the latest information.":
      "Access your department's document dashboard and stay updated with the latest information.",

    // Stats
    Documents: "Documents",
    Accuracy: "Accuracy",
    Departments: "Departments",
    Alerts: "Alerts",

    // Dashboard
    Overview: "Overview",
    Compliance: "Compliance",
    Analytics: "Analytics",
    "All Departments": "All Departments",
    "My Documents": "My Documents",
    Settings: "Settings",
    Logout: "Logout",

    // Alerts
    "System Alerts": "System Alerts",
    "View All Alerts": "View All Alerts",
    "Show Less": "Show Less",
    more: "more",

    // Notice Board
    "Admin Notice Board": "Admin Notice Board",
    "View All Notices": "View All Notices",
    "Republic Day Holiday": "Republic Day Holiday",
    "Office will remain closed on January 26th, 2025. Regular operations resume on January 27th.":
      "Office will remain closed on January 26th, 2025. Regular operations resume on January 27th.",
    "Daily Processing Target": "Daily Processing Target",
    "Today's goal: Process 500+ documents with 98%+ accuracy. Current progress: 342/500 (68%)":
      "Today's goal: Process 500+ documents with 98%+ accuracy. Current progress: 342/500 (68%)",
    "New Safety Training": "New Safety Training",
    "Mandatory safety training session scheduled for all departments. Register by January 20th.":
      "Mandatory safety training session scheduled for all departments. Register by January 20th.",
    "Monthly Report Submission": "Monthly Report Submission",
    "Department monthly reports due by January 31st. Submit to your respective HODs.":
      "Department monthly reports due by January 31st. Submit to your respective HODs.",

    // Market Overview
    "Market Overview": "Market Overview",
    "Last updated": "Last updated",

    // Bulletins
    "Latest Bulletins": "Latest Bulletins",
    "View All Bulletins": "View All Bulletins",
    "System Maintenance Tonight": "System Maintenance Tonight",
    "Scheduled maintenance from 11 PM to 3 AM. Limited access expected.":
      "Scheduled maintenance from 11 PM to 3 AM. Limited access expected.",
    "New Document Format Support": "New Document Format Support",
    "Now supporting Malayalam OCR and bilingual document processing.":
      "Now supporting Malayalam OCR and bilingual document processing.",
    "Weekly Processing Complete": "Weekly Processing Complete",
    "Successfully processed 2,847 documents with 98.3% accuracy this week.":
      "Successfully processed 2,847 documents with 98.3% accuracy this week.",

    // Footer
    "© 2025 KMRL DocuFlow - Employee Portal": "© 2025 KMRL DocuFlow - Employee Portal",
  },
  ml: {
    // Navigation
    "KMRL DocuFlow": "കെഎംആർഎൽ ഡോക്യുഫ്ലോ",
    "Employee Portal": "ജീവനക്കാരുടെ പോർട്ടൽ",
    "Welcome to": "സ്വാഗതം",
    "Access your department's document dashboard and stay updated with the latest information.":
      "നിങ്ങളുടെ വകുപ്പിന്റെ ഡോക്യുമെന്റ് ഡാഷ്‌ബോർഡ് ആക്‌സസ് ചെയ്യുകയും ഏറ്റവും പുതിയ വിവരങ്ങൾ അറിയുകയും ചെയ്യുക.",

    // Stats
    Documents: "രേഖകൾ",
    Accuracy: "കൃത്യത",
    Departments: "വകുപ്പുകൾ",
    Alerts: "മുന്നറിയിപ്പുകൾ",

    // Dashboard
    Overview: "അവലോകനം",
    Compliance: "അനുസരണം",
    Analytics: "വിശകലനം",
    "All Departments": "എല്ലാ വകുപ്പുകളും",
    "My Documents": "എന്റെ രേഖകൾ",
    Settings: "ക്രമീകരണങ്ങൾ",
    Logout: "ലോഗൗട്ട്",

    // Alerts
    "System Alerts": "സിസ്റ്റം മുന്നറിയിപ്പുകൾ",
    "View All Alerts": "എല്ലാ മുന്നറിയിപ്പുകളും കാണുക",
    "Show Less": "കുറച്ച് കാണിക്കുക",
    more: "കൂടുതൽ",

    // Notice Board
    "Admin Notice Board": "അഡ്മിൻ നോട്ടീസ് ബോർഡ്",
    "View All Notices": "എല്ലാ നോട്ടീസുകളും കാണുക",
    "Republic Day Holiday": "റിപ്പബ്ലിക് ദിന അവധി",
    "Office will remain closed on January 26th, 2025. Regular operations resume on January 27th.":
      "2025 ജനുവരി 26-ന് ഓഫീസ് അടച്ചിരിക്കും. ജനുവരി 27-ന് സാധാരണ പ്രവർത്തനങ്ങൾ പുനരാരംഭിക്കും.",
    "Daily Processing Target": "ദൈനംദിന പ്രോസസിംഗ് ലക്ഷ്യം",
    "Today's goal: Process 500+ documents with 98%+ accuracy. Current progress: 342/500 (68%)":
      "ഇന്നത്തെ ലക്ഷ്യം: 98%+ കൃത്യതയോടെ 500+ രേഖകൾ പ്രോസസ് ചെയ്യുക. നിലവിലെ പുരോഗതി: 342/500 (68%)",
    "New Safety Training": "പുതിയ സുരക്ഷാ പരിശീലനം",
    "Mandatory safety training session scheduled for all departments. Register by January 20th.":
      "എല്ലാ വകുപ്പുകൾക്കും നിർബന്ധിത സുരക്ഷാ പരിശീലന സെഷൻ ഷെഡ്യൂൾ ചെയ്തിട്ടുണ്ട്. ജനുവരി 20-നകം രജിസ്റ്റർ ചെയ്യുക.",
    "Monthly Report Submission": "മാസിക റിപ്പോർട്ട് സമർപ്പണം",
    "Department monthly reports due by January 31st. Submit to your respective HODs.":
      "വകുപ്പിന്റെ മാസിക റിപ്പോർട്ടുകൾ ജനുവരി 31-നകം സമർപ്പിക്കേണ്ടതാണ്. നിങ്ങളുടെ ബന്ധപ്പെട്ട HOD-കൾക്ക് സമർപ്പിക്കുക.",

    // Market Overview
    "Market Overview": "മാർക്കറ്റ് അവലോകനം",
    "Last updated": "അവസാനം അപ്ഡേറ്റ് ചെയ്തത്",

    // Bulletins
    "Latest Bulletins": "ഏറ്റവും പുതിയ ബുള്ളറ്റിനുകൾ",
    "View All Bulletins": "എല്ലാ ബുള്ളറ്റിനുകളും കാണുക",
    "System Maintenance Tonight": "ഇന്ന് രാത്രി സിസ്റ്റം മെയിന്റനൻസ്",
    "Scheduled maintenance from 11 PM to 3 AM. Limited access expected.":
      "രാത്രി 11 മുതൽ പുലർച്ചെ 3 വരെ ഷെഡ്യൂൾ ചെയ്ത മെയിന്റനൻസ്. പരിമിതമായ ആക്സസ് പ്രതീക്ഷിക്കുന്നു.",
    "New Document Format Support": "പുതിയ ഡോക്യുമെന്റ് ഫോർമാറ്റ് പിന്തുണ",
    "Now supporting Malayalam OCR and bilingual document processing.":
      "ഇപ്പോൾ മലയാളം OCR-ഉം ദ്വിഭാഷാ ഡോക്യുമെന്റ് പ്രോസസിംഗും പിന്തുണയ്ക്കുന്നു.",
    "Weekly Processing Complete": "പ്രതിവാര പ്രോസസിംഗ് പൂർത്തിയായി",
    "Successfully processed 2,847 documents with 98.3% accuracy this week.":
      "ഈ ആഴ്ച 98.3% കൃത്യതയോടെ 2,847 രേഖകൾ വിജയകരമായി പ്രോസസ് ചെയ്തു.",

    // Footer
    "© 2025 KMRL DocuFlow - Employee Portal": "© 2025 കെഎംആർഎൽ ഡോക്യുഫ്ലോ - ജീവനക്കാരുടെ പോർട്ടൽ",
  },
}

const LanguageContext = createContext<{
  currentLanguage: string
  setLanguage: (lang: string) => void
  t: (key: string) => string
}>({
  currentLanguage: "en",
  setLanguage: () => {},
  t: (key: string) => key,
})

export const useLanguage = () => useContext(LanguageContext)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("kmrl:language")
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "ml")) {
      setCurrentLanguage(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: string) => {
    setCurrentLanguage(lang)
    localStorage.setItem("kmrl:language", lang)
  }

  const t = (key: string) => {
    return translations[currentLanguage as keyof typeof translations]?.[key] || key
  }

  return <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function LanguageToggle() {
  const { currentLanguage, setLanguage } = useLanguage()
  const currentLang = languages.find((lang) => lang.code === currentLanguage) || languages[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Languages className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLang.name}</span>
          <span className="sm:hidden">{currentLang.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => setLanguage(language.code)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <span className="text-lg">{language.flag}</span>
            <span className="flex-1">{language.name}</span>
            {currentLanguage === language.code && (
              <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                layoutId="language-indicator"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
