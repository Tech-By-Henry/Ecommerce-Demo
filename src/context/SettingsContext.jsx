import { useEffect, useState } from 'react'
import { getStoredSettings, saveSettings } from '../utils/storage'
import { SettingsContext } from './settings-context'

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => getStoredSettings())

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  function updateSettings(patch) {
    setSettings((current) => {
      const nextSettings = {
        ...current,
        ...patch,
      }

      saveSettings(nextSettings)
      return nextSettings
    })
  }

  function replaceSettings(nextSettings) {
    saveSettings(nextSettings)
    setSettings(nextSettings)
  }

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        replaceSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  )
}
