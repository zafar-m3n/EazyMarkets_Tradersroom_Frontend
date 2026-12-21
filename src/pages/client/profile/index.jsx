import React, { useState } from "react";
import DefaultLayout from "@/layouts/DefaultLayout";
import Heading from "@/components/ui/Heading";
import Switch from "@/components/ui/Switch";
import Notification from "@/components/ui/Notification";
import ProfileForm from "./components/ProfileForm";
import KycDocumentsTable from "./components/KycDocumentsTable";
import WithdrawalMethodsTable from "./components/WithdrawalMethodsTable";
import ChangePasswordForm from "./components/ChangePassword";
import { DEFAULT_FEATURES, getFeatures, setFeature } from "@/hooks/useFeatures";

const SHOW_HIDE_DELAY_MS = 5000;

// Wallet History, Market Events and Platform really show/hide after the delay (see useFeatures).
// The other switches only show a notice and aren't saved.
const initialFeatures = {
  "Deposit Option": true,
  Withdrawal: true,
  "Wallet History": false,
  Tickets: true,
  "Market Events": false,
  Platform: true,
};

const Profile = () => {
  const [features, setFeatures] = useState(() => ({ ...initialFeatures, ...getFeatures() }));

  const handleFeatureToggle = (name, checked) => {
    setFeatures((prev) => ({ ...prev, [name]: checked }));
    Notification.success(`${name} will be ${checked ? "enabled" : "disabled"} shortly.`);
    // Not cleared on unmount on purpose: the change still applies if the client leaves the page.
    if (name in DEFAULT_FEATURES) setTimeout(() => setFeature(name, checked), SHOW_HIDE_DELAY_MS);
  };

  return (
    <DefaultLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        <div className="col-span-1">
          <ProfileForm />
        </div>
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border border-gray-100 dark:border-gray-700 w-full">
            <Heading className="mb-4">Features</Heading>
            <div className="space-y-3">
              {Object.entries(features).map(([name, isOn]) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-200 text-sm">{name}</span>
                  <Switch isOn={isOn} onToggle={(checked) => handleFeatureToggle(name, checked)} />
                </div>
              ))}
            </div>
          </div>
          <KycDocumentsTable />
          <WithdrawalMethodsTable />
          <ChangePasswordForm />
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Profile;
