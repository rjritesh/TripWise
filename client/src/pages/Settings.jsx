
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Palette,
  Bell,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Monitor,
  Sun,
  Moon,
  Mail,
  Smartphone,
  Globe,
  Trash2,
  ChevronRight,
  Check,
  Settings as SettingsIcon,
} from "lucide-react";

const Settings = () => {
  const [activeSection, setActiveSection] = useState("account");
  const [theme, setTheme] = useState("light");
  const [showPassword, setShowPassword] = useState(false);

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    tripUpdates: true,
    recommendations: false,
    promotions: false,
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: false,
    activityStatus: true,
    shareTrips: false,
  });

  const [saved, setSaved] = useState(false);

  const sections = [
    { id: "account", label: "Account", icon: User },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "security", label: "Security", icon: Lock },
  ];

  const toggleSetting = (group, key) => {
    if (group === "notifications") {
      setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    } else {
      setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
    }
    setSaved(false);
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        checked ? "bg-[#263D4E]" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  const SettingRow = ({ title, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-[#E8EDF0] last:border-0">
      <div>
        <h4 className="text-sm font-semibold text-[#263D4E]">{title}</h4>
        <p className="text-xs text-[#82919B] mt-1">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  const SectionHeading = ({ title, description }) => (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-[#172936]">{title}</h2>
      <p className="text-sm text-[#82919B] mt-1">{description}</p>
    </div>
  );

  const saveSettings = () => {
    // Frontend demo only. Connect this to your settings API later.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "account":
        return (
          <>
            <SectionHeading
              title="Account Settings"
              description="Manage your personal account information."
            />

            <div className="flex items-center gap-4 mb-8 p-4 bg-[#F5F7F8] rounded-2xl">
              <div className="w-14 h-14 rounded-full bg-[#263D4E] text-white flex items-center justify-center text-xl font-bold">
                RJ
              </div>
              <div>
                <h3 className="font-bold text-[#172936]">Ritesh Kumar</h3>
                <p className="text-sm text-[#82919B]">TripWise Member</p>
              </div>
              <button className="ml-auto text-sm font-semibold text-[#263D4E] hover:underline">
                Edit Profile
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-[#263D4E]">
                  Full Name
                </label>
                <input
                  defaultValue="Ritesh Kumar"
                  className="mt-2 w-full rounded-xl border border-[#E3E9EC] px-4 py-3 text-sm outline-none focus:border-[#718B9B]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#263D4E]">
                  Email Address
                </label>
                <input
                  defaultValue="ritesh@example.com"
                  type="email"
                  className="mt-2 w-full rounded-xl border border-[#E3E9EC] px-4 py-3 text-sm outline-none focus:border-[#718B9B]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#263D4E]">
                  Language
                </label>
                <select className="mt-2 w-full rounded-xl border border-[#E3E9EC] px-4 py-3 text-sm outline-none">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-[#263D4E]">
                  Time Zone
                </label>
                <select className="mt-2 w-full rounded-xl border border-[#E3E9EC] px-4 py-3 text-sm outline-none">
                  <option>Asia/Kolkata (IST)</option>
                  <option>UTC</option>
                  <option>Europe/London</option>
                </select>
              </div>
            </div>
          </>
        );

      case "appearance":
        return (
          <>
            <SectionHeading
              title="Appearance"
              description="Customize how TripWise looks on your device."
            />

            <h3 className="text-sm font-semibold text-[#263D4E] mb-4">
              Choose your theme
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: "light", label: "Light", icon: Sun },
                { id: "dark", label: "Dark", icon: Moon },
                { id: "system", label: "System", icon: Monitor },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    className={`p-5 rounded-2xl border-2 text-left transition ${
                      theme === item.id
                        ? "border-[#263D4E] bg-[#F5F7F8]"
                        : "border-[#E8EDF0] hover:border-[#AAB9C1]"
                    }`}
                  >
                    <Icon size={22} className="text-[#263D4E] mb-4" />
                    <p className="font-semibold text-sm text-[#263D4E]">
                      {item.label}
                    </p>
                    {theme === item.id && (
                      <Check size={16} className="mt-3 text-[#263D4E]" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#82919B] mt-5">
              Theme selection is currently a UI preference. App-wide theme
              switching can be connected later.
            </p>
          </>
        );

      case "notifications":
        return (
          <>
            <SectionHeading
              title="Notifications"
              description="Choose which updates you want to receive."
            />

            <h3 className="font-semibold text-sm text-[#263D4E] mb-2">
              Notification Channels
            </h3>

            <SettingRow
              title="Email Notifications"
              description="Receive important updates through email."
              checked={notifications.email}
              onChange={() => toggleSetting("notifications", "email")}
            />
            <SettingRow
              title="Push Notifications"
              description="Get notifications on your device."
              checked={notifications.push}
              onChange={() => toggleSetting("notifications", "push")}
            />

            <div className="mt-8">
              <h3 className="font-semibold text-sm text-[#263D4E] mb-2">
                What You'll Receive
              </h3>
              <SettingRow
                title="Trip Updates"
                description="Changes to your itineraries and travel plans."
                checked={notifications.tripUpdates}
                onChange={() => toggleSetting("notifications", "tripUpdates")}
              />
              <SettingRow
                title="Travel Recommendations"
                description="New destinations and personalized suggestions."
                checked={notifications.recommendations}
                onChange={() =>
                  toggleSetting("notifications", "recommendations")
                }
              />
              <SettingRow
                title="Offers and Promotions"
                description="Occasional product news and special offers."
                checked={notifications.promotions}
                onChange={() => toggleSetting("notifications", "promotions")}
              />
            </div>
          </>
        );

      case "privacy":
        return (
          <>
            <SectionHeading
              title="Privacy"
              description="Control what other people can see about you."
            />

            <SettingRow
              title="Public Profile"
              description="Allow other users to discover your profile."
              checked={privacy.publicProfile}
              onChange={() => toggleSetting("privacy", "publicProfile")}
            />
            <SettingRow
              title="Activity Status"
              description="Show when you're active on TripWise."
              checked={privacy.activityStatus}
              onChange={() => toggleSetting("privacy", "activityStatus")}
            />
            <SettingRow
              title="Share My Trips"
              description="Allow others to view trips you choose to share."
              checked={privacy.shareTrips}
              onChange={() => toggleSetting("privacy", "shareTrips")}
            />

            <div className="mt-8 rounded-2xl bg-[#F5F7F8] p-5">
              <div className="flex gap-3">
                <Shield className="text-[#526D7D] shrink-0" size={22} />
                <div>
                  <h3 className="font-semibold text-sm text-[#263D4E]">
                    Your data matters
                  </h3>
                  <p className="text-xs text-[#82919B] mt-2 leading-5">
                    Your personal travel information should remain under your
                    control. You can manage your sharing preferences here.
                  </p>
                </div>
              </div>
            </div>
          </>
        );

      case "security":
        return (
          <>
            <SectionHeading
              title="Security"
              description="Keep your TripWise account safe and secure."
            />

            <div className="p-5 border border-[#E8EDF0] rounded-2xl mb-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-[#263D4E]">
                    Password
                  </h3>
                  <p className="text-xs text-[#82919B] mt-1">
                    Last updated: Not available
                  </p>
                </div>
                <button className="text-sm font-semibold text-[#263D4E] hover:underline">
                  Change Password
                </button>
              </div>
            </div>

            <div className="p-5 border border-[#E8EDF0] rounded-2xl mb-5">
              <div className="flex items-center gap-3">
                <Smartphone className="text-[#526D7D]" />
                <div>
                  <h3 className="font-semibold text-sm text-[#263D4E]">
                    Active Sessions
                  </h3>
                  <p className="text-xs text-[#82919B] mt-1">
                    Manage devices where you're signed in.
                  </p>
                </div>
                <button className="ml-auto text-sm font-semibold text-[#263D4E]">
                  View
                </button>
              </div>
            </div>

            <div className="mt-8 border border-red-100 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Trash2 className="text-red-500" size={21} />
                <div>
                  <h3 className="font-semibold text-sm text-red-600">
                    Delete Account
                  </h3>
                  <p className="text-xs text-[#82919B] mt-2 leading-5">
                    Permanently delete your account and associated data.
                    This action cannot be undone.
                  </p>
                  <button className="mt-4 rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
                    Delete My Account
                  </button>
                </div>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] p-4 sm:p-6 lg:p-8 font-[Montserrat]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center">
              <SettingsIcon size={22} className="text-[#263D4E]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172936]">
                Settings
              </h1>
              <p className="text-sm text-[#82919B] mt-1">
                Manage your account and application settings.
              </p>
            </div>
          </div>
        </div>

        {/* Settings Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">

          {/* Sidebar */}
          <aside className="bg-white rounded-2xl border border-[#E8EDF0] p-3 h-fit">
            <p className="px-3 py-3 text-[10px] font-bold tracking-[1.5px] text-[#A1AFB7] uppercase">
              General Settings
            </p>

            <div className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition ${
                      active
                        ? "bg-[#263D4E] text-white"
                        : "text-[#647C8B] hover:bg-[#F5F7F8]"
                    }`}
                  >
                    <Icon size={18} />
                    {section.label}
                    {active && <ChevronRight size={16} className="ml-auto" />}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Content */}
          <motion.main
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-[#E8EDF0] p-5 sm:p-8"
          >
            {renderContent()}

            <div className="mt-8 pt-6 border-t border-[#E8EDF0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#82919B]">
                Keep your settings up to date.
              </p>

              <div className="flex items-center gap-3">
                {saved && (
                  <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                    <Check size={15} /> Settings saved
                  </span>
                )}

                <button
                  onClick={saveSettings}
                  className="bg-[#263D4E] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#172936] transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </motion.main>
        </div>
      </div>
    </div>
  );
};

export default Settings;
