export interface JsLesson {
  id: number;
  slug: string;
  title: string;
  unit: string;
  content: string;
}

export const jsLessons: JsLesson[] = [
  {
    id: 1,
    slug: "javascript-introduction-v8-engine-console",
    title: "JavaScript ES6+ Introduction, Browser V8 Engine & DevTools Console",
    unit: "Unit 1: JavaScript Language Foundations",
    content: `Welcome to the JavaScript ES6+ & Full Stack Web Development Curriculum!

## 1. What is JavaScript?
* **JavaScript** is the high-level, just-in-time compiled programming language of the Web.
* While HTML provides the skeleton and CSS provides the styling, JavaScript powers **behavior, interactivity, data fetching, and computational logic**.
* JavaScript runs natively inside all modern web browsers (powered by Google V8, Apple JavaScriptCore, Mozilla SpiderMonkey) and on the backend via Node.js.

---

## 2. Running JavaScript in the Browser
You can execute JavaScript in the Chrome DevTools Console (press \`F12\` or \`Ctrl + Shift + I\`) or link it inside HTML:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>JavaScript Intro</title>
</head>
<body>
  <h1 id="headline">Hello World</h1>
  <button id="cta-btn">Click Me</button>

  <!-- External Script file -->
  <script src="app.js"></script>
</body>
</html>
\`\`\`

\`\`\`javascript
// app.js
console.log("🚀 JavaScript successfully loaded and executing!");

const btn = document.getElementById("cta-btn");
btn.addEventListener("click", () => {
  document.getElementById("headline").textContent = "You Clicked the Button! 🎉";
});
\`\`\`

---

## 3. Core Developer Takeaways
* \`console.log()\` outputs debug information directly to the developer terminal.
* Always place \`<script>\` tags at the bottom of the \`<body>\` or use \`defer\` so the HTML DOM loads before your script executes.
`
  },
  {
    id: 2,
    slug: "javascript-variables-let-const-data-types",
    title: "Variables (let, const), Primitive Data Types & Dynamic Typing",
    unit: "Unit 1: JavaScript Language Foundations",
    content: `Modern JavaScript provides \`const\` and \`let\` for robust, block-scoped variable declarations.

## 1. \`const\` vs \`let\` vs \`var\`
* **\`const\` (Default Choice):** Block-scoped identifier that **cannot be reassigned**. Use this for 95% of variables.
* **\`let\`:** Block-scoped variable that **can be reassigned** (e.g. loop counters, mutable states).
* **\`var\` (Deprecated legacy):** Function-scoped with hoisting quirks. Avoid in modern ES6+ codebases!

\`\`\`javascript
const siteName = "Nextsem Academy";
// siteName = "Other"; // ❌ TypeError: Assignment to constant variable.

let currentScore = 100;
currentScore += 50; // ✅ Allowed: 150
\`\`\`

---

## 2. JavaScript Primitive Data Types
1. **String:** Text data enclosed in quotes (\`"Full Stack"\`, \`'Nextsem'\`, \`\` \`\`).
2. **Number:** Integers and floating-point numbers (\`42\`, \`3.14159\`).
3. **Boolean:** Logical truth values (\`true\` or \`false\`).
4. **Undefined:** Variable declared but not yet assigned a value.
5. **Null:** Intentional absence of any object value.
6. **BigInt:** Large integers beyond \`2^53 - 1\`.
7. **Symbol:** Unique, immutable identifier token.

\`\`\`javascript
const developerName = "Er. Manoj Kumar";
const lessonsCompleted = 98;
const isCertified = true;
const pendingTask = null;
let feedback; // undefined

console.log(typeof developerName); // "string"
console.log(typeof lessonsCompleted); // "number"
console.log(typeof isCertified); // "boolean"
\`\`\`
`
  },
  {
    id: 3,
    slug: "javascript-operators-expressions-template-literals",
    title: "Operators, Expressions, Template Literals & String Interpolation",
    unit: "Unit 1: JavaScript Language Foundations",
    content: `Expressions and template literals let you perform computations and format dynamic strings cleanly.

## 1. Arithmetic & Logical Operators
* **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (remainder), \`**\` (exponentiation).
* **Comparison:** Strict equality \`===\` (checks value AND type) vs loose \`==\` (avoids type coercion bugs). Always use \`===\`!
* **Logical:** \`&&\` (AND), \`||\` (OR), \`!\` (NOT), \`??\` (Nullish Coalescing).

\`\`\`javascript
const userAge = 20;
const hasLicense = true;

// Strict comparison
console.log(5 === "5"); // false (number !== string)
console.log(5 == "5");  // true (type coercion - avoid!)

// Logical condition
if (userAge >= 18 && hasLicense) {
  console.log("Eligible to drive!");
}
\`\`\`

---

## 2. ES6 Template Literals (\`\` \`\`)
Template literals use backticks to support multi-line strings and direct expression interpolation using \`\${expression}\`.

\`\`\`javascript
const student = "Alex";
const score = 95;
const course = "Full Stack Web Dev";

// Clean string interpolation
const greeting = \`Hello \${student}! Your final score in \${course} is \${score}%.\`;
console.log(greeting);
\`\`\`
`
  },
  {
    id: 4,
    slug: "javascript-conditionals-if-else-ternary-switch",
    title: "Control Flow: if-else, Ternary Operator & Switch-Case",
    unit: "Unit 1: JavaScript Language Foundations",
    content: `Control flow statements dictate the execution path of your program based on conditions.

## 1. if...else if...else
\`\`\`javascript
const score = 88;

if (score >= 90) {
  console.log("Grade: A+");
} else if (score >= 75) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}
\`\`\`

---

## 2. Ternary Operator (\`condition ? exprIfTrue : exprIfFalse\`)
The ternary operator is a compact, one-line expression perfect for React JSX and state assignments.

\`\`\`javascript
const isDarkMode = true;
const themeColor = isDarkMode ? "#060c18" : "#ffffff";
\`\`\`

---

## 3. Switch-Case Statement
\`\`\`javascript
const userRole = "admin";

switch (userRole) {
  case "admin":
    console.log("Full system access granted.");
    break;
  case "student":
    console.log("Course lessons access granted.");
    break;
  default:
    console.log("Guest read-only view.");
}
\`\`\`
`
  },
  {
    id: 5,
    slug: "javascript-functions-arrow-functions-closures-scope",
    title: "Functions, ES6 Arrow Functions, Default Params & Closures",
    unit: "Unit 2: Functions, Scope & Objects",
    content: `Functions are reusable blocks of logic that form the building blocks of JavaScript applications.

## 1. Function Declaration vs Arrow Function
\`\`\`javascript
// 1. Traditional Function Declaration
function calculateTotal(price, taxRate = 0.18) {
  return price + (price * taxRate);
}

// 2. ES6 Arrow Function (Concise syntax)
const calculateDiscount = (price, discountPercent) => price - (price * (discountPercent / 100));

// Implicit return for single expressions
const double = (n) => n * 2;
\`\`\`

---

## 2. Scope & Closures
* **Block Scope:** Variables declared with \`let\` and \`const\` inside \`{ ... }\` exist only within that block.
* **Closure:** A function that retains access to variables from its outer lexical scope even after the outer function has finished executing!

\`\`\`javascript
function createCounter() {
  let count = 0; // Private encapsulated variable
  return function() {
    count++;
    return count;
  };
}

const counterA = createCounter();
console.log(counterA()); // 1
console.log(counterA()); // 2
\`\`\`
`
  },
  {
    id: 6,
    slug: "javascript-arrays-map-filter-reduce-methods",
    title: "Arrays, Modern Iterators: map(), filter(), reduce() & find()",
    unit: "Unit 2: Functions, Scope & Objects",
    content: `Arrays are ordered collections of data. Functional array methods are critical for React and modern JavaScript.

## 1. The Core Functional Methods
* **\`map()\`:** Transforms each item and returns a **new array** of the same length.
* **\`filter()\`:** Returns a **new array** containing only items that satisfy a boolean condition.
* **\`find()\`:** Returns the **first element** matching the condition, or \`undefined\`.
* **\`reduce()\`:** Accumulates array values into a **single result** (e.g. sum, grouped object).

\`\`\`javascript
const products = [
  { id: 1, name: "Mechanical Keyboard", price: 80, inStock: true },
  { id: 2, name: "Wireless Mouse", price: 40, inStock: false },
  { id: 3, name: "4K Monitor", price: 300, inStock: true }
];

// 1. filter in-stock products
const available = products.filter(p => p.inStock);

// 2. map product names
const productNames = products.map(p => p.name);

// 3. reduce total inventory price
const totalPrice = products.reduce((total, p) => total + p.price, 0);

console.log(totalPrice); // 420
\`\`\`
`
  },
  {
    id: 7,
    slug: "javascript-objects-destructuring-spread-rest",
    title: "Objects, Destructuring, Spread Operator & Rest Parameters",
    unit: "Unit 2: Functions, Scope & Objects",
    content: `Objects store structured key-value data. ES6 destructuring and spread operators streamline data access.

## 1. Object & Array Destructuring
\`\`\`javascript
const developer = {
  name: "Er. Manoj Kumar",
  role: "Full Stack Engineer",
  skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  location: { city: "New Delhi", country: "India" }
};

// Destructuring with nested properties & default values
const { name, role, location: { city } } = developer;
console.log(\`\${name} is a \${role} based in \${city}.\`);
\`\`\`

---

## 2. Spread Operator (\`...\`)
\`\`\`javascript
// Cloning & Merging Objects
const userBase = { id: 101, username: "dev_user" };
const userProfile = { ...userBase, role: "Full Stack Developer", verified: true };

// Cloning & Combining Arrays
const frontendSkills = ["HTML", "CSS", "JS"];
const backendSkills = ["Node.js", "Express", "MongoDB"];
const fullStackSkills = [...frontendSkills, ...backendSkills, "Git"];
\`\`\`
`
  },
  {
    id: 8,
    slug: "javascript-dom-selectors-manipulation-innerhtml",
    title: "DOM Selection, QuerySelectors & Dynamic HTML Manipulation",
    unit: "Unit 3: DOM, Events & Web APIs",
    content: `The DOM (Document Object Model) is the browser's in-memory tree representation of the webpage.

## 1. Selecting DOM Elements
* **\`document.querySelector('.class')\`:** Selects the first matching element.
* **\`document.querySelectorAll('.class')\`:** Selects all matching elements (NodeList).
* **\`document.getElementById('id')\`:** Fast single-element lookup by ID.

\`\`\`javascript
const headline = document.querySelector("#headline");
const cards = document.querySelectorAll(".card");
\`\`\`

---

## 2. Modifying Content & Classes
\`\`\`javascript
// 1. Text & HTML content
headline.textContent = "Updated via JavaScript!";

// 2. Manipulating CSS classes
headline.classList.add("text-emerald-400");
headline.classList.remove("text-slate-500");
headline.classList.toggle("active");

// 3. Modifying attributes
const link = document.querySelector("a");
link.setAttribute("href", "https://nextsem.online");
link.setAttribute("target", "_blank");
\`\`\`
`
  },
  {
    id: 9,
    slug: "javascript-dom-event-listeners-click-submit",
    title: "DOM Event Listeners, Click Events, Form Submits & Bubbling",
    unit: "Unit 3: DOM, Events & Web APIs",
    content: `Events let your JavaScript react to user clicks, keyboard strokes, input changes, and form submissions.

## 1. \`addEventListener\`
\`\`\`javascript
const form = document.querySelector("#signup-form");
const emailInput = document.querySelector("#email");

form.addEventListener("submit", (event) => {
  // Prevent default browser page reload
  event.preventDefault();

  const userEmail = emailInput.value.trim();
  if (!userEmail) {
    alert("Please enter a valid email address!");
    return;
  }

  console.log(\`Submitting email: \${userEmail}\`);
});
\`\`\`
`
  },
  {
    id: 10,
    slug: "javascript-localstorage-sessionstorage-json-stringify",
    title: "Browser Storage: LocalStorage, SessionStorage & JSON.stringify",
    unit: "Unit 3: DOM, Events & Web APIs",
    content: `Web Storage APIs allow web applications to store key-value data directly on the user's client device.

## 1. LocalStorage vs SessionStorage
* **\`localStorage\`:** Data persists permanently across browser restarts until cleared.
* **\`sessionStorage\`:** Data persists only for the duration of the browser tab session.

\`\`\`javascript
// 1. Storing complex objects (Serialize to JSON string)
const userSession = { name: "Manoj", theme: "dark", progress: 95 };
localStorage.setItem("nextsem_user", JSON.stringify(userSession));

// 2. Reading and parsing stored data
const saved = localStorage.getItem("nextsem_user");
if (saved) {
  const user = JSON.parse(saved);
  console.log("Welcome back:", user.name);
}

// 3. Removing data
localStorage.removeItem("nextsem_user");
\`\`\`
`
  },
  {
    id: 11,
    slug: "javascript-async-await-promises-fetch-api",
    title: "Asynchronous JavaScript, Promises & Async/Await",
    unit: "Unit 4: Asynchronous JavaScript & REST APIs",
    content: `Asynchronous JavaScript allows network requests and background timers to execute without freezing the browser UI thread.

## 1. Promises & \`async/await\`
\`async/await\` provides clean, synchronous-looking syntax for handling asynchronous operations.

\`\`\`javascript
// Fetching data asynchronously
async function fetchDeveloperData() {
  try {
    const response = await fetch("https://api.github.com/users/manojkmr2403");
    if (!response.ok) {
      throw new Error(\`HTTP Error: \${response.status}\`);
    }
    const data = await response.json();
    console.log("GitHub User:", data.name, data.public_repos);
    return data;
  } catch (err) {
    console.error("Fetch failed:", err);
  }
}

fetchDeveloperData();
\`\`\`
`
  },
  {
    id: 12,
    slug: "javascript-fetch-api-rest-endpoints-json-handling",
    title: "Fetch API, POST Requests, Headers & REST JSON Handling",
    unit: "Unit 4: Asynchronous JavaScript & REST APIs",
    content: `Learn to send POST requests, attach JSON headers, and handle REST API responses.

## 1. Sending a POST Request with Fetch
\`\`\`javascript
async function submitProject(projectData) {
  try {
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(projectData)
    });

    const result = await response.json();
    console.log("Server response:", result);
  } catch (error) {
    console.error("Submission failed:", error);
  }
}
\`\`\`
`
  },
  {
    id: 13,
    slug: "javascript-loops-for-while-do-while-break-continue",
    title: "Loops in JavaScript: for, while, do-while, for...of, break & continue",
    unit: "Unit 2: Control Flow, Loops & Strings",
    content: `Loops execute a block of code repeatedly until a condition is met — essential for iterating over lists, pagination, and batch operations.

## 1. \`for\`, \`while\`, and \`for...of\` Loops
* **\`for\` loop:** Best when you know the exact number of iterations.
* **\`for...of\` loop:** Cleanest ES6+ syntax for iterating directly over Array or String values.
* **\`break\` & \`continue\`:** \`break\` exits the loop immediately; \`continue\` skips only the current iteration.

\`\`\`javascript
const topics = ["HTML", "CSS", "JavaScript", "React"];

// Modern for...of loop
for (const topic of topics) {
  if (topic === "CSS") continue; // Skip CSS
  console.log("Learning:", topic);
}

// Standard for loop with break
for (let i = 1; i <= 10; i++) {
  if (i === 4) break; // Stop at 4
  console.log("Step:", i);
}
\`\`\`

## 2. \`while\` vs \`do...while\`
* \`while\` checks the condition **before** running the body.
* \`do...while\` always runs the body **at least once**, then checks the condition.
`
  },
  {
    id: 14,
    slug: "javascript-strings-methods-slice-split-replace-regex",
    title: "JavaScript Strings & Essential Methods: slice, split, trim, replaceAll",
    unit: "Unit 2: Control Flow, Loops & Strings",
    content: `Strings are immutable sequences of UTF-16 characters. Every string method returns a **new string** without mutating the original.

## 1. Most Used String Methods in Real Apps
* **\`trim()\`:** Removes leading and trailing whitespace (crucial for form inputs).
* **\`slice(start, end)\`:** Extracts a substring safely.
* **\`split(separator)\`:** Converts a string into an Array (e.g., CSV or URL paths).
* **\`replaceAll(old, new)\`:** Replaces every matching occurrence.

\`\`\`javascript
const rawInput = "  Nextsem Full-Stack Academy  ";
const cleaned = rawInput.trim().toLowerCase();
console.log(cleaned); // "nextsem full-stack academy"

const slug = cleaned.replaceAll(" ", "-");
console.log(slug); // "nextsem-full-stack-academy"

const words = cleaned.split(" ");
console.log(words.length); // 3
console.log(cleaned.includes("full-stack")); // true
\`\`\`
`
  },
  {
    id: 15,
    slug: "javascript-numbers-math-object-random-rounding",
    title: "JavaScript Numbers, Type Conversion & Math Object (random, floor, round)",
    unit: "Unit 2: Control Flow, Loops & Strings",
    content: `JavaScript uses 64-bit floating-point numbers (\`Number\`) and provides the built-in \`Math\` object for rounding, random generation, and arithmetic.

## 1. \`Math\` Methods & Safe Random Integers
* **\`Math.floor(x)\`:** Rounds down to the nearest integer.
* **\`Math.ceil(x)\`:** Rounds up to the nearest integer.
* **\`Math.round(x)\`:** Rounds to the nearest integer.
* **\`Number(str)\` / \`parseInt(str, 10)\`:** Converts string input into numbers.

\`\`\`javascript
const price = 199.75;
console.log(Math.floor(price)); // 199
console.log(Math.ceil(price));  // 200
console.log(price.toFixed(1));  // "199.8"

// Generate a random integer between 1 and 6 (Dice Roll)
const dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice Roll:", dice);
\`\`\`
`
  },
  {
    id: 16,
    slug: "javascript-dates-time-formatting-intl",
    title: "JavaScript Dates, Timestamps & Intl.DateTimeFormat",
    unit: "Unit 2: Control Flow, Loops & Strings",
    content: `The \`Date\` object handles dates, times, and Unix timestamps (milliseconds since Jan 1, 1970 UTC).

## 1. Creating & Formatting Dates Cleanly
* Use \`new Date()\` for the current date/time or \`Date.now()\` for a fast numeric timestamp.
* Use \`Intl.DateTimeFormat\` for clean, locale-aware dates without external libraries.

\`\`\`javascript
const now = new Date();
console.log("ISO:", now.toISOString());

const formatted = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short"
}).format(now);

console.log("India Local Time:", formatted);
\`\`\`
`
  },
  {
    id: 17,
    slug: "javascript-array-sorting-searching-find-some-every",
    title: "Array Searching & Sorting: find, some, every, sort & toSorted",
    unit: "Unit 3: Data Structures, OOP & Modules",
    content: `Beyond \`map\`, \`filter\`, and \`reduce\`, modern JavaScript arrays provide declarative methods for searching, validating, and sorting.

## 1. Searching & Validating Arrays
* **\`find()\`:** Returns the first element matching a condition (or \`undefined\`).
* **\`some()\`:** Returns \`true\` if **at least one** item passes.
* **\`every()\`:** Returns \`true\` only if **all** items pass.
* **\`toSorted((a, b) => a - b)\`:** Sorts numbers safely without mutating the original array.

\`\`\`javascript
const students = [
  { name: "Aman", score: 88 },
  { name: "Riya", score: 95 },
  { name: "Kabir", score: 72 }
];

const topper = students.find(s => s.score >= 90);
const allPassed = students.every(s => s.score >= 40);
const ranked = [...students].sort((a, b) => b.score - a.score);

console.log("Topper:", topper?.name, "| All Passed:", allPassed);
console.log("Ranked:", ranked.map(s => s.name));
\`\`\`
`
  },
  {
    id: 18,
    slug: "javascript-sets-maps-unique-collections",
    title: "ES6+ Collections: Set (Unique Values) & Map (Key-Value Pairs)",
    unit: "Unit 3: Data Structures, OOP & Modules",
    content: `\`Set\` and \`Map\` are high-performance ES6+ data structures for deduplicating arrays and storing dynamic key-value pairs.

## 1. Removing Duplicates with \`Set\` & Caching with \`Map\`
\`\`\`javascript
// Deduplicate an array in 1 line
const tags = ["html", "css", "js", "html", "css", "react"];
const uniqueTags = [...new Set(tags)];
console.log(uniqueTags); // ["html", "css", "js", "react"]

// Fast O(1) lookup with Map
const courseHours = new Map();
courseHours.set("HTML5", 12);
courseHours.set("JavaScript", 24);
console.log("JS Hours:", courseHours.get("JavaScript")); // 24
\`\`\`
`
  },
  {
    id: 19,
    slug: "javascript-error-handling-try-catch-finally-throw",
    title: "Error Handling in JavaScript: try, catch, finally & Custom Errors",
    unit: "Unit 3: Data Structures, OOP & Modules",
    content: `Graceful error handling prevents your web app from crashing when JSON parsing, user input, or network requests fail.

## 1. \`try...catch...finally\` & \`throw\`
\`\`\`javascript
function parseUserAge(input) {
  try {
    const age = Number(input);
    if (Number.isNaN(age) || age < 0) {
      throw new Error("Please enter a valid positive age.");
    }
    return age;
  } catch (err) {
    console.error("Validation Error:", err.message);
    return null;
  } finally {
    console.log("Age check completed.");
  }
}

parseUserAge("-5");
\`\`\`
`
  },
  {
    id: 20,
    slug: "javascript-classes-oop-inheritance-constructors",
    title: "JavaScript Classes, Constructors & Inheritance (extends / super)",
    unit: "Unit 3: Data Structures, OOP & Modules",
    content: `ES6 \`class\` syntax gives JavaScript a clean blueprint for creating objects with shared methods and inheritance.

## 1. Defining a Class & Extending It
\`\`\`javascript
class Course {
  constructor(title, lessons) {
    this.title = title;
    this.lessons = lessons;
  }
  summary() {
    return \`\${this.title} (\${this.lessons} lessons)\`;
  }
}

class InteractiveCourse extends Course {
  constructor(title, lessons, hasLab) {
    super(title, lessons);
    this.hasLab = hasLab;
  }
}

const jsCourse = new InteractiveCourse("JavaScript ES6+", 24, true);
console.log(jsCourse.summary(), "| Lab:", jsCourse.hasLab);
\`\`\`
`
  },
  {
    id: 21,
    slug: "javascript-modules-import-export-es6",
    title: "ES6 Modules: Named & Default export / import Across Files",
    unit: "Unit 3: Data Structures, OOP & Modules",
    content: `Modules let you split large applications into clean, reusable files using \`export\` and \`import\`.

## 1. Named Exports vs Default Export
\`\`\`javascript
// mathUtils.js
export const PI = 3.14159;
export function add(a, b) {
  return a + b;
}
export default function multiply(a, b) {
  return a * b;
}

// main.js
// import multiply, { PI, add } from "./mathUtils.js";
console.log("Modular code keeps projects maintainable!");
\`\`\`
`
  },
  {
    id: 22,
    slug: "javascript-regular-expressions-validation-patterns",
    title: "Regular Expressions (RegExp) for Form & Input Validation",
    unit: "Unit 4: Asynchronous JavaScript & REST APIs",
    content: `Regular Expressions (\`RegExp\`) match text patterns — ideal for validating emails, phone numbers, and strong passwords.

## 1. Using \`test()\` and \`match()\`
\`\`\`javascript
const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
console.log(emailRegex.test("student@nextsem.online")); // true
console.log(emailRegex.test("invalid-email"));          // false

const phone = "9876543210";
const isIndianMobile = /^[6-9]\\d{9}$/.test(phone);
console.log("Valid 10-digit Mobile:", isIndianMobile); // true
\`\`\`
`
  },
  {
    id: 23,
    slug: "javascript-timers-settimeout-setinterval-debouncing",
    title: "Timers & Debouncing: setTimeout, setInterval & Search Optimization",
    unit: "Unit 4: Asynchronous JavaScript & REST APIs",
    content: `Timers schedule delayed or repeated execution, and **debouncing** prevents unnecessary API calls while a user is typing.

## 1. \`setTimeout\`, \`clearTimeout\` & Search Debounce
\`\`\`javascript
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const searchCourses = debounce((query) => {
  console.log("Fetching results for:", query);
}, 400);

searchCourses("react");
\`\`\`
`
  },
  {
    id: 24,
    slug: "javascript-debugging-devtools-breakpoints-performance",
    title: "Debugging JavaScript: console.table, debugger & DevTools Best Practices",
    unit: "Unit 4: Asynchronous JavaScript & REST APIs",
    content: `Professional developers debug systematically using Chrome DevTools instead of guessing.

## 1. Smart Debugging Tools
* **\`console.table(arr)\`:** Displays arrays of objects as a clean, sortable table.
* **\`console.time()\` / \`console.timeEnd()\`:** Measures exact execution speed in milliseconds.
* **\`debugger;\`:** Pauses execution automatically when DevTools is open so you can inspect variables line-by-line.

\`\`\`javascript
console.time("LoopBenchmark");
const users = [
  { id: 1, role: "Student", active: true },
  { id: 2, role: "Mentor", active: true }
];
console.table(users);
console.timeEnd("LoopBenchmark");
\`\`\`
`
  }
];
