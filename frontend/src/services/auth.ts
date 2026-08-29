export type StoredUser = {
  username: string;
  userId: string;
  phone: string;
  email: string;
  password: string;
};

const USERS_KEY = "railguard_users";
const SESSION_KEY = "railguard_current_user";
export const AUTH_CHANGED_EVENT = "railguard-auth-changed";

function readUsers(): StoredUser[] {
  const value = window.localStorage.getItem(USERS_KEY);

  if (!value) return [];

  try {
    return JSON.parse(value) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function registerUser(user: StoredUser) {
  const users = readUsers();
  const exists = users.some(
    (storedUser) =>
      storedUser.userId.toLowerCase() === user.userId.toLowerCase() ||
      storedUser.phone === user.phone,
  );

  if (exists) {
    return {
      ok: false,
      message: "User ID or phone number already exists.",
    };
  }

  writeUsers([...users, user]);
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  notifyAuthChanged();

  return {
    ok: true,
    message: "Account created. Redirecting to food ordering.",
  };
}

export function loginUser(
  loginMethod: "userId" | "phone",
  identifier: string,
  password: string,
) {
  const users = readUsers();
  const user = users.find((storedUser) => {
    const identifierMatches =
      loginMethod === "userId"
        ? storedUser.userId.toLowerCase() === identifier.toLowerCase()
        : storedUser.phone === identifier;

    return identifierMatches && storedUser.password === password;
  });

  if (!user) {
    return {
      ok: false,
      message: "Invalid login details. Please check and try again.",
    };
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  notifyAuthChanged();

  return {
    ok: true,
    message: "Login successful. Redirecting to food ordering.",
  };
}

export function getCurrentUser() {
  const value = window.localStorage.getItem(SESSION_KEY);

  if (!value) return null;

  try {
    return JSON.parse(value) as StoredUser;
  } catch {
    return null;
  }
}

export function logoutUser() {
  window.localStorage.removeItem(SESSION_KEY);
  notifyAuthChanged();
}
