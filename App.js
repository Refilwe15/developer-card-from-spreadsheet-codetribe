const record = {
  username: "queryQueen",
  yearsExperience: "10",
  isActive: false,
  pictureUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Sophia",
  email: "mailto:queen@example.com",
  phone: "789-012-3456",
  skills: ["SQL(PostgreSQL)", "NoSql(MongoDB)"]
};

// Create container
const container = document.createElement("div");
container.className = "profile-container";

// Profile picture
const img = document.createElement("img");
img.src = record.pictureUrl;
img.alt = "Profile Picture";;
container.appendChild(img);

// Username
const name = document.createElement("h2");
name.textContent = record.username;
name.class="para";
container.appendChild(name);

// Experience
const experience = document.createElement("p");
experience.innerHTML = `<strong>Experience:</strong> ${record.yearsExperience} years`;
container.appendChild(experience);

// Status
const status = document.createElement("p");
status.innerHTML = `<strong>Status:</strong> ${record.isActive ? "Active" : "Inactive"}`;
container.appendChild(status);

// Email
const email = document.createElement("p");
email.innerHTML = `<strong>Email:</strong> <a href="${record.email}">${record.email.replace("mailto:", "")}</a>`;
container.appendChild(email);

// Phone
const phone = document.createElement("p");
phone.innerHTML = `<strong>Phone:</strong> ${record.phone}`;
container.appendChild(phone);

// Skills
const skillsTitle = document.createElement("p");
skillsTitle.innerHTML = `<strong>Skills:</strong>`;
container.appendChild(skillsTitle);

const skillsList = document.createElement("ul");
record.skills.forEach(skill => {
  const li = document.createElement("li");
  li.textContent = skill;
  skillsList.appendChild(li);
});
container.appendChild(skillsList);

// Add to page
document.body.appendChild(container);
