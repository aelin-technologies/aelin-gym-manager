import SettingsField from './components/SettingsField'
import ModuleToggleRow from './components/ModuleToggleRow'

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-heading">Settings</h1>
        <p className="mt-1 text-sm text-body-muted">
          Gym profile, localization and module configuration
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-heading">Gym profile</p>
          <p className="text-xs text-body-muted">CFG-01 · Name, logo, contact</p>
          <div className="mt-4 flex flex-col gap-4">
            <SettingsField label="Gym name" value="Aelin Fitness Matara" />
            <SettingsField label="Phone" value="+94 71 771 7554" />
            <SettingsField label="Email" value="hello@aelinfitness.lk" />
            <SettingsField label="Address" value="No.03, Awariyawatta, Pamburana, Matara" />
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-heading">Localization</p>
          <p className="text-xs text-body-muted">CFG-02 · Currency, timezone, language</p>
          <div className="mt-4 flex flex-col gap-4">
            <SettingsField label="Currency" value="LKR" />
            <SettingsField label="Timezone" value="Asia/Colombo" />
            <SettingsField label="Default language" value="English" />
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
          <p className="text-sm font-medium text-heading">Modules</p>
          <p className="text-xs text-body-muted">CFG-04 · Enable or disable optional modules</p>
          <div className="mt-2 divide-y divide-black/5">
            <ModuleToggleRow label="Attendance QR check-in" description="Allow members to check in via QR code" defaultEnabled={false} />
            <ModuleToggleRow label="Trainer portal" description="Give trainers access to schedules and member notes" defaultEnabled={false} />
            <ModuleToggleRow label="Online payments" description="Accept card payments through a payment gateway" defaultEnabled={false} />
            <ModuleToggleRow label="SMS notifications" description="Send renewal and expiry reminders via SMS" defaultEnabled={false} />
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
          <p className="text-sm font-medium text-heading">Receipt branding</p>
          <p className="text-xs text-body-muted">CFG-05 · Shown on printed/downloaded receipts</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SettingsField label="Receipt footer note" value="Thank you for training with us!" />
            <SettingsField label="Support contact on receipt" value="aelintech@gmail.com" />
          </div>
        </section>
      </div>
    </div>
  )
}
