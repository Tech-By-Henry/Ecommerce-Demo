import { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import { useSettings } from '../../hooks/useSettings'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'

function inputClass() {
  return 'w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-cocoa-400'
}

function AdminSettingsPage() {
  const { settings, replaceSettings } = useSettings()
  const [draft, setDraft] = useState(settings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setDraft(settings)
  }, [settings])

  function updateField(name, value) {
    setDraft((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    replaceSettings({
      ...draft,
      defaultDeliveryFee: Number(draft.defaultDeliveryFee) || 0,
    })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="space-y-8 pb-8">
      <AdminPageHeader
        eyebrow="Settings"
        title="Store configuration"
      />

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-6 xl:grid-cols-[1fr,1fr]">
          <AdminShellCard title="Business information">
            <div className="grid gap-5">
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Store name
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('storeName', event.target.value)}
                  value={draft.storeName}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Store tagline
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('storeTagline', event.target.value)}
                  value={draft.storeTagline}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Logo URL
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('logoUrl', event.target.value)}
                  placeholder="Optional"
                  value={draft.logoUrl}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Contact phone
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('contactPhone', event.target.value)}
                  value={draft.contactPhone}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Contact email
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('contactEmail', event.target.value)}
                  value={draft.contactEmail}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Business address
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('businessAddress', event.target.value)}
                  rows={3}
                  value={draft.businessAddress}
                />
              </label>
            </div>
          </AdminShellCard>

          <AdminShellCard title="Operations and storefront copy">
            <div className="grid gap-5">
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Opening hours
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('openingHours', event.target.value)}
                  rows={4}
                  value={draft.openingHours}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Default delivery fee
                </span>
                <input
                  className={inputClass()}
                  min="0"
                  onChange={(event) => updateField('defaultDeliveryFee', event.target.value)}
                  type="number"
                  value={draft.defaultDeliveryFee}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Currency code
                </span>
                <input
                  className={inputClass()}
                  onChange={(event) => updateField('currencyCode', event.target.value)}
                  value={draft.currencyCode}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Hero headline
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('heroHeadline', event.target.value)}
                  rows={3}
                  value={draft.heroHeadline}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Hero subtext
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('heroSubtext', event.target.value)}
                  rows={3}
                  value={draft.heroSubtext}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Promo headline
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('promoBannerText', event.target.value)}
                  rows={3}
                  value={draft.promoBannerText}
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Promo subtext
                </span>
                <textarea
                  className={inputClass()}
                  onChange={(event) => updateField('promoBannerSubtext', event.target.value)}
                  rows={3}
                  value={draft.promoBannerSubtext}
                />
              </label>
            </div>
          </AdminShellCard>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          {saved ? (
            <p className="text-sm font-medium text-olive-700">
              Settings saved. The storefront is now using the updated values.
            </p>
          ) : null}
          <Button type="submit" variant="primary">
            Save settings
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AdminSettingsPage
