// Link to your PartyRock app
const PARTYROCK_URL = "https://partyrock.aws/u/Rutuja0712/eBWJz2srOwK2/Rutuja-Naik's-Skincare-Mentor-AI";

document.getElementById("partyrockBtn").href = PARTYROCK_URL;

const cleanser = {
  oily: "gel or foaming cleanser",
  dry: "creamy, hydrating cleanser",
  combination: "gentle gel cleanser",
  normal: "mild gel or cream cleanser",
  sensitive: "fragrance-free, soap-free cleanser"
};

const moisturiser = {
  oily: "light gel or water-based moisturiser",
  dry: "rich cream with ceramides or glycerin",
  combination: "lightweight lotion",
  normal: "light cream or lotion",
  sensitive: "fragrance-free barrier-repair moisturiser"
};

const nightActive = {
  acne: "a gentle salicylic acid or niacinamide product (start 2 nights a week)",
  pigmentation: "a vitamin C serum in the morning and niacinamide at night",
  dullness: "a mild exfoliant (lactic acid or PHA) once a week",
  dryness: "a hyaluronic acid serum on damp skin",
  ageing: "a gentle retinoid, 2 nights a week (avoid in pregnancy)"
};

function buildRoutine() {
  const name = document.getElementById("name").value.trim() || "there";
  const skin = document.getElementById("skinType").value;
  const concern = document.getElementById("concern").value;
  const minutes = Number(document.getElementById("time").value);

  const morning = [
    "Cleanse with a " + cleanser[skin] + " 🧼",
    "Apply " + moisturiser[skin] + " 💧",
    "Apply sunscreen SPF 30+ (two finger lengths) ☀️"
  ];
  const night = [
    "Remove sunscreen and cleanse with a " + cleanser[skin] + " 🌙",
    "Moisturise with " + moisturiser[skin] + " 💧"
  ];
  if (minutes >= 5) night.splice(1, 0, "Optional: " + nightActive[concern] + " ✨");
  if (minutes >= 10) morning.splice(1, 0, "Optional: hydrating serum such as hyaluronic acid 💦");

  const li = items => items.map(i => "<li>" + i + "</li>").join("");
  const box = document.getElementById("result");
  box.innerHTML =
    "<h3>Hi " + name.replace(/[<>&"]/g, "") + "! Here is a sample routine 🌸</h3>" +
    "<h4>Morning</h4><ol>" + li(morning) + "</ol>" +
    "<h4>Night</h4><ol>" + li(night) + "</ol>" +
    "<p class='small'>Patch test every new product first and add one product at a time. " +
    "This is general guidance, not medical advice. For severe or persistent concerns, consult a dermatologist.</p>";
  box.hidden = false;
}

document.getElementById("buildBtn").addEventListener("click", buildRoutine);
