import React, { useState } from "react";
import DefaultLayout from "@/layouts/DefaultLayout";
import Heading from "@/components/ui/Heading";
import Switch from "@/components/ui/Switch";
import Notification from "@/components/ui/Notification";
import ProfileForm from "./components/ProfileForm";
import KycDocumentsTable from "./components/KycDocumentsTable";
import WithdrawalMethodsTable from "./components/WithdrawalMethodsTable";
import ChangePasswordForm from "./components/ChangePassword";

const Profile = () => {
  // Wallet history is temporarily disabled; this toggle only shows a notice and is not saved.
  const [walletHistoryOn, setWalletHistoryOn] = useState(false);

  const handleWalletHistoryToggle = (checked) => {
    setWalletHistoryOn(checked);
    if (checked) Notification.success("Wallet history will be enabled shortly.");
  };

  return (
    <DefaultLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        <div className="col-span-1">
          <ProfileForm />
        </div>
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border border-gray-100 dark:border-gray-700 w-full">
            <Heading className="mb-4">Wallet History</Heading>
            <Switch isOn={walletHistoryOn} onToggle={handleWalletHistoryToggle} label="Enable wallet history" />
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
