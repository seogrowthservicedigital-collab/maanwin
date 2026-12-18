import fs from "fs";
import path from "path";

export interface SiteSettings {
  referLink: string;
  whatsappLink: string;
  telegramLink: string;
  adminId: string;
  adminPassword: string;
}

export interface UserRecord {
  phone: string;
  password: string;
  inviteCode?: string;
  createdAt: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  referLink: "https://maanwin.game/#/register?invitationCode=MAANWIN",
  whatsappLink: "https://wa.me/919999999999",
  telegramLink: "https://t.me/maanwingame",
  adminId: process.env.ADMIN_ID || "admin",
  adminPassword: process.env.ADMIN_PASSWORD || "maanwin@2026",
};

let memorySettings: SiteSettings = { ...DEFAULT_SETTINGS };
let memoryUsers: UserRecord[] = [];

const settingsPath = path.join(process.cwd(), "src", "data", "settings.json");
const usersPath = path.join(process.cwd(), "src", "data", "users.json");

export function getSettings(): SiteSettings {
  try {
    if (fs.existsSync(settingsPath)) {
      const raw = fs.readFileSync(settingsPath, "utf-8");
      memorySettings = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch {
    // Fallback to memorySettings on read-only edge/serverless environments
  }
  return memorySettings;
}

export function updateSettings(partial: Partial<SiteSettings>): SiteSettings {
  const current = getSettings();
  memorySettings = { ...current, ...partial };
  try {
    fs.writeFileSync(settingsPath, JSON.stringify(memorySettings, null, 2), "utf-8");
  } catch {
    // Ignore write error on read-only filesystem
  }
  return memorySettings;
}

export function getUsers(): UserRecord[] {
  try {
    if (fs.existsSync(usersPath)) {
      const raw = fs.readFileSync(usersPath, "utf-8");
      memoryUsers = JSON.parse(raw);
    }
  } catch {
    // Fallback to memoryUsers
  }
  return memoryUsers;
}

export function addUser(user: UserRecord): UserRecord[] {
  const users = getUsers().filter((u) => u.phone !== user.phone);
  users.unshift(user);
  memoryUsers = users;
  try {
    fs.writeFileSync(usersPath, JSON.stringify(memoryUsers, null, 2), "utf-8");
  } catch {
    // Ignore write error on read-only filesystem
  }
  return memoryUsers;
}
