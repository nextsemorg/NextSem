export interface CsharpSection {
  heading: string;
  points?: string[];
  note?: string;
  example?: {
    title?: string;
    code: string;
    output: string;
    explanation?: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface CsharpLesson {
  id: number;
  slug: string;
  title: string;
  group: "C# Tutorial" | "C# Methods" | "C# Classes" | "C# Advanced (.NET 8+)";
  intro: string;
  sections: CsharpSection[];
  exercise: {
    question: string;
    options: string[];
    correctAnswer: string;
    hint: string;
  };
}

export const csharpLessons: CsharpLesson[] = [
  {
    id: 1,
    slug: "cs-intro",
    title: "C# Introduction",
    group: "C# Tutorial",
    intro: "C# (pronounced \"C-Sharp\") is a modern, object-oriented programming language developed by Microsoft that runs on the .NET platform.",
    sections: [
      {
        heading: "What is C#?",
        points: [
          "C# is pronounced \"C-Sharp\" and created by Microsoft on .NET.",
          "It shares roots with C, C++, and Java, making it easy to learn.",
          "Latest modern version: C# 12 running on .NET 8 / .NET 9.",
          "Type-safe, fast, and cross-platform on Windows, Linux, and macOS."
        ]
      },
      {
        heading: "What is C# Used For?",
        points: [
          "Web applications and REST APIs (ASP.NET Core & Blazor)",
          "Mobile apps (.NET MAUI for Android & iOS)",
          "Desktop apps (WPF, WinUI 3, Windows Forms)",
          "Games (Unity Engine), Cloud Services (Azure), and AI"
        ]
      },
      {
        heading: "Why Use C#?",
        points: [
          "One of the most popular enterprise languages worldwide",
          "Clean syntax with modern features (top-level statements, LINQ, async/await)",
          "Huge community, NuGet ecosystem, and long-term Microsoft support"
        ],
        example: {
          title: "Your First C# Program",
          code: `Console.WriteLine("Hello World!");`,
          output: `Hello World!`,
          explanation: "In modern C# (.NET 8+), a single line is a complete, runnable program using Top-Level Statements."
        }
      }
    ],
    exercise: {
      question: "Which platform does modern C# run on?",
      options: [".NET", "JVM only", "PHP Engine", "Browser DOM only"],
      correctAnswer: ".NET",
      hint: "Microsoft's cross-platform runtime for C#."
    }
  },
  {
    id: 2,
    slug: "cs-getstarted",
    title: "C# Get Started",
    group: "C# Tutorial",
    intro: "The easiest way to get started with C# is installing the .NET SDK and Visual Studio Code (or Visual Studio) on your 🪟 Windows 11 PC.",
    sections: [
      {
        heading: "Install .NET SDK & VS Code",
        points: [
          "Download the latest .NET 8 / .NET 9 SDK from dot.net.",
          "Verify installation in Terminal using: dotnet --version",
          "Install Visual Studio Code + C# Dev Kit extension."
        ]
      },
      {
        heading: "Create & Run a Console App",
        points: [
          "Create a new project: dotnet new console -n MyFirstApp",
          "Open the folder: cd MyFirstApp",
          "Run the program: dotnet run"
        ],
        example: {
          title: "Program.cs",
          code: `using System;

namespace HelloWorld
{
  class Program
  {
    static void Main(string[] args)
    {
      Console.WriteLine("Hello World from 🪟 Windows 11!");
    }
  }
}`,
          output: `Hello World from 🪟 Windows 11!`,
          explanation: "Every classic C# console app starts inside Main(), or uses top-level statements directly in Program.cs."
        }
      }
    ],
    exercise: {
      question: "Which CLI command creates a new C# console application?",
      options: ["dotnet new console", "dotnet start app", "csharp init", "npm create dotnet"],
      correctAnswer: "dotnet new console",
      hint: "Use the 'dotnet new' template command."
    }
  },
  {
    id: 3,
    slug: "cs-syntax",
    title: "C# Syntax",
    group: "C# Tutorial",
    intro: "In C#, code is organized into namespaces, classes, and statements ending with a semicolon (;).",
    sections: [
      {
        heading: "C# Syntax Rules",
        points: [
          "using System; imports core classes like Console.",
          "namespace organizes related classes together.",
          "C# is case-sensitive: MyClass and myclass are different.",
          "Every C# statement ends with a semicolon (;)."
        ],
        example: {
          title: "Classic vs Modern C# Syntax",
          code: `// Classic C# structure
using System;

class Program
{
  static void Main()
  {
    Console.WriteLine("Syntax is clean!");
  }
}`,
          output: `Syntax is clean!`,
          explanation: "Curly braces { } mark the beginning and end of a block of code."
        }
      }
    ],
    exercise: {
      question: "Every statement in C# must end with which character?",
      options: ["; (semicolon)", ": (colon)", ". (dot)", ", (comma)"],
      correctAnswer: "; (semicolon)",
      hint: "Same as C, C++, and Java."
    }
  },
  {
    id: 4,
    slug: "cs-output",
    title: "C# Output",
    group: "C# Tutorial",
    intro: "To output values or print text in C#, use Console.WriteLine() or Console.Write().",
    sections: [
      {
        heading: "WriteLine() vs Write()",
        points: [
          "Console.WriteLine() prints text and moves to a new line.",
          "Console.Write() prints text on the same line.",
          "You can also print numbers and math calculations directly."
        ],
        example: {
          title: "Printing Text & Numbers",
          code: `Console.WriteLine("Hello World!");
Console.WriteLine("I am learning C#.");
Console.Write("Result: ");
Console.WriteLine(3 + 3);`,
          output: `Hello World!\nI am learning C#.\nResult: 6`
        }
      }
    ],
    exercise: {
      question: "Which method prints text WITHOUT adding a new line at the end?",
      options: ["Console.Write()", "Console.WriteLine()", "Console.Print()", "Console.Out()"],
      correctAnswer: "Console.Write()",
      hint: "Remove 'Line' from WriteLine."
    }
  },
  {
    id: 5,
    slug: "cs-comments",
    title: "C# Comments",
    group: "C# Tutorial",
    intro: "Comments explain C# code and prevent execution when testing alternatives.",
    sections: [
      {
        heading: "Single-line & Multi-line Comments",
        points: [
          "Single-line comments start with two forward slashes (//).",
          "Multi-line comments start with /* and end with */.",
          "XML doc comments start with /// for API documentation."
        ],
        example: {
          title: "Using Comments",
          code: `// This is a single-line comment
Console.WriteLine("Hello C#!"); // Inline comment

/* This is a multi-line comment
   spanning multiple lines */
Console.WriteLine("Comments are ignored by the compiler.");`,
          output: `Hello C#!\nComments are ignored by the compiler.`
        }
      }
    ],
    exercise: {
      question: "How do you write a single-line comment in C#?",
      options: ["// comment", "# comment", "-- comment", "<!-- comment -->"],
      correctAnswer: "// comment",
      hint: "Two forward slashes."
    }
  },
  {
    id: 6,
    slug: "cs-variables",
    title: "C# Variables",
    group: "C# Tutorial",
    intro: "Variables are containers for storing data values such as text, numbers, or booleans.",
    sections: [
      {
        heading: "Declaring Variables",
        points: [
          "Syntax: type variableName = value;",
          "string stores text in double quotes (\"Hello\").",
          "int stores whole integers (123, -45).",
          "Use const to make a variable read-only (unchangeable)."
        ],
        example: {
          title: "Variables & Constants",
          code: `string name = "Aarav";
int age = 20;
const double pi = 3.14159;

Console.WriteLine("Name: " + name);
Console.WriteLine("Age: " + age);
Console.WriteLine("Pi: " + pi);`,
          output: `Name: Aarav\nAge: 20\nPi: 3.14159`
        }
      }
    ],
    exercise: {
      question: "Which keyword makes a variable constant and unchangeable?",
      options: ["const", "final", "fixed", "static"],
      correctAnswer: "const",
      hint: "Short for constant."
    }
  },
  {
    id: 7,
    slug: "cs-data-types",
    title: "C# Data Types",
    group: "C# Tutorial",
    intro: "A variable in C# must have a specified data type, or use var so the compiler infers it.",
    sections: [
      {
        heading: "Common Built-in Types",
        table: {
          headers: ["Data Type", "Size", "Description"],
          rows: [
            ["int", "4 bytes", "Whole numbers (-2,147,483,648 to 2,147,483,647)"],
            ["long", "8 bytes", "Large whole numbers (use L suffix)"],
            ["double", "8 bytes", "Floating point numbers up to 15 decimal digits"],
            ["decimal", "16 bytes", "Exact financial/money values (use m suffix)"],
            ["bool", "1 bit", "true or false"],
            ["char", "2 bytes", "Single character in single quotes ('A')"],
            ["string", "2 bytes/char", "Sequence of characters in double quotes"]
          ]
        },
        example: {
          title: "Data Types & var",
          code: `int myNum = 5;
decimal price = 199.99m;
char grade = 'A';
bool isPassed = true;
var message = "Inferred as string";

Console.WriteLine($"{myNum} | ₹{price} | {grade} | {isPassed} | {message}");`,
          output: `5 | ₹199.99 | A | True | Inferred as string`
        }
      }
    ],
    exercise: {
      question: "Which data type is best for exact financial/currency calculations in C#?",
      options: ["decimal", "float", "double", "int"],
      correctAnswer: "decimal",
      hint: "16-byte base-10 floating point type using the 'm' suffix."
    }
  },
  {
    id: 8,
    slug: "cs-type-casting",
    title: "C# Type Casting",
    group: "C# Tutorial",
    intro: "Type casting converts a value from one data type to another, either implicitly or explicitly.",
    sections: [
      {
        heading: "Implicit vs Explicit Casting",
        points: [
          "Implicit (automatic): smaller type to larger type (int → double).",
          "Explicit (manual): larger type to smaller type using (type) syntax.",
          "Built-in helper: Convert.ToInt32(), Convert.ToString(), int.Parse()."
        ],
        example: {
          title: "Casting & Convert",
          code: `int myInt = 9;
double myDouble = myInt;       // Implicit

double d = 9.78;
int truncated = (int)d;        // Explicit -> 9
string text = Convert.ToString(myInt);

Console.WriteLine(myDouble);
Console.WriteLine(truncated);
Console.WriteLine(text + "0");`,
          output: `9\n9\n90`
        }
      }
    ],
    exercise: {
      question: "What is the result of (int)9.78 in C#?",
      options: ["9", "10", "9.78", "Compile error"],
      correctAnswer: "9",
      hint: "Explicitly casting double to int truncates the decimal part."
    }
  },
  {
    id: 9,
    slug: "cs-user-input",
    title: "C# User Input",
    group: "C# Tutorial",
    intro: "Use Console.ReadLine() to read text input typed by the user in the terminal.",
    sections: [
      {
        heading: "Reading Strings and Numbers",
        points: [
          "Console.ReadLine() always returns a nullable string (string?).",
          "Convert string input to int using Convert.ToInt32() or int.TryParse().",
          "Always handle null/empty input safely."
        ],
        example: {
          title: "Reading User Input",
          code: `Console.Write("Enter your name: ");
string? userName = Console.ReadLine();

Console.Write("Enter your age: ");
int age = Convert.ToInt32(Console.ReadLine() ?? "0");

Console.WriteLine($"Hello {userName}, you are {age} years old!");`,
          output: `Enter your name: Manoj\nEnter your age: 21\nHello Manoj, you are 21 years old!`
        }
      }
    ],
    exercise: {
      question: "What return type does Console.ReadLine() have in C#?",
      options: ["string?", "int", "char", "void"],
      correctAnswer: "string?",
      hint: "It reads a line of text and may return null."
    }
  },
  {
    id: 10,
    slug: "cs-operators",
    title: "C# Operators",
    group: "C# Tutorial",
    intro: "Operators perform arithmetic, assignment, comparison, and logical operations on variables and values.",
    sections: [
      {
        heading: "Operator Categories",
        points: [
          "Arithmetic: +, -, *, /, % (modulus), ++, --",
          "Assignment: =, +=, -=, *=, /=",
          "Comparison: ==, !=, >, <, >=, <=",
          "Logical: && (AND), || (OR), ! (NOT)"
        ],
        example: {
          title: "Arithmetic & Logical Operators",
          code: `int x = 10;
x += 5; // 15
bool valid = x > 10 && x < 20;

Console.WriteLine($"x = {x}");
Console.WriteLine($"Remainder 15 % 4 = {x % 4}");
Console.WriteLine($"Is between 10 and 20: {valid}");`,
          output: `x = 15\nRemainder 15 % 4 = 3\nIs between 10 and 20: True`
        }
      }
    ],
    exercise: {
      question: "Which operator returns the division remainder in C#?",
      options: ["%", "/", "//", "mod"],
      correctAnswer: "%",
      hint: "The modulus operator."
    }
  },
  {
    id: 11,
    slug: "cs-math",
    title: "C# Math",
    group: "C# Tutorial",
    intro: "The System.Math class provides built-in methods for mathematical tasks.",
    sections: [
      {
        heading: "Common Math Methods",
        points: [
          "Math.Max(x, y) and Math.Min(x, y) find highest/lowest values.",
          "Math.Sqrt(x) returns the square root.",
          "Math.Abs(x) returns the absolute positive value.",
          "Math.Round(x) rounds to the nearest whole number."
        ],
        example: {
          title: "Using Math Methods",
          code: `Console.WriteLine(Math.Max(5, 10));
Console.WriteLine(Math.Sqrt(64));
Console.WriteLine(Math.Abs(-4.7));
Console.WriteLine(Math.Round(9.6));`,
          output: `10\n8\n4.7\n10`
        }
      }
    ],
    exercise: {
      question: "What does Math.Sqrt(81) return?",
      options: ["9", "81", "18", "3"],
      correctAnswer: "9",
      hint: "Square root of 81."
    }
  },
  {
    id: 12,
    slug: "cs-strings",
    title: "C# Strings",
    group: "C# Tutorial",
    intro: "Strings store text and support interpolation, indexing, and rich built-in methods.",
    sections: [
      {
        heading: "String Interpolation & Methods",
        points: [
          "String interpolation $\"Hello {name}\" is the cleanest way to format strings.",
          "txt.Length returns the number of characters.",
          "ToUpper() and ToLower() change case; Substring() extracts text.",
          "Access characters by index: txt[0]."
        ],
        example: {
          title: "Strings & Interpolation",
          code: `string first = "NextSem";
string second = "Academy";
string full = $"{first} {second}";

Console.WriteLine(full);
Console.WriteLine($"Length: {full.Length}");
Console.WriteLine($"Upper: {full.ToUpper()}");
Console.WriteLine($"First char: {full[0]}");`,
          output: `NextSem Academy\nLength: 15\nUpper: NEXTSEM ACADEMY\nFirst char: N`
        }
      }
    ],
    exercise: {
      question: "Which prefix enables string interpolation in C#?",
      options: ["$", "@", "#", "&"],
      correctAnswer: "$",
      hint: "Placed right before the opening double quote: $\"Hello {name}\"."
    }
  },
  {
    id: 13,
    slug: "cs-booleans",
    title: "C# Booleans",
    group: "C# Tutorial",
    intro: "Booleans represent one of two truth values: true or false.",
    sections: [
      {
        heading: "Boolean Expressions",
        points: [
          "Declared with the bool keyword.",
          "Comparison operators (>, ==, <=) evaluate to a bool.",
          "Booleans power all if conditions and loops."
        ],
        example: {
          title: "Boolean Checks",
          code: `int myAge = 20;
int votingAge = 18;
bool canVote = myAge >= votingAge;

Console.WriteLine(canVote);
Console.WriteLine(10 > 9);`,
          output: `True\nTrue`
        }
      }
    ],
    exercise: {
      question: "What are the only two possible values of a C# bool?",
      options: ["true and false", "0 and 1", "yes and no", "null and valid"],
      correctAnswer: "true and false",
      hint: "Lowercase keywords in C#."
    }
  },
  {
    id: 14,
    slug: "cs-conditions",
    title: "C# If...Else",
    group: "C# Tutorial",
    intro: "Conditional statements execute different code blocks based on boolean conditions.",
    sections: [
      {
        heading: "if, else if, else & Ternary",
        points: [
          "Use if to run code when a condition is true.",
          "Use else if to test a new condition if the first is false.",
          "Use else as the fallback block.",
          "Ternary shorthand: var result = (time < 18) ? \"Good day\" : \"Good evening\";"
        ],
        example: {
          title: "If...Else & Ternary",
          code: `int score = 85;

if (score >= 90)
{
  Console.WriteLine("Grade: A+");
}
else if (score >= 75)
{
  Console.WriteLine("Grade: A");
}
else
{
  Console.WriteLine("Grade: B");
}

string status = (score >= 40) ? "Pass" : "Fail";
Console.WriteLine($"Status: {status}");`,
          output: `Grade: A\nStatus: Pass`
        }
      }
    ],
    exercise: {
      question: "Which operator is the C# shorthand ternary if...else?",
      options: ["? :", "??", "=>", "::"],
      correctAnswer: "? :",
      hint: "condition ? trueExpr : falseExpr"
    }
  },
  {
    id: 15,
    slug: "cs-switch",
    title: "C# Switch",
    group: "C# Tutorial",
    intro: "Use switch statements or modern C# switch expressions to select one of many code blocks.",
    sections: [
      {
        heading: "Classic Switch vs Switch Expression",
        points: [
          "Classic switch uses case, break, and default.",
          "Modern C# switch expressions (=>) return a value concisely with _ as default."
        ],
        example: {
          title: "Switch Statement & Modern Expression",
          code: `int day = 4;
string dayName = day switch
{
  1 => "Monday",
  2 => "Tuesday",
  3 => "Wednesday",
  4 => "Thursday",
  5 => "Friday",
  _ => "Weekend"
};

Console.WriteLine($"Day {day} is {dayName}");`,
          output: `Day 4 is Thursday`
        }
      }
    ],
    exercise: {
      question: "In a modern C# switch expression, which symbol represents the default/discard arm?",
      options: ["_", "*", "default", "else"],
      correctAnswer: "_",
      hint: "The underscore discard pattern."
    }
  },
  {
    id: 16,
    slug: "cs-while-loop",
    title: "C# While Loop",
    group: "C# Tutorial",
    intro: "Loops execute a block of code as long as a specified condition remains true.",
    sections: [
      {
        heading: "while and do/while Loops",
        points: [
          "while checks the condition BEFORE running the block.",
          "do/while runs the block ONCE before checking the condition."
        ],
        example: {
          title: "While Loop Counter",
          code: `int i = 1;
while (i <= 4)
{
  Console.WriteLine($"Count: {i}");
  i++;
}`,
          output: `Count: 1\nCount: 2\nCount: 3\nCount: 4`
        }
      }
    ],
    exercise: {
      question: "Which loop guarantees the code block runs at least once?",
      options: ["do...while", "while", "for", "foreach"],
      correctAnswer: "do...while",
      hint: "The condition is evaluated at the bottom of the loop."
    }
  },
  {
    id: 17,
    slug: "cs-for-loop",
    title: "C# For & Foreach Loop",
    group: "C# Tutorial",
    intro: "Use for when you know the exact number of iterations, and foreach to iterate over arrays or collections.",
    sections: [
      {
        heading: "for vs foreach",
        points: [
          "for (init; condition; step) gives full index control.",
          "foreach (var item in collection) cleanly visits every element without index bugs."
        ],
        example: {
          title: "For and Foreach",
          code: `for (int i = 0; i < 3; i++)
{
  Console.WriteLine($"Step {i}");
}

string[] langs = ["C#", ".NET", "Blazor"];
foreach (string lang in langs)
{
  Console.WriteLine($"Tech: {lang}");
}`,
          output: `Step 0\nStep 1\nStep 2\nTech: C#\nTech: .NET\nTech: Blazor`
        }
      }
    ],
    exercise: {
      question: "Which loop is designed specifically to iterate over elements in an array or List?",
      options: ["foreach", "do", "switch", "goto"],
      correctAnswer: "foreach",
      hint: "Reads 'for each item in collection'."
    }
  },
  {
    id: 18,
    slug: "cs-break",
    title: "C# Break and Continue",
    group: "C# Tutorial",
    intro: "break exits a loop immediately, while continue skips the current iteration and moves to the next.",
    sections: [
      {
        heading: "Controlling Loop Flow",
        points: [
          "break stops the loop completely.",
          "continue skips the rest of the current iteration."
        ],
        example: {
          title: "Break & Continue",
          code: `for (int i = 0; i < 6; i++)
{
  if (i == 2) continue; // Skip 2
  if (i == 5) break;    // Stop at 5
  Console.WriteLine(i);
}`,
          output: `0\n1\n3\n4`
        }
      }
    ],
    exercise: {
      question: "Which keyword skips only the current loop iteration?",
      options: ["continue", "break", "return", "skip"],
      correctAnswer: "continue",
      hint: "Continues to the next iteration."
    }
  },
  {
    id: 19,
    slug: "cs-arrays",
    title: "C# Arrays",
    group: "C# Tutorial",
    intro: "Arrays store multiple values of the same type in a single fixed-size variable.",
    sections: [
      {
        heading: "Creating, Accessing & Sorting Arrays",
        points: [
          "C# 12 collection expression syntax: string[] cars = [\"Volvo\", \"BMW\", \"Ford\"];",
          "Arrays are 0-indexed: cars[0] is the first item.",
          "Array.Sort(cars) sorts elements alphabetically or numerically."
        ],
        example: {
          title: "Arrays & Array.Sort",
          code: `int[] scores = [88, 95, 72, 99];
Array.Sort(scores);

Console.WriteLine($"Count: {scores.Length}");
Console.WriteLine($"Highest: {scores[^1]}");
foreach (int s in scores)
{
  Console.Write(s + " ");
}`,
          output: `Count: 4\nHighest: 99\n72 88 95 99 `
        }
      }
    ],
    exercise: {
      question: "What index is the first element of a C# array?",
      options: ["0", "1", "-1", "null"],
      correctAnswer: "0",
      hint: "C# arrays are zero-based."
    }
  },
  {
    id: 20,
    slug: "cs-methods",
    title: "C# Methods & Parameters",
    group: "C# Methods",
    intro: "A method is a reusable block of code that runs when called, optionally accepting parameters and returning a value.",
    sections: [
      {
        heading: "Defining & Calling Methods",
        points: [
          "Methods can take parameters, default values, and named arguments.",
          "Use void when a method returns nothing, or specify a return type like int/string.",
          "Method overloading lets multiple methods share the same name with different parameter types."
        ],
        example: {
          title: "Methods, Defaults & Overloading",
          code: `static int Add(int a, int b) => a + b;
static double Add(double a, double b) => a + b;
static void Greet(string name, string role = "Developer")
{
  Console.WriteLine($"Welcome {name} ({role})");
}

Greet("Riya");
Greet(role: "Architect", name: "Kabir");
Console.WriteLine(Add(5, 7));
Console.WriteLine(Add(2.5, 3.5));`,
          output: `Welcome Riya (Developer)\nWelcome Kabir (Architect)\n12\n6`
        }
      }
    ],
    exercise: {
      question: "What is it called when two methods have the same name but different parameter lists?",
      options: ["Method Overloading", "Method Overriding", "Inheritance", "Recursion"],
      correctAnswer: "Method Overloading",
      hint: "Same name, different signatures."
    }
  },
  {
    id: 21,
    slug: "cs-oop",
    title: "C# OOP, Classes & Constructors",
    group: "C# Classes",
    intro: "Object-Oriented Programming (OOP) models real-world entities as Classes (blueprints) and Objects (instances).",
    sections: [
      {
        heading: "Classes, Objects & C# 12 Primary Constructors",
        points: [
          "A class defines fields, properties, and methods.",
          "An object is created with the new keyword.",
          "C# 12 Primary Constructors let you pass dependencies right in the class header."
        ],
        example: {
          title: "Class & Primary Constructor",
          code: `var car = new Car("Tesla", 2026);
car.Honk();

public class Car(string brand, int year)
{
  public string Brand { get; } = brand;
  public int Year { get; } = year;

  public void Honk() => Console.WriteLine($"{Brand} ({Year}): Beep!");
}`,
          output: `Tesla (2026): Beep!`
        }
      }
    ],
    exercise: {
      question: "Which keyword creates a new object instance from a class?",
      options: ["new", "create", "make", "class"],
      correctAnswer: "new",
      hint: "var obj = ___ MyClass();"
    }
  },
  {
    id: 22,
    slug: "cs-properties",
    title: "C# Properties & Access Modifiers",
    group: "C# Classes",
    intro: "Properties combine fields and getter/setter methods to safely encapsulate class data.",
    sections: [
      {
        heading: "Access Modifiers & Auto-Properties",
        points: [
          "public: accessible everywhere; private: accessible only inside the same class.",
          "protected: accessible in the class and derived subclasses.",
          "Auto-property syntax: public string Name { get; set; } = \"\";",
          "init-only setter ({ get; init; }) allows setting only during object creation."
        ],
        example: {
          title: "Encapsulation with Properties",
          code: `var user = new Student { Name = "Ananya" };
user.Marks = 92;
Console.WriteLine($"{user.Name} scored {user.Marks}");

public class Student
{
  public required string Name { get; init; }
  private int _marks;
  public int Marks
  {
    get => _marks;
    set => _marks = (value >= 0 && value <= 100) ? value : 0;
  }
}`,
          output: `Ananya scored 92`
        }
      }
    ],
    exercise: {
      question: "Which access modifier restricts a member so it is only visible inside its own class?",
      options: ["private", "public", "internal", "protected"],
      correctAnswer: "private",
      hint: "The strictest encapsulation modifier."
    }
  },
  {
    id: 23,
    slug: "cs-inheritance",
    title: "C# Inheritance & Polymorphism",
    group: "C# Classes",
    intro: "Inheritance lets a derived class reuse members from a base class using the colon (:) symbol, while polymorphism lets subclasses override behavior.",
    sections: [
      {
        heading: "Base & Derived Classes",
        points: [
          "Use : BaseClass to inherit fields and methods.",
          "Mark base methods virtual and subclass methods override for polymorphism.",
          "Use sealed on a class to prevent further inheritance."
        ],
        example: {
          title: "virtual & override",
          code: `Animal myDog = new Dog();
Animal myCat = new Cat();
myDog.Speak();
myCat.Speak();

public class Animal
{
  public virtual void Speak() => Console.WriteLine("Animal sound");
}
public class Dog : Animal
{
  public override void Speak() => Console.WriteLine("Dog: Woof!");
}
public class Cat : Animal
{
  public override void Speak() => Console.WriteLine("Cat: Meow!");
}`,
          output: `Dog: Woof!\nCat: Meow!`
        }
      }
    ],
    exercise: {
      question: "Which symbol is used in C# to inherit from a base class?",
      options: [": (colon)", "extends", "->", "implements"],
      correctAnswer: ": (colon)",
      hint: "class Dog : Animal"
    }
  },
  {
    id: 24,
    slug: "cs-interface",
    title: "C# Abstraction & Interfaces",
    group: "C# Classes",
    intro: "Abstract classes and interfaces hide implementation details and define clean contracts that classes must implement.",
    sections: [
      {
        heading: "Abstract Classes vs Interfaces",
        points: [
          "An abstract class cannot be instantiated directly and may contain abstract + concrete methods.",
          "An interface defines a pure contract; a class can implement multiple interfaces.",
          "By convention, C# interface names start with I (e.g. IPayment, ILogger)."
        ],
        example: {
          title: "Implementing Multiple Interfaces",
          code: `var doc = new Invoice();
doc.Print();
doc.Save();

public interface IPrintable { void Print(); }
public interface ISaveable { void Save(); }

public class Invoice : IPrintable, ISaveable
{
  public void Print() => Console.WriteLine("Printing Invoice...");
  public void Save() => Console.WriteLine("Saved Invoice to disk.");
}`,
          output: `Printing Invoice...\nSaved Invoice to disk.`
        }
      }
    ],
    exercise: {
      question: "Can a C# class implement multiple interfaces at the same time?",
      options: ["Yes, separated by commas", "No, only one", "Only if sealed", "Only in structs"],
      correctAnswer: "Yes, separated by commas",
      hint: "class MyClass : IFirst, ISecond"
    }
  },
  {
    id: 25,
    slug: "cs-enums",
    title: "C# Enums & Records",
    group: "C# Classes",
    intro: "Enums represent a fixed group of named constants, while C# Records provide concise immutable data models with value equality.",
    sections: [
      {
        heading: "Enums & Positional Records",
        points: [
          "enum Level { Low, Medium, High } gives readable names to integer constants.",
          "record Person(string Name, int Age) creates an immutable reference type in one line.",
          "Records compare by value, not memory reference, and support 'with' expressions."
        ],
        example: {
          title: "Enum & C# Record",
          code: `var status = OrderStatus.Shipped;
var p1 = new Product("Keyboard", 1499m);
var p2 = p1 with { Price = 1299m };

Console.WriteLine($"Order: {status}");
Console.WriteLine(p1);
Console.WriteLine(p2);

enum OrderStatus { Pending, Shipped, Delivered }
record Product(string Name, decimal Price);`,
          output: `Order: Shipped\nProduct { Name = Keyboard, Price = 1499 }\nProduct { Name = Keyboard, Price = 1299 }`
        }
      }
    ],
    exercise: {
      question: "Which keyword creates a modified copy of an immutable C# record?",
      options: ["with", "clone", "copy", "mutate"],
      correctAnswer: "with",
      hint: "var updated = original ___ { Price = 100 };"
    }
  },
  {
    id: 26,
    slug: "cs-exceptions",
    title: "C# Exceptions (Try...Catch)",
    group: "C# Advanced (.NET 8+)",
    intro: "Use try, catch, and finally blocks to handle runtime errors gracefully without crashing your application.",
    sections: [
      {
        heading: "Try, Catch, Finally & Throw",
        points: [
          "try wraps code that might fail.",
          "catch handles specific exceptions (e.g., DivideByZeroException).",
          "finally always runs (cleanup), whether an error occurred or not.",
          "Use throw new ArgumentException(...) to raise custom validation errors."
        ],
        example: {
          title: "Safe Exception Handling",
          code: `try
{
  int[] nums = [10, 20, 30];
  Console.WriteLine(nums[10]);
}
catch (IndexOutOfRangeException ex)
{
  Console.WriteLine($"Handled error: {ex.Message}");
}
finally
{
  Console.WriteLine("Cleanup complete.");
}`,
          output: `Handled error: Index was outside the bounds of the array.\nCleanup complete.`
        }
      }
    ],
    exercise: {
      question: "Which block always executes after try/catch regardless of whether an exception occurred?",
      options: ["finally", "always", "ensure", "default"],
      correctAnswer: "finally",
      hint: "try { } catch { } ___ { }"
    }
  },
  {
    id: 27,
    slug: "cs-files",
    title: "C# Files & JSON",
    group: "C# Advanced (.NET 8+)",
    intro: "The System.IO.File class and System.Text.Json namespace let you read, write, and serialize files across Windows and Linux.",
    sections: [
      {
        heading: "File I/O & System.Text.Json",
        points: [
          "File.WriteAllText() creates/writes a text file; File.ReadAllText() reads it.",
          "Use Path.Combine() for cross-platform directory paths.",
          "JsonSerializer.Serialize() converts C# objects to JSON in one call."
        ],
        example: {
          title: "Write Text & Serialize JSON",
          code: `using System.Text.Json;

var profile = new { Name = "NextSem", Version = 8 };
string json = JsonSerializer.Serialize(profile);
Console.WriteLine(json);`,
          output: `{"Name":"NextSem","Version":8}`
        }
      }
    ],
    exercise: {
      question: "Which built-in .NET namespace provides high-speed JSON serialization?",
      options: ["System.Text.Json", "System.Xml.Json", "Microsoft.Json", "System.IO.Json"],
      correctAnswer: "System.Text.Json",
      hint: "Included out of the box in .NET 8+."
    }
  },
  {
    id: 28,
    slug: "cs-collections-linq",
    title: "C# List, Dictionary & LINQ",
    group: "C# Advanced (.NET 8+)",
    intro: "Generic collections like List<T> and Dictionary<K,V> combined with LINQ make filtering and transforming data effortless.",
    sections: [
      {
        heading: "Collections & LINQ Queries",
        points: [
          "List<T> is a dynamically resizable list.",
          "Dictionary<TKey, TValue> provides O(1) key-value lookups.",
          "LINQ methods (.Where, .Select, .OrderBy) query any collection cleanly."
        ],
        example: {
          title: "List<T> + LINQ Filtering",
          code: `List<int> marks = [42, 85, 91, 67, 98];

var topMarks = marks
  .Where(m => m >= 80)
  .OrderByDescending(m => m)
  .ToList();

Console.WriteLine("Top Marks: " + string.Join(", ", topMarks));`,
          output: `Top Marks: 98, 91, 85`
        }
      }
    ],
    exercise: {
      question: "Which LINQ method filters elements matching a condition?",
      options: [".Where()", ".Select()", ".Filter()", ".Map()"],
      correctAnswer: ".Where()",
      hint: "Equivalent to SQL's WHERE clause."
    }
  }
];
