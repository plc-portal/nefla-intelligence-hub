// team.js – demo login directory (separate from the birthday/anniversary list)
const RH_TEAM = [
  { name: "Nicole Khoo",     email: "nicole.khoo@dell.com" },
  { name: "Fauzan Fadzil",   email: "fauzan.fadzil@dell.com" },
  { name: "Farhan Ahmed",    email: "farhan.ahmed3@dell.com" },
  { name: "Esha Shenchetty", email: "esha.shenchetty@dell.com" },
  { name: "Laura Maroneze",  email: "laura.maroneze1@dell.com" },
];

const RH_USER_KEY = "rh_demo_user";
const RH_DATA_KEY = "rh_demo_data_v1";

// Find a team member by email (not case-sensitive)
function rhFindMember(email) {
  const e = String(email || "").trim().toLowerCase();
  return RH_TEAM.find((m) => m.email === e) || null;
}

// Fallback: "Farhan.Ahmed3@dell.com" -> "Farhan Ahmed"
function rhNameFromEmail(email) {
  return String(email || "").split("@")[0]
    .split(/[._]/)
    .map((p) => p.replace(/\d+/g, ""))
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase())
    .join(" ");
}

function rhGetUser() {
  try { return JSON.parse(localStorage.getItem(RH_USER_KEY)); } catch { return null; }
}
function rhSetUser(member) {
  localStorage.setItem(RH_USER_KEY, JSON.stringify(member));
}
function rhSignOut() {
  localStorage.removeItem(RH_USER_KEY);
  location.href = "login.html";
}