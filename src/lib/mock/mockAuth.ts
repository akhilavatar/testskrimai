import { mockUsers } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getMockUsers = () => {
  try {
      const users = JSON.parse(localStorage.getItem('mock_db_users') || '[]');
      if (Array.isArray(users) && users.length > 0) return users;
  } catch(e) {}
  
  const defaultUsers = [
      { email: "test@gmail.com", password: "mypass123", username: "tester1", id: "user_1" },
      { email: "john@test.com", password: "hello123", username: "john", id: "user_2" },
      { email: "any@email.com", password: "any6chars", username: "any", id: "user_3" },
  ];
  localStorage.setItem('mock_db_users', JSON.stringify(defaultUsers));
  return defaultUsers;
}

export const mockLogin = async (email: string, password: string) => {
  await delay(1000);
  if (!email) {
    throw new Error("Please enter your email");
  }
  if (!email.includes('@') || !email.includes('.')) {
    throw new Error("Please enter a valid email address");
  }
  if (!password) {
    throw new Error("Please enter your password");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }
  if (password === email) {
    throw new Error("Password cannot be the same as your email");
  }
  if (password.includes('@')) {
    throw new Error("Please enter a valid password, not an email address");
  }
  
  const users = getMockUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error("Incorrect email or password");
  }

  const authUser = { id: user.id, email: user.email, username: user.username, displayName: user.username, avatar: "https://i.pravatar.cc/150?img=1" };
  localStorage.setItem("skrimchat_user", JSON.stringify(authUser));
  return authUser;
};

export const mockSignup = async (email: string, password: string, username: string) => {
  await delay(1000);
  if (!email) throw new Error("Please enter your email");
  if (!email.includes('@') || !email.includes('.')) throw new Error("Please enter a valid email address");
  if (!password) throw new Error("Please enter your password");
  if (password.length < 6) throw new Error("Password must be at least 6 characters");
  if (password === email) throw new Error("Password cannot be the same as your email");
  if (password.includes('@')) throw new Error("Please enter a valid password, not an email address");
  if (!username) throw new Error("Please enter a username");
  
  const users = getMockUsers();
  if (users.find(u => u.email === email)) {
    throw new Error("Email already registered");
  }

  const newUser = { email, password, username, id: `user_${Date.now()}` };
  users.push(newUser);
  localStorage.setItem('mock_db_users', JSON.stringify(users));

  const authUser = { id: newUser.id, email, username, displayName: username, avatar: "https://i.pravatar.cc/150?img=1" };
  localStorage.setItem("skrimchat_user", JSON.stringify(authUser));
  return authUser;
};

export const mockLogout = async () => {
  await delay(500);
  localStorage.removeItem("skrimchat_user");
  return true;
};

export const mockGoogleSignIn = async () => {
  await delay(800);
  const user = { ...mockUsers[1], email: "google.user@example.com" };
  localStorage.setItem("skrimchat_user", JSON.stringify(user));
  return user;
};

export const mockOTPSend = async (phone: string) => {
  await delay(1000);
  return { success: true, message: "OTP sent" };
};

export const mockOTPVerify = async (otp: string) => {
  await delay(1000);
  if (otp === "123456") {
    const user = { ...mockUsers[2], phone: "Verified" };
    localStorage.setItem("skrimchat_user", JSON.stringify(user));
    return user;
  }
  throw new Error("Invalid OTP. Use '123456'");
};
