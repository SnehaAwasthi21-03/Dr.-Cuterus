import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Bell, Pill, Heart, Moon, Globe, Lock, HelpCircle,
  ChevronRight, LogOut, Smartphone, Mail, Shield, Palette,
  Clock, Calendar, Volume2, VolumeX, Users
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Switch } from "./ui/switch";

interface SettingsSectionProps {
  darkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
}

const SettingsSection = ({ darkMode, onDarkModeChange }: SettingsSectionProps) => {
  const [notifications, setNotifications] = useState({
    periodReminder: true,
    fertileWindow: true,
    pillReminder: false,
    dailyInsights: true,
    weeklyReport: false,
    soundEnabled: true,
  });

  const [pillReminder, setPillReminder] = useState({
    enabled: false,
    time: "09:00",
    pillName: "Birth Control",
  });

  const [partnerSync, setPartnerSync] = useState({
    enabled: false,
    partnerName: "",
    partnerEmail: "",
    syncCode: "DC-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    shareSymptoms: true,
    shareMood: true,
    shareCycle: true,
    shareNotifications: false,
  });

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h2 className="font-semibold text-lg text-foreground">Settings</h2>
        <p className="text-xs text-muted-foreground">Manage your preferences</p>
      </div>

      {/* Profile Card */}
      <motion.div
        className="mx-5 dc-glass-strong rounded-2xl p-4 flex items-center gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Avatar className="w-14 h-14 border-2 border-dc-pink">
          <AvatarFallback className="bg-dc-lavender">
            <User size={24} className="text-dc-pink-deep" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-bold text-sm text-foreground">Your Profile</h3>
          <p className="text-[11px] text-muted-foreground">Edit personal details</p>
        </div>
        <ChevronRight size={18} className="text-muted-foreground" />
      </motion.div>

      {/* Notifications Section */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center">
            <Bell size={16} className="text-dc-pink-deep" />
          </div>
          <h3 className="font-bold text-sm text-foreground">Notifications</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar size={15} className="text-muted-foreground" />
              <div>
                <p className="text-xs font-semibold text-foreground">Period Reminder</p>
                <p className="text-[10px] text-muted-foreground">Get notified before your period</p>
              </div>
            </div>
            <Switch checked={notifications.periodReminder} onCheckedChange={(v) => setNotifications((p) => ({ ...p, periodReminder: v }))} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart size={15} className="text-muted-foreground" />
              <div>
                <p className="text-xs font-semibold text-foreground">Fertile Window</p>
                <p className="text-[10px] text-muted-foreground">Ovulation & fertility alerts</p>
              </div>
            </div>
            <Switch checked={notifications.fertileWindow} onCheckedChange={(v) => setNotifications((p) => ({ ...p, fertileWindow: v }))} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone size={15} className="text-muted-foreground" />
              <div>
                <p className="text-xs font-semibold text-foreground">Daily Insights</p>
                <p className="text-[10px] text-muted-foreground">Daily health tips & cycle info</p>
              </div>
            </div>
            <Switch checked={notifications.dailyInsights} onCheckedChange={(v) => setNotifications((p) => ({ ...p, dailyInsights: v }))} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail size={15} className="text-muted-foreground" />
              <div>
                <p className="text-xs font-semibold text-foreground">Weekly Report</p>
                <p className="text-[10px] text-muted-foreground">Summary of your weekly health</p>
              </div>
            </div>
            <Switch checked={notifications.weeklyReport} onCheckedChange={(v) => setNotifications((p) => ({ ...p, weeklyReport: v }))} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {notifications.soundEnabled ? <Volume2 size={15} className="text-muted-foreground" /> : <VolumeX size={15} className="text-muted-foreground" />}
              <div>
                <p className="text-xs font-semibold text-foreground">Notification Sound</p>
                <p className="text-[10px] text-muted-foreground">Enable or mute alert sounds</p>
              </div>
            </div>
            <Switch checked={notifications.soundEnabled} onCheckedChange={(v) => setNotifications((p) => ({ ...p, soundEnabled: v }))} />
          </div>
        </div>
      </motion.div>

      {/* Pill Reminder Section */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
              <Pill size={16} className="text-accent-foreground" />
            </div>
            <h3 className="font-bold text-sm text-foreground">Pill Reminder</h3>
          </div>
          <Switch checked={pillReminder.enabled} onCheckedChange={(v) => setPillReminder((p) => ({ ...p, enabled: v }))} />
        </div>

        {pillReminder.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-3 pt-1"
          >
            <div>
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Pill Name</label>
              <input
                type="text"
                value={pillReminder.pillName}
                onChange={(e) => setPillReminder((p) => ({ ...p, pillName: e.target.value }))}
                className="w-full mt-1 bg-input rounded-xl px-3 py-2 text-xs text-foreground outline-none border border-border focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Reminder Time</label>
              <div className="flex items-center gap-2 mt-1">
                <Clock size={14} className="text-muted-foreground" />
                <input
                  type="time"
                  value={pillReminder.time}
                  onChange={(e) => setPillReminder((p) => ({ ...p, time: e.target.value }))}
                  className="bg-input rounded-xl px-3 py-2 text-xs text-foreground outline-none border border-border focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <p className="text-[10px] text-muted-foreground">
                Reminder set for <span className="font-semibold text-foreground">{pillReminder.time}</span> daily
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Partner Sync Section */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center">
              <Users size={16} className="text-dc-pink-deep" />
            </div>
            <h3 className="font-bold text-sm text-foreground">Partner Sync</h3>
          </div>
          <Switch checked={partnerSync.enabled} onCheckedChange={(v) => setPartnerSync((p) => ({ ...p, enabled: v }))} />
        </div>

        {partnerSync.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-3 pt-1"
          >
            <div>
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Partner's Name</label>
              <input
                type="text"
                value={partnerSync.partnerName}
                onChange={(e) => setPartnerSync((p) => ({ ...p, partnerName: e.target.value }))}
                placeholder="Enter partner's name"
                className="w-full mt-1 bg-input rounded-xl px-3 py-2 text-xs text-foreground outline-none border border-border focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Partner's Email</label>
              <input
                type="email"
                value={partnerSync.partnerEmail}
                onChange={(e) => setPartnerSync((p) => ({ ...p, partnerEmail: e.target.value }))}
                placeholder="partner@email.com"
                className="w-full mt-1 bg-input rounded-xl px-3 py-2 text-xs text-foreground outline-none border border-border focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Sync Code</label>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-input rounded-xl px-3 py-2 text-xs border border-border font-mono tracking-widest text-center text-dc-pink-deep font-bold">
                  {partnerSync.syncCode}
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(partnerSync.syncCode)}
                  className="px-3 py-2 rounded-xl bg-secondary text-[10px] font-semibold text-dc-pink-deep"
                >
                  Copy
                </button>
              </div>
              <p className="text-[9px] text-muted-foreground mt-1">Share this code with your partner to connect</p>
            </div>

            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider pt-1">What to share</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Cycle Dates</p>
                    <p className="text-[9px] text-muted-foreground">Period start, end & predictions</p>
                  </div>
                </div>
                <Switch checked={partnerSync.shareCycle} onCheckedChange={(v) => setPartnerSync((p) => ({ ...p, shareCycle: v }))} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart size={14} className="text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Mood Updates</p>
                    <p className="text-[9px] text-muted-foreground">Daily mood & energy levels</p>
                  </div>
                </div>
                <Switch checked={partnerSync.shareMood} onCheckedChange={(v) => setPartnerSync((p) => ({ ...p, shareMood: v }))} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Symptoms</p>
                    <p className="text-[9px] text-muted-foreground">Cramps, headaches & more</p>
                  </div>
                </div>
                <Switch checked={partnerSync.shareSymptoms} onCheckedChange={(v) => setPartnerSync((p) => ({ ...p, shareSymptoms: v }))} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell size={14} className="text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Notifications</p>
                    <p className="text-[9px] text-muted-foreground">Alert partner about key dates</p>
                  </div>
                </div>
                <Switch checked={partnerSync.shareNotifications} onCheckedChange={(v) => setPartnerSync((p) => ({ ...p, shareNotifications: v }))} />
              </div>
            </div>

            <button className="w-full mt-2 dc-btn-primary !rounded-xl !py-2.5 text-xs">
              Invite Partner
            </button>

            {partnerSync.partnerName && (
              <div className="flex items-center gap-2 pt-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-[10px] text-muted-foreground">
                  Syncing with <span className="font-semibold text-foreground">{partnerSync.partnerName}</span>
                </p>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Appearance */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center">
            <Palette size={16} className="text-muted-foreground" />
          </div>
          <h3 className="font-bold text-sm text-foreground">Appearance</h3>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon size={15} className="text-muted-foreground" />
            <div>
              <p className="text-xs font-semibold text-foreground">Dark Mode</p>
              <p className="text-[10px] text-muted-foreground">Switch to dark theme</p>
            </div>
          </div>
          <Switch checked={darkMode} onCheckedChange={onDarkModeChange} />
        </div>
      </motion.div>

      {/* General */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center">
            <Globe size={16} className="text-muted-foreground" />
          </div>
          <h3 className="font-bold text-sm text-foreground">General</h3>
        </div>

        <div className="space-y-1">
          {[
            { icon: Lock, label: "Privacy & Security", value: "" },
            { icon: HelpCircle, label: "Help & Support", value: "" },
          ].map(({ icon: Icon, label, value }) => (
            <button key={label} className="w-full flex items-center justify-between py-3 border-b border-border/20 last:border-0">
              <div className="flex items-center gap-3">
                <Icon size={15} className="text-muted-foreground" />
                <p className="text-xs font-semibold text-foreground">{label}</p>
              </div>
              <div className="flex items-center gap-1">
                {value && <span className="text-[10px] text-muted-foreground">{value}</span>}
                <ChevronRight size={14} className="text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Log Out */}
      <motion.div
        className="mx-5 mt-4 mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl dc-glass-strong text-destructive font-semibold text-sm">
          <LogOut size={16} />
          Log Out
        </button>
      </motion.div>
    </div>
  );
};

export default SettingsSection;
