import { useEffect, useState } from 'react'
import { getInitialCheckoutDraft } from '../utils/checkout'
import {
  clearCheckoutDraft as clearCheckoutDraftStorage,
  getCheckoutDraft,
  saveCheckoutDraft,
} from '../utils/storage'
import { CheckoutContext } from './checkout-context'

export function CheckoutProvider({ children }) {
  const [draft, setDraft] = useState(() => ({
    ...getInitialCheckoutDraft(),
    ...(getCheckoutDraft() ?? {}),
  }))

  useEffect(() => {
    saveCheckoutDraft(draft)
  }, [draft])

  function updateDraft(patch) {
    setDraft((current) => ({
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    }))
  }

  function replaceDraft(nextDraft) {
    setDraft(nextDraft)
  }

  function clearDraft() {
    const nextDraft = getInitialCheckoutDraft()
    setDraft(nextDraft)
    clearCheckoutDraftStorage()
  }

  return (
    <CheckoutContext.Provider
      value={{
        checkoutDraft: draft,
        updateCheckoutDraft: updateDraft,
        replaceCheckoutDraft: replaceDraft,
        clearCheckoutDraft: clearDraft,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  )
}
