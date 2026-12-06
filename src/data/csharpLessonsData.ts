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
  group: "C# Tutorial" | "C# Methods" | "C# Classes" | "C# Data Structures" | "C# Advanced (.NET 8+)";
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
    title: "C# Methods",
    group: "C# Methods",
    intro: "A method is a block of code which only runs when it is called. Methods reuse code: define once, and use many times.",
    sections: [
      {
        heading: "Create & Call a Method",
        points: [
          "A method is defined inside a class with a return type (or void) and parentheses ().",
          "static means the method belongs to the class itself rather than an object.",
          "Call a method by writing its name followed by () and a semicolon."
        ],
        example: {
          title: "Creating and Calling a Method",
          code: `static void MyMethod()
{
  Console.WriteLine("I just got executed!");
}

MyMethod();
MyMethod();`,
          output: `I just got executed!\nI just got executed!`
        }
      }
    ],
    exercise: {
      question: "Which return type means a method does NOT return a value?",
      options: ["void", "null", "empty", "none"],
      correctAnswer: "void",
      hint: "Used in static void MyMethod()."
    }
  },
  {
    id: 21,
    slug: "cs-method-parameters",
    title: "C# Method Parameters",
    group: "C# Methods",
    intro: "Information can be passed to methods as parameters, with support for default values, return values, and named arguments.",
    sections: [
      {
        heading: "Parameters, Default Values & Return Values",
        points: [
          "Parameters act as variables inside the method.",
          "Default parameter values (string country = \"India\") are used when an argument is omitted.",
          "Use return to send a value back from a non-void method.",
          "Named arguments (child3: \"John\") let you pass arguments in any order."
        ],
        example: {
          title: "Parameters, Defaults & Named Arguments",
          code: `static int Multiply(int x, int y) => x * y;

static void PrintCountry(string name, string country = "India")
{
  Console.WriteLine($"{name} is from {country}");
}

PrintCountry("Aarav");
PrintCountry(country: "Japan", name: "Kenji");
Console.WriteLine($"5 * 4 = {Multiply(5, 4)}");`,
          output: `Aarav is from India\nKenji is from Japan\n5 * 4 = 20`
        }
      }
    ],
    exercise: {
      question: "Which keyword sends a result back from a method?",
      options: ["return", "output", "send", "yield"],
      correctAnswer: "return",
      hint: "Used inside non-void methods."
    }
  },
  {
    id: 22,
    slug: "cs-method-overloading",
    title: "C# Method Overloading",
    group: "C# Methods",
    intro: "With method overloading, multiple methods can have the same name with different parameter types or counts.",
    sections: [
      {
        heading: "Overloading Same Method Name",
        points: [
          "Instead of naming two methods PlusMethodInt and PlusMethodDouble, name both PlusMethod.",
          "The C# compiler picks the right overload based on the argument types."
        ],
        example: {
          title: "Overloaded PlusMethod",
          code: `static int PlusMethod(int x, int y) => x + y;
static double PlusMethod(double x, double y) => x + y;

int myNum1 = PlusMethod(8, 5);
double myNum2 = PlusMethod(4.3, 6.26);

Console.WriteLine("Int: " + myNum1);
Console.WriteLine("Double: " + myNum2);`,
          output: `Int: 13\nDouble: 10.56`
        }
      }
    ],
    exercise: {
      question: "What must differ between two overloaded methods with the same name?",
      options: ["Their parameter list (types or count)", "Only their return type", "Only their variable names", "Only their comments"],
      correctAnswer: "Their parameter list (types or count)",
      hint: "The compiler distinguishes overloads by parameter signatures."
    }
  },
  {
    id: 23,
    slug: "cs-scope",
    title: "C# Scope",
    group: "C# Methods",
    intro: "In C#, variables are only accessible inside the region (block or method) where they are created. This is called scope.",
    sections: [
      {
        heading: "Method Scope & Block Scope",
        points: [
          "Method Scope: variables declared inside a method cannot be used outside that method.",
          "Block Scope: variables declared inside { } (like an if or for block) only exist inside those braces."
        ],
        example: {
          title: "Variable Scope",
          code: `int x = 100; // Accessible in outer block
{
  int y = 50; // Only accessible inside this block
  Console.WriteLine(x + y);
}
Console.WriteLine(x);`,
          output: `150\n100`
        }
      }
    ],
    exercise: {
      question: "Where is a variable declared inside an if { ... } block accessible?",
      options: ["Only inside that { ... } block", "Anywhere in the program", "Inside all other methods", "After the class ends"],
      correctAnswer: "Only inside that { ... } block",
      hint: "Block scope limits visibility to the enclosing curly braces."
    }
  },
  {
    id: 24,
    slug: "cs-recursion",
    title: "C# Recursion",
    group: "C# Methods",
    intro: "Recursion is the technique of making a method call itself to break down complex problems into simpler subproblems.",
    sections: [
      {
        heading: "Base Case & Recursive Call",
        points: [
          "Every recursive method MUST have a halting condition (base case) to avoid infinite recursion.",
          "Classic examples include Factorial, Fibonacci, and tree traversal."
        ],
        example: {
          title: "Recursive Sum (1 to N)",
          code: `static int Sum(int k)
{
  if (k > 0)
    return k + Sum(k - 1);
  else
    return 0;
}

Console.WriteLine($"Sum 1..10 = {Sum(10)}");`,
          output: `Sum 1..10 = 55`
        }
      }
    ],
    exercise: {
      question: "What happens if a recursive method has no halting (base) condition?",
      options: ["StackOverflowException", "It returns 0 automatically", "It converts into a for loop", "Nothing happens"],
      correctAnswer: "StackOverflowException",
      hint: "Each call pushes a frame onto the call stack until it overflows."
    }
  },
  {
    id: 25,
    slug: "cs-oop",
    title: "C# OOP",
    group: "C# Classes",
    intro: "OOP stands for Object-Oriented Programming. It organizes software around objects rather than just functions and logic.",
    sections: [
      {
        heading: "Classes and Objects",
        points: [
          "A Class is a template/blueprint (e.g. Fruit or Car).",
          "An Object is an instance created from a class (e.g. Apple, Banana, Tesla).",
          "OOP makes code faster to maintain, modular, and DRY (Don't Repeat Yourself)."
        ],
        example: {
          title: "Blueprint vs Objects",
          code: `var apple = new Fruit("Apple", "Red");
var mango = new Fruit("Mango", "Yellow");

Console.WriteLine($"{apple.Name} is {apple.Color}");
Console.WriteLine($"{mango.Name} is {mango.Color}");

class Fruit(string name, string color)
{
  public string Name { get; } = name;
  public string Color { get; } = color;
}`,
          output: `Apple is Red\nMango is Yellow`
        }
      }
    ],
    exercise: {
      question: "What is the relationship between a Class and an Object?",
      options: ["A class is a blueprint; an object is an instance of that class", "An object is a blueprint; a class is a variable", "They are identical", "Classes only exist in Python"],
      correctAnswer: "A class is a blueprint; an object is an instance of that class",
      hint: "Think Car (class) vs Volvo/Tesla (objects)."
    }
  },
  {
    id: 26,
    slug: "cs-classes",
    title: "C# Classes and Objects",
    group: "C# Classes",
    intro: "Everything in C# is associated with classes and objects, along with their attributes (fields) and methods.",
    sections: [
      {
        heading: "Create a Class & Multiple Objects",
        points: [
          "Use the class keyword to define a class.",
          "Create an object using the new keyword.",
          "You can create multiple independent objects from one class."
        ],
        example: {
          title: "Creating Multiple Objects",
          code: `Car myCar1 = new Car();
Car myCar2 = new Car();
myCar2.color = "blue";

Console.WriteLine(myCar1.color);
Console.WriteLine(myCar2.color);

class Car
{
  public string color = "red";
}`,
          output: `red\nblue`
        }
      }
    ],
    exercise: {
      question: "Which keyword creates an object from a class?",
      options: ["new", "object", "create", "instance"],
      correctAnswer: "new",
      hint: "Car myObj = ___ Car();"
    }
  },
  {
    id: 27,
    slug: "cs-class-members",
    title: "C# Class Members",
    group: "C# Classes",
    intro: "Fields and methods inside classes are often referred to as Class Members.",
    sections: [
      {
        heading: "Fields & Object Methods",
        points: [
          "Variables inside a class are called fields (or attributes).",
          "You can leave fields blank when declaring and set them per object.",
          "Methods inside a class access the object's own fields."
        ],
        example: {
          title: "Fields & Methods",
          code: `Car ford = new Car();
ford.model = "Mustang";
ford.maxSpeed = 250;
ford.FullThrottle();

class Car
{
  public string model = "";
  public int maxSpeed;
  public void FullThrottle() =>
    Console.WriteLine($"{model} is going at {maxSpeed} km/h!");
}`,
          output: `Mustang is going at 250 km/h!`
        }
      }
    ],
    exercise: {
      question: "What are variables declared directly inside a class called?",
      options: ["Fields", "Parameters", "Namespaces", "Namespaces"],
      correctAnswer: "Fields",
      hint: "Fields and methods together are Class Members."
    }
  },
  {
    id: 28,
    slug: "cs-constructors",
    title: "C# Constructors",
    group: "C# Classes",
    intro: "A constructor is a special method used to initialize objects. It runs automatically when an object is created.",
    sections: [
      {
        heading: "Classic Constructors & C# 12 Primary Constructors",
        points: [
          "A classic constructor has the exact same name as the class and no return type.",
          "Constructors can accept parameters to initialize fields.",
          "C# 12 Primary Constructors let you put parameters directly on the class header."
        ],
        example: {
          title: "Classic vs C# 12 Primary Constructor",
          code: `var ford = new ClassicCar("Mustang");
var tesla = new ModernCar("Model 3");

Console.WriteLine(ford.model);
Console.WriteLine(tesla.Model);

class ClassicCar
{
  public string model;
  public ClassicCar(string modelName) { model = modelName; }
}

class ModernCar(string model)
{
  public string Model { get; } = model;
}`,
          output: `Mustang\nModel 3`
        }
      }
    ],
    exercise: {
      question: "When is a class constructor called?",
      options: ["Automatically when an object is created with new", "Only when you call .Init()", "At program shutdown", "Only inside loops"],
      correctAnswer: "Automatically when an object is created with new",
      hint: "It initializes the new object."
    }
  },
  {
    id: 29,
    slug: "cs-this",
    title: "C# this Keyword",
    group: "C# Classes",
    intro: "The this keyword refers to the current instance of the class, useful when parameter names match field names.",
    sections: [
      {
        heading: "Disambiguating Fields with this",
        points: [
          "Use this.name = name when a constructor parameter has the same name as a field.",
          "You can also pass 'this' as an argument or chain constructors using : this(...)."
        ],
        example: {
          title: "Using this Keyword",
          code: `var p = new Person("Rohan");
p.Show();

class Person
{
  private string name;
  public Person(string name)
  {
    this.name = name;
  }
  public void Show() => Console.WriteLine($"Person: {this.name}");
}`,
          output: `Person: Rohan`
        }
      }
    ],
    exercise: {
      question: "What does the 'this' keyword refer to inside an instance method?",
      options: ["The current object instance", "The parent class", "A static variable", "The namespace"],
      correctAnswer: "The current object instance",
      hint: "Distinguishes the current instance's fields from local parameters."
    }
  },
  {
    id: 30,
    slug: "cs-access-modifiers",
    title: "C# Access Modifiers",
    group: "C# Classes",
    intro: "Access modifiers set the visibility of classes, fields, properties, and methods.",
    sections: [
      {
        heading: "The 4 Core Access Modifiers",
        table: {
          headers: ["Modifier", "Description"],
          rows: [
            ["public", "Accessible for all classes"],
            ["private", "Only accessible within the same class (default for members)"],
            ["protected", "Accessible within the same class and derived subclasses"],
            ["internal", "Only accessible within the same assembly/project (default for classes)"]
          ]
        },
        example: {
          title: "Public vs Private",
          code: `var acc = new SecretBox();
Console.WriteLine(acc.Reveal());

class SecretBox
{
  private string _code = "XYZ-99";
  public string Reveal() => $"Code length: {_code.Length}";
}`,
          output: `Code length: 6`
        }
      }
    ],
    exercise: {
      question: "What is the default access modifier for class members if none is specified?",
      options: ["private", "public", "protected", "internal"],
      correctAnswer: "private",
      hint: "C# hides class members by default for safety."
    }
  },
  {
    id: 31,
    slug: "cs-properties",
    title: "C# Properties (Get and Set)",
    group: "C# Classes",
    intro: "Properties implement Encapsulation: hiding sensitive field data and exposing controlled get and set accessors.",
    sections: [
      {
        heading: "Auto-Properties, Validation & init",
        points: [
          "A property is like a combination of a variable and a method (get and set).",
          "Auto-implemented shorthand: public string Name { get; set; }",
          "Use init instead of set to allow setting only during object initialization."
        ],
        example: {
          title: "Encapsulation with Properties",
          code: `var s = new Student { Name = "Ananya" };
s.Age = 20;
Console.WriteLine($"{s.Name}, Age: {s.Age}");

class Student
{
  public required string Name { get; init; }
  private int _age;
  public int Age
  {
    get => _age;
    set => _age = value > 0 ? value : 18;
  }
}`,
          output: `Ananya, Age: 20`
        }
      }
    ],
    exercise: {
      question: "Which OOP principle hides internal data and exposes controlled access via properties?",
      options: ["Encapsulation", "Polymorphism", "Inheritance", "Recursion"],
      correctAnswer: "Encapsulation",
      hint: "Wrapping data and validation together inside a class."
    }
  },
  {
    id: 32,
    slug: "cs-static",
    title: "C# Static",
    group: "C# Classes",
    intro: "A static member belongs to the class itself rather than to any specific object instance.",
    sections: [
      {
        heading: "Static Classes, Fields & Methods",
        points: [
          "Access static members directly via ClassName.Member without using 'new'.",
          "Static fields are shared across all instances of a class.",
          "A static class (like System.Math) cannot be instantiated."
        ],
        example: {
          title: "Static Counter",
          code: `new Counter();
new Counter();
new Counter();
Console.WriteLine($"Total created: {Counter.Count}");

class Counter
{
  public static int Count { get; private set; }
  public Counter() { Count++; }
}`,
          output: `Total created: 3`
        }
      }
    ],
    exercise: {
      question: "How do you access a static method of a class?",
      options: ["ClassName.MethodName()", "new ClassName().MethodName()", "static.MethodName()", "this.MethodName()"],
      correctAnswer: "ClassName.MethodName()",
      hint: "No object instance is required."
    }
  },
  {
    id: 33,
    slug: "cs-inheritance",
    title: "C# Inheritance",
    group: "C# Classes",
    intro: "Inheritance lets one class (derived/child) inherit fields and methods from another class (base/parent) using :.",
    sections: [
      {
        heading: "Base & Derived Classes",
        points: [
          "Syntax: class Car : Vehicle",
          "Use the sealed keyword on a class if you don't want other classes to inherit from it.",
          "C# supports single class inheritance (one base class), plus multiple interfaces."
        ],
        example: {
          title: "Inheriting from Vehicle",
          code: `Car myCar = new Car();
myCar.Honk();
Console.WriteLine($"{myCar.brand} {myCar.modelName}");

class Vehicle
{
  public string brand = "Ford";
  public void Honk() => Console.WriteLine("Tuut, tuut!");
}

class Car : Vehicle
{
  public string modelName = "Mustang";
}`,
          output: `Tuut, tuut!\nFord Mustang`
        }
      }
    ],
    exercise: {
      question: "Which keyword prevents other classes from inheriting from your class?",
      options: ["sealed", "final", "const", "locked"],
      correctAnswer: "sealed",
      hint: "sealed class MyClass { }"
    }
  },
  {
    id: 34,
    slug: "cs-polymorphism",
    title: "C# Polymorphism",
    group: "C# Classes",
    intro: "Polymorphism means \"many forms\" — subclasses can override a base class method to provide their own behavior.",
    sections: [
      {
        heading: "virtual & override",
        points: [
          "Mark the base class method with virtual.",
          "Mark the derived class method with override.",
          "Calling AnimalSound() on an Animal reference runs the actual subclass implementation at runtime."
        ],
        example: {
          title: "Polymorphic Animal Sounds",
          code: `Animal a1 = new Pig();
Animal a2 = new Dog();
a1.AnimalSound();
a2.AnimalSound();

class Animal
{
  public virtual void AnimalSound() => Console.WriteLine("Animal sound");
}
class Pig : Animal
{
  public override void AnimalSound() => Console.WriteLine("Pig: wee wee");
}
class Dog : Animal
{
  public override void AnimalSound() => Console.WriteLine("Dog: bow wow");
}`,
          output: `Pig: wee wee\nDog: bow wow`
        }
      }
    ],
    exercise: {
      question: "Which keyword pair enables method overriding in C#?",
      options: ["virtual in base, override in derived", "abstract in derived, virtual in base", "new in base, static in derived", "extends and implements"],
      correctAnswer: "virtual in base, override in derived",
      hint: "Base allows overriding with 'virtual', child replaces it with 'override'."
    }
  },
  {
    id: 35,
    slug: "cs-abstract",
    title: "C# Abstraction",
    group: "C# Classes",
    intro: "Data abstraction hides internal details and shows only essential functionality using abstract classes or interfaces.",
    sections: [
      {
        heading: "Abstract Classes & Methods",
        points: [
          "An abstract class cannot be instantiated with 'new'.",
          "An abstract method has no body; derived classes MUST override it.",
          "Abstract classes can also contain normal (concrete) methods."
        ],
        example: {
          title: "Abstract Class Example",
          code: `Pig myPig = new Pig();
myPig.AnimalSound();
myPig.Sleep();

abstract class Animal
{
  public abstract void AnimalSound();
  public void Sleep() => Console.WriteLine("Zzz");
}

class Pig : Animal
{
  public override void AnimalSound() => Console.WriteLine("The pig says: wee wee");
}`,
          output: `The pig says: wee wee\nZzz`
        }
      }
    ],
    exercise: {
      question: "Can you create an object directly from an abstract class using 'new'?",
      options: ["No, you must inherit from it first", "Yes, always", "Only with static fields", "Only in Debug mode"],
      correctAnswer: "No, you must inherit from it first",
      hint: "Abstract classes are incomplete blueprints."
    }
  },
  {
    id: 36,
    slug: "cs-interface",
    title: "C# Interface",
    group: "C# Classes",
    intro: "An interface is a completely abstract contract containing only method/property signatures that implementing classes must define.",
    sections: [
      {
        heading: "Single & Multiple Interfaces",
        points: [
          "By convention, C# interfaces start with I (e.g. IAnimal, IFirstInterface).",
          "A class implements an interface using : without needing the override keyword.",
          "Unlike classes, a class can implement multiple interfaces separated by commas."
        ],
        example: {
          title: "Multiple Interfaces",
          code: `DemoClass obj = new DemoClass();
obj.MyMethod();
obj.MyOtherMethod();

interface IFirst { void MyMethod(); }
interface ISecond { void MyOtherMethod(); }

class DemoClass : IFirst, ISecond
{
  public void MyMethod() => Console.WriteLine("Some text...");
  public void MyOtherMethod() => Console.WriteLine("Some other text...");
}`,
          output: `Some text...\nSome other text...`
        }
      }
    ],
    exercise: {
      question: "Do you use the 'override' keyword when implementing an interface method?",
      options: ["No", "Yes, always", "Only for void methods", "Only for public classes"],
      correctAnswer: "No",
      hint: "Unlike abstract base classes, interfaces don't use 'override'."
    }
  },
  {
    id: 37,
    slug: "cs-enums",
    title: "C# Enums",
    group: "C# Classes",
    intro: "An enum is a special value-type class representing a group of named constants (unchangeable read-only values).",
    sections: [
      {
        heading: "Creating & Using Enums",
        points: [
          "By default, the first enum item has value 0, second has 1, etc.",
          "Cast an enum to (int) to inspect its underlying numeric value.",
          "Enums pair cleanly with switch statements."
        ],
        example: {
          title: "Enum with Switch",
          code: `Level myVar = Level.Medium;
Console.WriteLine($"{myVar} = {(int)myVar}");

enum Level { Low, Medium, High }`,
          output: `Medium = 1`
        }
      }
    ],
    exercise: {
      question: "What is the default integer value of the first item in an enum?",
      options: ["0", "1", "-1", "10"],
      correctAnswer: "0",
      hint: "Just like array indices, enums start at 0 by default."
    }
  },
  {
    id: 38,
    slug: "cs-structs",
    title: "C# Structs & Records",
    group: "C# Classes",
    intro: "Structs are lightweight value types allocated inline (stack), while Records (C# 9+) give immutable reference/value models with built-in value equality.",
    sections: [
      {
        heading: "struct vs record",
        points: [
          "struct is a value type (copied by value) ideal for small data like Point(X, Y).",
          "record is ideal for immutable DTOs with automatic ToString(), Equals(), and 'with' mutation."
        ],
        example: {
          title: "Readonly Struct & Positional Record",
          code: `var pt = new Point(3, 4);
var p1 = new Book("C# 12", 599m);
var p2 = p1 with { Price = 499m };

Console.WriteLine($"Point: ({pt.X}, {pt.Y})");
Console.WriteLine(p2);

readonly struct Point(int x, int y)
{
  public int X { get; } = x;
  public int Y { get; } = y;
}
record Book(string Title, decimal Price);`,
          output: `Point: (3, 4)\nBook { Title = C# 12, Price = 499 }`
        }
      }
    ],
    exercise: {
      question: "Are C# structs value types or reference types?",
      options: ["Value types", "Reference types", "Pointer types", "Dynamic types"],
      correctAnswer: "Value types",
      hint: "Classes are reference types; structs are value types."
    }
  },
  {
    id: 39,
    slug: "cs-list",
    title: "C# List",
    group: "C# Data Structures",
    intro: "List<T> is a generic, dynamically resizable collection in System.Collections.Generic.",
    sections: [
      {
        heading: "Add, Remove, Sort & Iterate",
        points: [
          "Unlike arrays, List<T> grows and shrinks dynamically.",
          "Use .Add(), .Remove(), .Contains(), .Sort(), and .Count."
        ],
        example: {
          title: "Working with List<string>",
          code: `List<string> cars = ["Volvo", "BMW", "Ford"];
cars.Add("Tesla");
cars.Sort();

Console.WriteLine($"Total: {cars.Count}");
foreach (var car in cars)
{
  Console.WriteLine(car);
}`,
          output: `Total: 4\nBMW\nFord\nTesla\nVolvo`
        }
      }
    ],
    exercise: {
      question: "Which property returns the number of items in a List<T>?",
      options: [".Count", ".Length", ".Size", ".Total"],
      correctAnswer: ".Count",
      hint: "Arrays use .Length; List<T> uses .Count."
    }
  },
  {
    id: 40,
    slug: "cs-dictionary",
    title: "C# Dictionary",
    group: "C# Data Structures",
    intro: "Dictionary<TKey, TValue> stores unique keys mapped to values for ultra-fast O(1) lookups.",
    sections: [
      {
        heading: "Key-Value Pairs & TryGetValue",
        points: [
          "Keys must be unique; values can be duplicated.",
          "Use TryGetValue(key, out value) to safely look up keys without exceptions."
        ],
        example: {
          title: "Capital Cities Dictionary",
          code: `var capitals = new Dictionary<string, string>
{
  ["India"] = "New Delhi",
  ["Japan"] = "Tokyo"
};

if (capitals.TryGetValue("India", out string? city))
{
  Console.WriteLine($"Capital of India: {city}");
}`,
          output: `Capital of India: New Delhi`
        }
      }
    ],
    exercise: {
      question: "Which method safely looks up a Dictionary key without throwing KeyNotFoundException?",
      options: ["TryGetValue()", "FindKey()", "SafeRead()", "GetOrNull()"],
      correctAnswer: "TryGetValue()",
      hint: "Returns true/false and outputs the value via 'out'."
    }
  },
  {
    id: 41,
    slug: "cs-hashset",
    title: "C# HashSet",
    group: "C# Data Structures",
    intro: "HashSet<T> stores a collection of unique elements with zero duplicates allowed.",
    sections: [
      {
        heading: "Unique Elements & Set Operations",
        points: [
          "Adding a duplicate element to a HashSet is ignored (returns false).",
          "Supports fast mathematical set operations: UnionWith, IntersectWith."
        ],
        example: {
          title: "Deduplicating with HashSet",
          code: `HashSet<string> tags = ["dotnet", "csharp", "dotnet", "linq"];
Console.WriteLine($"Unique tags: {tags.Count}");
Console.WriteLine(string.Join(", ", tags));`,
          output: `Unique tags: 3\ndotnet, csharp, linq`
        }
      }
    ],
    exercise: {
      question: "What happens when you add a duplicate value to a HashSet<T>?",
      options: ["It is ignored and no duplicate is stored", "It throws an exception", "It overwrites the whole set", "It sorts the set"],
      correctAnswer: "It is ignored and no duplicate is stored",
      hint: "HashSet enforces uniqueness automatically."
    }
  },
  {
    id: 42,
    slug: "cs-stack-queue",
    title: "C# Stack and Queue",
    group: "C# Data Structures",
    intro: "Stack<T> follows LIFO (Last-In, First-Out), while Queue<T> follows FIFO (First-In, First-Out).",
    sections: [
      {
        heading: "LIFO vs FIFO",
        points: [
          "Stack<T>: Push() adds to the top, Pop() removes from the top, Peek() inspects.",
          "Queue<T>: Enqueue() adds to the back, Dequeue() removes from the front."
        ],
        example: {
          title: "Stack & Queue Demo",
          code: `var stack = new Stack<string>();
stack.Push("Page 1");
stack.Push("Page 2");
Console.WriteLine($"Stack Pop: {stack.Pop()}");

var queue = new Queue<string>();
queue.Enqueue("Job A");
queue.Enqueue("Job B");
Console.WriteLine($"Queue Dequeue: {queue.Dequeue()}");`,
          output: `Stack Pop: Page 2\nQueue Dequeue: Job A`
        }
      }
    ],
    exercise: {
      question: "Which data structure removes items in First-In, First-Out (FIFO) order?",
      options: ["Queue<T>", "Stack<T>", "HashSet<T>", "Dictionary<K,V>"],
      correctAnswer: "Queue<T>",
      hint: "Just like a ticket counter line."
    }
  },
  {
    id: 43,
    slug: "cs-exceptions",
    title: "C# Exceptions (Try...Catch)",
    group: "C# Advanced (.NET 8+)",
    intro: "When executing C# code, errors can occur. Use try, catch, finally, and throw to handle errors gracefully.",
    sections: [
      {
        heading: "Try, Catch, Finally & Throw",
        points: [
          "try defines a block of code to test for errors.",
          "catch handles the error if one occurs.",
          "finally executes regardless of the result.",
          "throw creates a custom error when validation fails."
        ],
        example: {
          title: "Handling Exceptions Safely",
          code: `try
{
  int[] myNumbers = [1, 2, 3];
  Console.WriteLine(myNumbers[10]);
}
catch (Exception e)
{
  Console.WriteLine($"Error: {e.Message}");
}
finally
{
  Console.WriteLine("The 'try catch' is finished.");
}`,
          output: `Error: Index was outside the bounds of the array.\nThe 'try catch' is finished.`
        }
      }
    ],
    exercise: {
      question: "Which block always runs after try/catch whether an exception occurred or not?",
      options: ["finally", "always", "ensure", "default"],
      correctAnswer: "finally",
      hint: "Useful for closing streams or cleanup."
    }
  },
  {
    id: 44,
    slug: "cs-files",
    title: "C# Files & JSON",
    group: "C# Advanced (.NET 8+)",
    intro: "The System.IO.File class and System.Text.Json let you create, read, update files and serialize JSON across Windows and Linux.",
    sections: [
      {
        heading: "File Class & System.Text.Json",
        points: [
          "File.WriteAllText(path, text) writes text to a file.",
          "File.ReadAllText(path) reads the entire file contents.",
          "Path.Combine() builds OS-safe paths on Windows and Linux.",
          "JsonSerializer.Serialize() converts objects to JSON natively."
        ],
        example: {
          title: "Write, Read & Serialize JSON",
          code: `using System.Text.Json;

var course = new { Title = "C# 12", Platform = ".NET 8" };
string json = JsonSerializer.Serialize(course);
Console.WriteLine(json);`,
          output: `{"Title":"C# 12","Platform":".NET 8"}`
        }
      }
    ],
    exercise: {
      question: "Which built-in .NET namespace provides JsonSerializer?",
      options: ["System.Text.Json", "System.IO.Json", "Newtonsoft.Text", "Microsoft.Json"],
      correctAnswer: "System.Text.Json",
      hint: "Included in .NET 8+ out of the box."
    }
  },
  {
    id: 45,
    slug: "cs-date",
    title: "C# Date and Time",
    group: "C# Advanced (.NET 8+)",
    intro: "Use DateTime, DateOnly, and TimeOnly to work cleanly with dates, timestamps, and schedules in .NET.",
    sections: [
      {
        heading: "DateTime, DateOnly & TimeOnly",
        points: [
          "DateTime.Now gives local date and time; DateTime.UtcNow gives UTC time.",
          "DateOnly represents a calendar date without time.",
          "TimeOnly represents a clock time without a date."
        ],
        example: {
          title: "Formatting Dates & Times",
          code: `DateOnly today = new(2026, 12, 6);
TimeOnly classTime = new(9, 30);

Console.WriteLine($"Date: {today:yyyy-MM-dd}");
Console.WriteLine($"Time: {classTime:HH:mm}");`,
          output: `Date: 2026-12-06\nTime: 09:30`
        }
      }
    ],
    exercise: {
      question: "Which type stores ONLY a calendar date without a time component?",
      options: ["DateOnly", "DateTime", "TimeSpan", "DatePart"],
      correctAnswer: "DateOnly",
      hint: "Introduced in modern .NET alongside TimeOnly."
    }
  },
  {
    id: 46,
    slug: "cs-nullable",
    title: "C# Nullable Types",
    group: "C# Advanced (.NET 8+)",
    intro: "Nullable types and null-coalescing operators prevent NullReferenceException bugs at compile time.",
    sections: [
      {
        heading: "Nullable ?, Null-Conditional ?., and Null-Coalescing ??",
        points: [
          "int? and string? explicitly allow null values.",
          "?. safely accesses a member only if the object is not null.",
          "?? provides a fallback value when the left side is null."
        ],
        example: {
          title: "Safe Null Handling",
          code: `string? username = null;
string display = username ?? "Guest";
int length = username?.Length ?? 0;

Console.WriteLine($"User: {display}, Length: {length}");`,
          output: `User: Guest, Length: 0`
        }
      }
    ],
    exercise: {
      question: "What does the ?? operator do in C#?",
      options: ["Returns the right-hand fallback if the left side is null", "Throws a NullReferenceException", "Checks equality", "Converts string to int"],
      correctAnswer: "Returns the right-hand fallback if the left side is null",
      hint: "Known as the null-coalescing operator."
    }
  },
  {
    id: 47,
    slug: "cs-generics",
    title: "C# Generics",
    group: "C# Advanced (.NET 8+)",
    intro: "Generics (<T>) let you design type-safe classes and methods that work with any data type without code duplication.",
    sections: [
      {
        heading: "Generic Methods & Classes",
        points: [
          "Type parameter <T> acts as a placeholder filled in when the class or method is used.",
          "Provides compile-time type safety and avoids boxing overhead."
        ],
        example: {
          title: "Generic Box<T>",
          code: `var intBox = new Box<int>(42);
var strBox = new Box<string>("NextSem");

Console.WriteLine(intBox.Value);
Console.WriteLine(strBox.Value);

class Box<T>(T value)
{
  public T Value { get; } = value;
}`,
          output: `42\nNextSem`
        }
      }
    ],
    exercise: {
      question: "What is the main benefit of Generics (<T>) in C#?",
      options: ["Code reuse with compile-time type safety", "Disabling type checking", "Running code without .NET", "Making variables global"],
      correctAnswer: "Code reuse with compile-time type safety",
      hint: "Used heavily in List<T> and Dictionary<K, V>."
    }
  },
  {
    id: 48,
    slug: "cs-lambda",
    title: "C# Lambda Expressions",
    group: "C# Advanced (.NET 8+)",
    intro: "A lambda expression is a short anonymous function written with the => operator, commonly used with LINQ and events.",
    sections: [
      {
        heading: "Lambda Syntax (parameters => expression)",
        points: [
          "Expression lambda: x => x * x",
          "Works seamlessly with Func<T, TResult> and Action<T> delegates."
        ],
        example: {
          title: "Func & Lambda Expression",
          code: `Func<int, int> square = x => x * x;
Func<int, int, int> add = (a, b) => a + b;

Console.WriteLine(square(6));
Console.WriteLine(add(10, 15));`,
          output: `36\n25`
        }
      }
    ],
    exercise: {
      question: "Which operator separates parameters from the body in a C# lambda expression?",
      options: ["=>", "->", "::", ":="],
      correctAnswer: "=>",
      hint: "Read as 'goes to'."
    }
  },
  {
    id: 49,
    slug: "cs-linq",
    title: "C# LINQ",
    group: "C# Advanced (.NET 8+)",
    intro: "LINQ (Language Integrated Query) lets you filter, sort, project, and aggregate arrays, lists, and databases directly in C#.",
    sections: [
      {
        heading: "Where, Select, OrderBy & Aggregate",
        points: [
          "Where() filters elements matching a predicate.",
          "Select() transforms each element into a new shape.",
          "OrderBy() / OrderByDescending() sorts results.",
          "Sum(), Max(), Min(), Average(), and Count() compute aggregates."
        ],
        example: {
          title: "LINQ Query Pipeline",
          code: `int[] numbers = [12, 45, 7, 89, 24, 60];

var result = numbers
  .Where(n => n > 20)
  .OrderByDescending(n => n)
  .Select(n => $"#{n}");

Console.WriteLine(string.Join(" ", result));
Console.WriteLine($"Max: {numbers.Max()}, Sum: {numbers.Sum()}");`,
          output: `#89 #60 #45 #24\nMax: 89, Sum: 237`
        }
      }
    ],
    exercise: {
      question: "Which LINQ method transforms each element into a new value or shape?",
      options: [".Select()", ".Where()", ".OrderBy()", ".GroupBy()"],
      correctAnswer: ".Select()",
      hint: "Equivalent to SQL's SELECT projection."
    }
  }
];
