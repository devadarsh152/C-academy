// ============================================================
// C++ FOR UNREAL ENGINE ACADEMY
// Detailed beginner-friendly lesson database
//
// Each lesson contains:
// objectives, prerequisites, introduction, sections,
// fullExample, codeExplanation, realWorldExample,
// commonMistakes, practice, quiz, summary.
//
// Keep start and chk for the existing code editor and validator.
// ============================================================

export const LESSONS = [

  // ==========================================================
  // STANDARD C++ — BEGINNER
  // ==========================================================

  {
    lv: 'Beginner',
    t: 'Program structure & output',

    objectives: [
      'Understand what C++ is and where it is used.',
      'Understand how a C++ program is structured.',
      'Understand the purpose of header files.',
      'Understand the main() function.',
      'Learn how to display output using std::cout.',
      'Understand statements, semicolons and return values.'
    ],

    prerequisites: [
      'No previous programming knowledge is required.',
      'Basic familiarity with using a computer.'
    ],

    introduction: 'Before creating games, applications or other software, we need to understand how a computer program is written. C++ is a programming language that allows us to give instructions to a computer. In this lesson, you will create your first C++ program and understand what each part does.',

    txt: 'Learn the basic structure of a C++ program, header files, main(), and console output using std::cout.',

    sections: [
      {
        heading: '1. What is C++?',
        content: 'C++ is a general-purpose programming language. It is widely used in software development, game development, simulations and performance-intensive applications. One of its important strengths is that it gives programmers considerable control over how their programs use computer resources.',
        code: '// C++ is used to create many kinds of software.'
      },
      {
        heading: '2. What is a header file?',
        content: 'A header file provides declarations for functionality that your program can use. For example, iostream provides input and output functionality. We include it using the #include directive. Without including the appropriate header, the compiler might not recognise the features we want to use.',
        code: '#include <iostream>'
      },
      {
        heading: '3. Understanding main()',
        content: 'The main() function is the entry point of a standard C++ application. When you execute a normal C++ program, execution begins inside this function. The int before main tells us that the function returns an integer value.',
        code: 'int main() {\n    // Instructions go here\n    return 0;\n}'
      },
      {
        heading: '4. Displaying output with std::cout',
        content: 'std::cout is used to display information in the console. The insertion operator, written as <<, sends information to the output stream. You can display text, numbers and the values of variables.',
        code: 'std::cout << "Hello Game Dev";'
      },
      {
        heading: '5. Understanding statements and semicolons',
        content: 'Most C++ statements end with a semicolon. It tells the compiler where a statement ends. Forgetting a semicolon is a common beginner mistake and can produce compiler errors.',
        code: 'int score = 100;\nstd::cout << score;'
      },
      {
        heading: '6. Understanding return 0',
        content: 'The return statement sends a value back from a function. In main(), return 0 traditionally indicates that the program finished successfully. A non-zero return value is commonly used to indicate an error or unsuccessful execution.'
      }
    ],

    ex: '#include <iostream>\n\nint main() {\n    std::cout << "Hello Unreal!" << std::endl;\n    return 0;\n}',

    fullExample: '#include <iostream>\n\nint main() {\n    std::cout << "Hello Game Dev" << std::endl;\n    std::cout << "Welcome to C++!" << std::endl;\n    return 0;\n}',

    codeExplanation: [
      {
        code: '#include <iostream>',
        explanation: 'Includes the input/output library so we can use std::cout.'
      },
      {
        code: 'int main()',
        explanation: 'Defines the main function, where execution of this standard C++ program begins.'
      },
      {
        code: 'std::cout',
        explanation: 'Displays information in the console.'
      },
      {
        code: '<<',
        explanation: 'The insertion operator sends the following value to the output stream.'
      },
      {
        code: 'std::endl',
        explanation: 'Inserts a newline and flushes the output stream.'
      },
      {
        code: 'return 0;',
        explanation: 'Indicates that the program completed successfully.'
      }
    ],

    realWorldExample: 'In game development, console output is useful for debugging. For example, you might print a player score or a message when an enemy is defeated. Unreal Engine normally uses UE_LOG for logging instead of std::cout in engine code.',

    commonMistakes: [
      'Forgetting to include iostream.',
      'Writing Main instead of main. C++ is case-sensitive.',
      'Forgetting semicolons.',
      'Forgetting closing braces.',
      'Writing cout without the std:: namespace when using the standard namespace convention.'
    ],

    task: 'Print "Hello Game Dev" using std::cout from main().',

    practice: [
      {
        question: 'Write a program that displays your name.',
        hint: 'Use std::cout followed by the insertion operator.'
      },
      {
        question: 'Display two separate messages on two lines.',
        hint: 'Use std::endl or the newline character \\n.'
      }
    ],

    quiz: [
      {
        question: 'Which function is the entry point of a standard C++ program?',
        options: ['start()', 'main()', 'init()', 'run()'],
        answer: 1
      },
      {
        question: 'Which header provides std::cout?',
        options: ['<string>', '<iostream>', '<vector>', '<memory>'],
        answer: 1
      },
      {
        question: 'What does return 0 usually indicate in main()?',
        options: ['An error occurred', 'The program is still running', 'Successful completion', 'The program restarts'],
        answer: 2
      }
    ],

    summary: 'A standard C++ program begins execution in main(). Header files provide functionality. std::cout displays output. Statements generally end with semicolons, and return 0 indicates successful termination.',

    start: '#include <iostream>\n\nint main() {\n    // your code\n    return 0;\n}',

    chk: [
      [/#include\s*<iostream>/, 'Include <iostream>'],
      [/int\s+main\s*\(/, 'Define int main()'],
      [/std::cout\s*<<\s*"Hello Game Dev"/, 'Print exactly "Hello Game Dev" with std::cout <<']
    ]
  },

  {
    lv: 'Beginner',
    t: 'Variables & types',

    objectives: [
      'Understand what variables are.',
      'Learn how to declare and initialise variables.',
      'Understand common C++ data types.',
      'Understand the difference between int, float and double.',
      'Understand bool and char.',
      'Learn about constants and type safety.'
    ],

    prerequisites: [
      'Understand the basic structure of a C++ program.',
      'Know how to display output using std::cout.'
    ],

    introduction: 'Programs need to store information while they run. A game, for example, needs to remember a player health value, movement speed, score and whether the player is alive. Variables allow us to store this information.',

    txt: 'Variables store information. Learn common C++ data types, variable declaration, initialisation and constants.',

    sections: [
      {
        heading: '1. What is a variable?',
        content: 'A variable is a named storage location that holds a value. You can read its value and, if it is not constant, change it while the program runs.',
        code: 'int score = 100;'
      },
      {
        heading: '2. Declaring and initialising variables',
        content: 'Declaring a variable means specifying its type and name. Initialising means giving it an initial value. You can do both in one statement.',
        code: 'int health;       // Declaration\nhealth = 100;     // Assignment\n\nint score = 50;   // Declaration and initialisation'
      },
      {
        heading: '3. Integer types',
        content: 'int stores whole numbers without a fractional part. It is suitable for values such as scores, lives, inventory counts and ammunition counts.',
        code: 'int lives = 3;\nint ammo = 30;'
      },
      {
        heading: '4. Floating-point types',
        content: 'float and double store numbers with fractional parts. A float uses less storage than a double but generally offers less precision. Use a suitable type depending on the accuracy and requirements of your application.',
        code: 'float speed = 450.5f;\ndouble distance = 1234.56789;'
      },
      {
        heading: '5. Boolean and character types',
        content: 'bool stores either true or false. It is useful for states such as whether a player is alive or a door is open. char stores a single character.',
        code: 'bool isAlive = true;\nchar grade = \'A\';'
      },
      {
        heading: '6. Constants',
        content: 'The const keyword prevents a variable from being modified after initialisation. Constants are useful for values that should remain unchanged, such as maximum lives or a fixed gameplay setting.',
        code: 'const int MaxLives = 3;'
      },
      {
        heading: '7. Unreal Engine data types',
        content: 'Unreal provides types such as int32, FString, FName and FVector. These types integrate with Unreal systems. For example, FVector represents a three-dimensional vector and FString represents a string of text.'
      }
    ],

    ex: 'int health = 100;\nfloat speed = 600.0f;\nbool isAlive = true;\nconst int MaxAmmo = 30;',

    fullExample: '#include <iostream>\n\nint main() {\n    int health = 100;\n    float speed = 450.5f;\n    bool isAlive = true;\n    const int MaxLives = 3;\n\n    std::cout << "Health: " << health << std::endl;\n    std::cout << "Speed: " << speed << std::endl;\n    std::cout << "Alive: " << isAlive << std::endl;\n    std::cout << "Maximum lives: " << MaxLives << std::endl;\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'int health = 100;',
        explanation: 'Creates an integer variable named health and gives it the value 100.'
      },
      {
        code: 'float speed = 450.5f;',
        explanation: 'Creates a floating-point variable. The f suffix indicates a float literal.'
      },
      {
        code: 'bool isAlive = true;',
        explanation: 'Creates a Boolean variable that stores true or false.'
      },
      {
        code: 'const int MaxLives = 3;',
        explanation: 'Creates an integer constant that cannot be reassigned.'
      }
    ],

    realWorldExample: 'A player character might have an integer health value, a floating-point movement speed, a Boolean alive state and a constant maximum number of lives. Unreal commonly uses int32 for integer properties and float for many gameplay measurements.',

    commonMistakes: [
      'Using a variable before declaring it.',
      'Assigning text to an integer variable.',
      'Forgetting the f suffix when intending a float literal.',
      'Trying to change a const variable.',
      'Confusing assignment (=) with comparison (==).'
    ],

    task: 'Declare int health = 100, float speed = 450.5f, bool isAlive = true and const int MaxLives = 3.',

    practice: [
      {
        question: 'Create an integer variable named score with an initial value of 500.',
        hint: 'Use int followed by the variable name and an assignment.'
      },
      {
        question: 'Create a Boolean variable named hasKey and set it to false.',
        hint: 'Boolean values are true or false.'
      }
    ],

    quiz: [
      {
        question: 'Which data type is suitable for a whole number?',
        options: ['bool', 'int', 'char', 'float'],
        answer: 1
      },
      {
        question: 'Which keyword prevents a variable from being reassigned?',
        options: ['static', 'var', 'const', 'fixed'],
        answer: 2
      },
      {
        question: 'What values can a bool store?',
        options: ['Any number', 'Characters', 'true or false', 'Text'],
        answer: 2
      }
    ],

    summary: 'Variables store information. Data types determine what kind of information can be stored. Use int for whole numbers, float or double for decimal numbers, bool for true/false values and char for individual characters. Use const for values that should not change.',

    start: 'int main() {\n    // declare variables\n}',

    chk: [
      [/int\s+health\s*=\s*100\s*;/, 'int health = 100;'],
      [/float\s+speed\s*=\s*450\.5f\s*;/, 'float speed = 450.5f;'],
      [/bool\s+isAlive\s*=\s*true\s*;/, 'bool isAlive = true;'],
      [/const\s+int\s+MaxLives\s*=\s*3\s*;/, 'const int MaxLives = 3;']
    ]
  },

  {
    lv: 'Beginner',
    t: 'Control flow',

    objectives: [
      'Understand how programs make decisions.',
      'Learn if, else if and else.',
      'Understand comparison operators.',
      'Learn how for loops work.',
      'Learn while loops.',
      'Understand how loops are useful in games.'
    ],

    prerequisites: [
      'Understand variables and basic data types.',
      'Understand how statements are written.'
    ],

    introduction: 'A program normally executes instructions in order. However, games often need to make decisions and repeat actions. For example, a game checks whether a player has enough health, whether an enemy is nearby or whether a level should end. Control flow allows a program to make these decisions.',

    txt: 'Learn conditional statements and loops. Use if/else to make decisions and loops to repeat instructions.',

    sections: [
      {
        heading: '1. What is control flow?',
        content: 'Control flow determines which instructions execute and when. Instead of executing every instruction in a fixed sequence, a program can choose between different paths or repeat a section of code.'
      },
      {
        heading: '2. Understanding if',
        content: 'An if statement executes its block only when its condition evaluates to true.',
        code: 'int health = 50;\n\nif (health > 0) {\n    std::cout << "Player is alive";\n}'
      },
      {
        heading: '3. Understanding else and else if',
        content: 'else provides an alternative when an if condition is false. else if allows you to test another condition before reaching the final else.',
        code: 'if (health > 50) {\n    std::cout << "Healthy";\n} else if (health > 0) {\n    std::cout << "Low health";\n} else {\n    std::cout << "Defeated";\n}'
      },
      {
        heading: '4. Comparison operators',
        content: 'Comparison operators compare values and produce a Boolean result. Common operators include == (equal), != (not equal), > (greater than), < (less than), >= and <=.',
        code: 'health <= 0\nscore >= 100\nisAlive == true'
      },
      {
        heading: '5. Understanding for loops',
        content: 'A for loop is useful when you know how many times you want to repeat an action. It contains an initialisation, a condition and an update expression.',
        code: 'for (int i = 0; i < 5; i++) {\n    std::cout << i << std::endl;\n}'
      },
      {
        heading: '6. Understanding while loops',
        content: 'A while loop repeats its block while its condition remains true. Make sure something inside the loop eventually changes the condition, otherwise the loop may never end.',
        code: 'int count = 0;\nwhile (count < 3) {\n    count++;\n}'
      },
      {
        heading: '7. Control flow in games',
        content: 'Games use conditions to determine gameplay states. A player might take damage when hit, an enemy might attack when the player is nearby, and a level might finish when the player reaches the goal.'
      }
    ],

    ex: 'for (int i = 0; i < 3; i++) {\n    if (i % 2 == 0) { /* even */ }\n}',

    fullExample: '#include <iostream>\n\nint main() {\n    int health = 10;\n\n    if (health <= 0) {\n        std::cout << "Player defeated";\n    } else {\n        std::cout << "Player is alive";\n    }\n\n    for (int i = 0; i < 5; i++) {\n        std::cout << "Enemy number: " << i << std::endl;\n    }\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'if (health <= 0)',
        explanation: 'Checks whether health is zero or below.'
      },
      {
        code: 'else',
        explanation: 'Executes when the if condition is false.'
      },
      {
        code: 'int i = 0',
        explanation: 'Creates the loop counter and starts it at zero.'
      },
      {
        code: 'i < 5',
        explanation: 'The loop continues while this condition is true.'
      },
      {
        code: 'i++',
        explanation: 'Increases the counter by one after each iteration.'
      }
    ],

    realWorldExample: 'A survival game might check whether the player has enough health to survive an attack. A strategy game might loop through units to update their states. An inventory system might loop through items to find a particular object.',

    commonMistakes: [
      'Using = instead of == in a comparison.',
      'Forgetting braces around a block when multiple statements are required.',
      'Creating an infinite while loop.',
      'Using the wrong comparison operator.',
      'Incorrectly setting the loop condition and repeating too many or too few times.'
    ],

    task: 'Write a for loop from i = 0 to i < 5 and an if statement that checks whether health <= 0.',

    practice: [
      {
        question: 'Write an if/else statement that checks whether score is at least 100.',
        hint: 'Use the >= comparison operator.'
      },
      {
        question: 'Write a loop that prints numbers from 1 to 10.',
        hint: 'Use a for loop with a counter.'
      }
    ],

    quiz: [
      {
        question: 'Which statement is used to make a decision?',
        options: ['for', 'if', 'return', 'include'],
        answer: 1
      },
      {
        question: 'Which operator checks equality?',
        options: ['=', '==', '!=', '>='],
        answer: 1
      },
      {
        question: 'Which loop is commonly used when the number of repetitions is known?',
        options: ['for', 'if', 'switch', 'return'],
        answer: 0
      }
    ],

    summary: 'Control flow allows programs to make decisions and repeat instructions. if/else selects a path, while for and while loops repeat code. These concepts are essential for gameplay logic.',

    start: 'int main() {\n    int health = 10;\n}',

    chk: [
      [/for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*5\s*;\s*(i\+\+|\+\+i)\s*\)/, 'for (int i = 0; i < 5; i++)'],
      [/if\s*\(\s*health\s*<=\s*0\s*\)/, 'if (health <= 0)']
    ]
  },

  {
    lv: 'Beginner',
    t: 'Functions',

    objectives: [
      'Understand what functions are.',
      'Learn how to declare and define functions.',
      'Understand parameters and arguments.',
      'Understand return types.',
      'Learn the difference between returning and void functions.',
      'Understand how functions organise gameplay code.'
    ],

    prerequisites: [
      'Understand variables and data types.',
      'Understand basic control flow.'
    ],

    introduction: 'As programs become larger, putting all instructions inside main() becomes difficult to manage. Functions solve this problem by allowing us to group related instructions into reusable blocks of code.',

    txt: 'Functions organise code into reusable blocks. Learn return types, parameters, arguments and function calls.',

    sections: [
      {
        heading: '1. What is a function?',
        content: 'A function is a named block of code that performs a particular task. You can call it whenever you need that task to be performed. Functions make programs easier to organise, understand and maintain.',
        code: 'void SayHello() {\n    std::cout << "Hello";\n}'
      },
      {
        heading: '2. Return types',
        content: "A function's return type specifies what kind of value it gives back: int returns an integer, float returns a floating-point value and void means the function does not return a value.",
        code: 'int GetScore() {\n    return 100;\n}'
      },
      {
        heading: '3. Parameters and arguments',
        content: 'Parameters are variables listed in a function definition. Arguments are the actual values supplied when the function is called.',
        code: 'int Add(int a, int b) {\n    return a + b;\n}\n\nint result = Add(5, 3);'
      },
      {
        heading: '4. Calling functions',
        content: 'Defining a function does not automatically execute it. You must call it by writing its name followed by parentheses and any required arguments.',
        code: 'SayHello();'
      },
      {
        heading: '5. Pass by value and reference',
        content: 'Passing by value gives a function its own copy of a value. Passing by reference allows a function to work with the original variable. A const reference allows reading an existing object without copying it or modifying it.',
        code: 'void Heal(int& health, int amount) {\n    health += amount;\n}'
      },
      {
        heading: '6. Functions in Unreal Engine',
        content: 'Unreal Engine classes contain member functions that define what an object can do. For example, an actor might have functions for taking damage, opening a door or activating an ability.'
      }
    ],

    ex: 'int Add(int a, int b) { return a + b; }\nvoid Heal(int& hp, int amt) { hp += amt; }',

    fullExample: '#include <iostream>\n\nfloat Damage(float base, float multiplier) {\n    return base * multiplier;\n}\n\nint main() {\n    float result = Damage(20.0f, 1.5f);\n    std::cout << "Damage: " << result;\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'float Damage(float base, float multiplier)',
        explanation: 'Defines a function named Damage. It accepts two float parameters and returns a float.'
      },
      {
        code: 'return base * multiplier;',
        explanation: 'Multiplies the two parameters and returns the result.'
      },
      {
        code: 'Damage(20.0f, 1.5f)',
        explanation: 'Calls the function with two arguments.'
      },
      {
        code: 'float result',
        explanation: 'Stores the value returned by the function.'
      }
    ],

    realWorldExample: 'In a game, you could create separate functions for calculating damage, healing a player, checking whether an enemy is defeated and updating a score. Unreal Engine uses member functions for gameplay behaviour.',

    commonMistakes: [
      'Forgetting to call a function after defining it.',
      'Using a return value that does not match the return type.',
      'Forgetting to return a value from a non-void function.',
      'Passing the wrong number of arguments.',
      'Confusing parameters with arguments.'
    ],

    task: 'Write float Damage(float base, float multiplier) returning base * multiplier.',

    practice: [
      {
        question: 'Create a function that returns the sum of two integers.',
        hint: 'Use int as the return type and accept two int parameters.'
      },
      {
        question: 'Create a void function that prints a welcome message.',
        hint: 'A void function does not need a return value.'
      }
    ],

    quiz: [
      {
        question: 'What does void mean as a function return type?',
        options: ['Returns an integer', 'Returns nothing', 'Returns a string', 'Runs forever'],
        answer: 1
      },
      {
        question: 'What is a parameter?',
        options: ['A variable listed in a function definition', 'The function output', 'A header file', 'A loop'],
        answer: 0
      },
      {
        question: 'What does return do?',
        options: ['Repeats a loop', 'Ends the computer', 'Sends a value back from a function', 'Creates a variable'],
        answer: 2
      }
    ],

    summary: 'Functions organise code into reusable blocks. Parameters receive information, return types describe the output, and function calls execute the function. References can allow functions to work with existing variables.',

    start: '// write function here\n',

    chk: [
      [/float\s+Damage\s*\(\s*float\s+base\s*,\s*float\s+multiplier\s*\)/, 'Signature: float Damage(float base, float multiplier)'],
      [/return\s+base\s*\*\s*multiplier\s*;/, 'return base * multiplier;']
    ]
  },

  // ==========================================================
  // STANDARD C++ — INTERMEDIATE
  // ==========================================================

  {
    lv: 'Intermediate',
    t: 'Pointers & references',

    objectives: [
      'Understand memory addresses.',
      'Understand what pointers store.',
      'Learn how to declare and initialise pointers.',
      'Understand the address-of operator.',
      'Understand the dereference operator.',
      'Learn references and how they differ from pointers.',
      'Understand nullptr.'
    ],

    prerequisites: [
      'Understand variables and data types.',
      'Understand functions and function parameters.'
    ],

    introduction: 'Programs store data in memory. Sometimes we need to work with the location of a value rather than simply its value. Pointers and references allow C++ programs to access existing data in different ways. They are particularly important when learning Unreal Engine C++.',

    txt: 'Pointers store memory addresses. References provide aliases to existing variables. Learn &, *, and nullptr.',

    sections: [
      {
        heading: '1. Understanding memory addresses',
        content: 'When a variable is created, the program stores it somewhere in memory. Each memory location has an address. The address-of operator & allows us to obtain the address of a variable.',
        code: 'int score = 10;\nstd::cout << &score;'
      },
      {
        heading: '2. What is a pointer?',
        content: 'A pointer is a variable that stores the memory address of another object. The type of pointer indicates the type of object it points to.',
        code: 'int score = 10;\nint* ptr = &score;'
      },
      {
        heading: '3. Understanding dereferencing',
        content: 'The dereference operator * allows you to access the value stored at the address held by a pointer. If the pointer points to a valid variable, you can read or modify that variable through the pointer.',
        code: '*ptr = 20;'
      },
      {
        heading: '4. What is nullptr?',
        content: 'nullptr represents a pointer that does not point to a valid object. Before using a pointer, it is important to ensure that it is valid. Dereferencing a null or invalid pointer causes undefined behaviour.',
        code: 'if (ptr != nullptr) {\n    std::cout << *ptr;\n}'
      },
      {
        heading: '5. Understanding references',
        content: 'A reference is another name for an existing variable. It must be initialised when declared and cannot later be redirected to refer to another variable.',
        code: 'int health = 100;\nint& ref = health;\nref = 50;'
      },
      {
        heading: '6. Pointers versus references',
        content: 'A pointer stores an address and can be changed to point elsewhere. A reference acts as an alias for an existing object. Pointers can be null, while a properly created reference must refer to an object.'
      },
      {
        heading: '7. Pointers in Unreal Engine',
        content: 'Unreal uses pointers extensively. You will encounter types such as AActor*, UWorld* and UCharacterMovementComponent*. Unreal also provides its own object-pointer and smart-pointer systems. UObject lifetime and garbage collection rules must be understood before managing engine objects.'
      }
    ],

    ex: 'int hp = 50;\nint* p = &hp;\n*p = 80;\nint& r = hp;',

    fullExample: '#include <iostream>\n\nint main() {\n    int score = 0;\n    int* ptr = &score;\n\n    if (ptr != nullptr) {\n        *ptr = 10;\n    }\n\n    int& reference = score;\n    reference = 20;\n\n    std::cout << score;\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'int score = 0;',
        explanation: 'Creates an integer variable.'
      },
      {
        code: 'int* ptr = &score;',
        explanation: 'Creates a pointer that stores the address of score.'
      },
      {
        code: 'ptr != nullptr',
        explanation: 'Checks that the pointer is not null.'
      },
      {
        code: '*ptr = 10;',
        explanation: 'Changes the value of the variable through the pointer.'
      },
      {
        code: 'int& reference = score;',
        explanation: 'Creates a reference that acts as another name for score.'
      }
    ],

    realWorldExample: 'Unreal gameplay classes often interact with other engine objects through pointers. For example, a character may access its movement component or the world it belongs to. Understanding object lifetime and pointer validity is essential.',

    commonMistakes: [
      'Dereferencing a null pointer.',
      'Using a pointer before initialising it.',
      'Confusing & and *.',
      'Returning a reference to a local variable that no longer exists.',
      'Assuming every pointer owns the object it points to.'
    ],

    task: 'Create int score = 0, a pointer int* ptr to it, set it to 10 through the pointer, and check ptr != nullptr.',

    practice: [
      {
        question: 'Create an integer and a pointer that stores its address.',
        hint: 'Use the address-of operator.'
      },
      {
        question: 'Use the pointer to change the original integer.',
        hint: 'Dereference the pointer before assigning.'
      }
    ],

    quiz: [
      {
        question: 'What does a pointer store?',
        options: ['Only text', 'A memory address', 'A loop', 'A function name only'],
        answer: 1
      },
      {
        question: 'What does nullptr represent?',
        options: ['A valid integer', 'A null pointer', 'A reference', 'A constant string'],
        answer: 1
      },
      {
        question: 'Which operator dereferences a pointer?',
        options: ['&', '*', '==', '->>'],
        answer: 1
      }
    ],

    summary: 'Pointers store memory addresses. The & operator obtains an address, and * dereferences a pointer. References act as aliases for existing objects. Always consider pointer validity and object lifetime.',

    start: 'int main() {\n}',

    chk: [
      [/int\s+score\s*=\s*0/, 'int score = 0;'],
      [/int\s*\*\s*ptr\s*=\s*&\s*score/, 'int* ptr = &score;'],
      [/\*\s*ptr\s*=\s*10/, '*ptr = 10;'],
      [/ptr\s*!=\s*nullptr/, 'Check ptr != nullptr']
    ]
  },

  {
    lv: 'Intermediate',
    t: 'Classes & OOP',

    objectives: [
      'Understand object-oriented programming.',
      'Understand classes and objects.',
      'Learn data members and member functions.',
      'Understand public and private access.',
      'Learn about constructors.',
      'Understand encapsulation.',
      'Connect C++ classes to Unreal classes.'
    ],

    prerequisites: [
      'Understand variables and data types.',
      'Understand functions.'
    ],

    introduction: 'Object-oriented programming is a programming approach that organises code around objects. An object combines data and behaviour. This approach is especially useful in game development because game entities such as players, enemies, weapons and pickups can be represented as objects.',

    txt: 'Classes combine data and behaviour. Learn objects, access modifiers, constructors and encapsulation.',

    sections: [
      {
        heading: '1. What is a class?',
        content: 'A class is a blueprint for creating objects. It describes what data an object stores and what operations it can perform.',
        code: 'class Player {\npublic:\n    int Health;\n};'
      },
      {
        heading: '2. What is an object?',
        content: 'An object is an instance of a class. You can create multiple objects from one class. Each object has its own member variables.',
        code: 'Player player1;\nPlayer player2;'
      },
      {
        heading: '3. Data members and member functions',
        content: 'Data members store information inside an object. Member functions define what the object can do.',
        code: 'class Player {\npublic:\n    int Health = 100;\n\n    void TakeDamage(int amount) {\n        Health -= amount;\n    }\n};'
      },
      {
        heading: '4. Public and private',
        content: 'Access modifiers control which parts of a class can access its members. public members can be accessed from outside the class. private members can only be accessed by the class itself and its friends.',
        code: 'class Player {\nprivate:\n    int Health = 100;\n\npublic:\n    void TakeDamage(int amount) {\n        Health -= amount;\n    }\n};'
      },
      {
        heading: '5. Constructors',
        content: 'A constructor is a special member function that runs when an object is created. It has the same name as the class and does not have a return type.',
        code: 'Player(int hp) : Health(hp) {}'
      },
      {
        heading: '6. Encapsulation',
        content: 'Encapsulation means keeping data and the functions that work with it together while controlling access to internal data. For example, a player health value can be private, with public functions used to modify it safely.'
      },
      {
        heading: '7. Unreal naming conventions',
        content: 'Unreal commonly uses A prefixes for Actor-derived classes, U for UObject-derived classes, F for structs and E for enums. These conventions help identify the type of engine object you are working with.'
      }
    ],

    ex: 'class Player {\npublic:\n    Player(int hp) : Health(hp) {}\n    void Hit(int d) { Health -= d; }\nprivate:\n    int Health;\n};',

    fullExample: '#include <iostream>\n\nclass Enemy {\nprivate:\n    int Health;\n\npublic:\n    Enemy(int hp) : Health(hp) {}\n\n    void TakeDamage(int amount) {\n        Health -= amount;\n    }\n\n    int GetHealth() const {\n        return Health;\n    }\n};\n\nint main() {\n    Enemy enemy(100);\n    enemy.TakeDamage(25);\n    std::cout << enemy.GetHealth();\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'class Enemy',
        explanation: 'Defines a class named Enemy.'
      },
      {
        code: 'private:',
        explanation: 'Starts the section containing members that cannot normally be accessed directly from outside the class.'
      },
      {
        code: 'Enemy(int hp) : Health(hp) {}',
        explanation: 'Defines a constructor that initialises Health using the supplied argument.'
      },
      {
        code: 'void TakeDamage(int amount)',
        explanation: 'Defines a member function that subtracts damage from health.'
      },
      {
        code: 'int GetHealth() const',
        explanation: 'Returns the health value without modifying the object.'
      }
    ],

    realWorldExample: 'A game might contain a Player class, Enemy class, Weapon class and Inventory class. Unreal uses classes to represent actors, components and other engine objects. An ACharacter-derived class is one common way to implement a player character.',

    commonMistakes: [
      'Forgetting the semicolon after a class definition.',
      'Trying to access a private member directly.',
      'Giving a constructor a return type.',
      'Confusing a class with an object.',
      'Not initialising important member variables.'
    ],

    task: 'Write class Enemy with private int Health, a public constructor taking int, and public void TakeDamage(int d).',

    practice: [
      {
        question: 'Create a Weapon class with a private damage value.',
        hint: 'Use a private access section.'
      },
      {
        question: 'Add a public function that returns the damage value.',
        hint: 'Use an int return type.'
      }
    ],

    quiz: [
      {
        question: 'What is a class?',
        options: ['A loop', 'A blueprint for objects', 'A header file', 'A variable only'],
        answer: 1
      },
      {
        question: 'Which access modifier restricts direct outside access?',
        options: ['public', 'private', 'open', 'global'],
        answer: 1
      },
      {
        question: 'When does a constructor normally execute?',
        options: ['When an object is created', 'Only when the program ends', 'Every frame', 'When a header is included'],
        answer: 0
      }
    ],

    summary: 'Classes define objects. Objects combine data and behaviour. Access modifiers control visibility, constructors initialise objects and encapsulation protects internal data.',

    start: '// class Enemy\n',

    chk: [
      [/class\s+Enemy/, 'class Enemy'],
      [/private\s*:/, 'Add private: section'],
      [/public\s*:/, 'Add public: section'],
      [/Enemy\s*\(\s*int\s+\w+\s*\)/, 'Constructor Enemy(int ...)'],
      [/void\s+TakeDamage\s*\(\s*int\s+\w+\s*\)/, 'void TakeDamage(int d)']
    ]
  },

  {
    lv: 'Intermediate',
    t: 'Inheritance & virtual functions',

    objectives: [
      'Understand inheritance.',
      'Understand base and derived classes.',
      'Learn how to override functions.',
      'Understand virtual functions.',
      'Understand polymorphism.',
      'Learn why virtual destructors matter.',
      'Connect inheritance to Unreal gameplay classes.'
    ],

    prerequisites: [
      'Understand classes and objects.',
      'Understand member functions.'
    ],

    introduction: 'Inheritance allows one class to build upon another. Instead of writing the same functionality repeatedly, a derived class can reuse functionality from a base class and add its own behaviour. This is useful when creating different types of enemies, weapons or characters.',

    txt: 'Inheritance allows classes to reuse behaviour. Virtual functions support runtime polymorphism and overriding.',

    sections: [
      {
        heading: '1. What is inheritance?',
        content: 'Inheritance allows a derived class to acquire accessible members and behaviour from a base class.',
        code: 'class Animal {};\nclass Dog : public Animal {};'
      },
      {
        heading: '2. Base and derived classes',
        content: 'The class being inherited from is called the base class. The class that inherits from it is the derived class. Public inheritance represents an is-a relationship.',
        code: 'class Weapon {\npublic:\n    void Reload() {}\n};\n\nclass Rifle : public Weapon {};'
      },
      {
        heading: '3. Function overriding',
        content: 'A derived class can provide its own implementation of an inherited virtual function. This is called overriding.',
        code: 'class Base {\npublic:\n    virtual void Attack() {}\n};\n\nclass Orc : public Base {\npublic:\n    void Attack() override {}\n};'
      },
      {
        heading: '4. Understanding virtual',
        content: 'A virtual function supports runtime polymorphism. When a virtual function is called through a base-class pointer or reference, the implementation belonging to the actual object type can be selected.',
        code: 'Base* enemy = new Orc();\nenemy->Attack();'
      },
      {
        heading: '5. Understanding override',
        content: 'The override keyword tells the compiler that a function is intended to override a virtual function in a base class. It helps detect mistakes in function signatures.'
      },
      {
        heading: '6. Virtual destructors',
        content: 'When a class is intended to be used polymorphically, its destructor should generally be virtual. This helps ensure that deleting an object through a base-class pointer invokes the derived destructor correctly.'
      },
      {
        heading: '7. Inheritance in Unreal Engine',
        content: 'Unreal uses inheritance extensively. For example, ACharacter derives from APawn, and APawn derives from AActor. Your own character class can derive from ACharacter and override functions such as BeginPlay() and Tick().'
      }
    ],

    ex: 'class Base { public: virtual void Attack() {} virtual ~Base() {} };\nclass Orc : public Base { public: void Attack() override {} };',

    fullExample: '#include <iostream>\n\nclass Weapon {\npublic:\n    virtual void Fire() {\n        std::cout << "Weapon fired";\n    }\n\n    virtual ~Weapon() = default;\n};\n\nclass Rifle : public Weapon {\npublic:\n    void Fire() override {\n        std::cout << "Rifle fired";\n    }\n};\n\nint main() {\n    Rifle rifle;\n    Weapon* weapon = &rifle;\n    weapon->Fire();\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'class Weapon',
        explanation: 'Defines the base class.'
      },
      {
        code: 'virtual void Fire()',
        explanation: 'Declares a virtual function that derived classes can override.'
      },
      {
        code: 'class Rifle : public Weapon',
        explanation: 'Creates a derived class that publicly inherits from Weapon.'
      },
      {
        code: 'void Fire() override',
        explanation: 'Provides Rifle with its own implementation of the virtual function.'
      },
      {
        code: 'Weapon* weapon = &rifle;',
        explanation: 'Stores the address of a Rifle object in a base-class pointer.'
      }
    ],

    realWorldExample: 'A game might have a common Weapon base class with derived Rifle, Pistol and Shotgun classes. Each weapon can implement its own firing behaviour while sharing common functionality. Unreal also uses inheritance to organise actors, pawns and characters.',

    commonMistakes: [
      'Forgetting public inheritance when it is intended.',
      'Trying to override a non-virtual function.',
      'Using the wrong function signature.',
      'Forgetting virtual destructors in polymorphic base classes.',
      'Confusing overloading with overriding.'
    ],

    task: 'Create class Weapon with virtual void Fire(), and class Rifle : public Weapon overriding Fire().',

    practice: [
      {
        question: 'Create a base class Character with a virtual function Attack().',
        hint: 'Declare Attack() with the virtual keyword.'
      },
      {
        question: 'Create a derived class Mage that overrides Attack().',
        hint: 'Use the override keyword.'
      }
    ],

    quiz: [
      {
        question: 'What does inheritance allow?',
        options: ['Repeating loops', 'Reusing and extending class behaviour', 'Deleting all objects', 'Creating header files'],
        answer: 1
      },
      {
        question: 'What does virtual support?',
        options: ['Runtime polymorphism', 'Variable declaration', 'Console output', 'File inclusion'],
        answer: 0
      },
      {
        question: 'Which keyword indicates an intended override?',
        options: ['virtualize', 'replace', 'override', 'inherit'],
        answer: 2
      }
    ],

    summary: 'Inheritance allows derived classes to reuse base-class functionality. Virtual functions support runtime polymorphism, and override helps ensure that derived functions correctly override their base-class versions.',

    start: '',

    chk: [
      [/class\s+Weapon/, 'class Weapon'],
      [/virtual\s+void\s+Fire\s*\(\s*\)/, 'virtual void Fire()'],
      [/class\s+Rifle\s*:\s*public\s+Weapon/, 'class Rifle : public Weapon'],
      [/void\s+Fire\s*\(\s*\)\s*override/, 'void Fire() override']
    ]
  },

  {
    lv: 'Intermediate',
    t: 'Enums & structs',

    objectives: [
      'Understand enumerations.',
      'Learn how enum class works.',
      'Understand structures.',
      'Learn how structs group related information.',
      'Understand the difference between classes and structs.',
      'Learn about Unreal UENUM and USTRUCT.'
    ],

    prerequisites: [
      'Understand variables and data types.',
      'Understand classes and objects.'
    ],

    introduction: 'Programs often need to represent a collection of related information or a fixed set of possible states. For example, a game character may be Idle, Running or Dead. Enums and structs provide useful ways to represent this information.',

    txt: 'Enums represent named states. Structs group related data. Unreal provides UENUM and USTRUCT for reflection.',

    sections: [
      {
        heading: '1. What is an enum?',
        content: 'An enumeration is a user-defined type containing a set of named values. It is useful when a variable should represent one option from a fixed group.',
        code: 'enum State { Idle, Running, Dead };'
      },
      {
        heading: '2. Understanding enum class',
        content: 'enum class provides scoped, strongly typed enumeration values. This helps prevent accidental conversions and naming conflicts.',
        code: 'enum class State { Idle, Running, Dead };\nState currentState = State::Idle;'
      },
      {
        heading: '3. What is a struct?',
        content: 'A struct groups multiple related variables into a single type. For example, an Item struct could contain an ID, weight and value.',
        code: 'struct Item {\n    int id;\n    float weight;\n};'
      },
      {
        heading: '4. Creating struct objects',
        content: 'Once a struct is defined, you can create objects of that type and access their public members using the dot operator.',
        code: 'Item potion;\npotion.id = 1;\npotion.weight = 0.5f;'
      },
      {
        heading: '5. Class versus struct',
        content: 'In C++, class and struct are very similar. The main language difference is their default member access: struct members are public by default, while class members are private by default.'
      },
      {
        heading: '6. Unreal UENUM',
        content: 'Unreal provides UENUM for enumerations that need to participate in Unreal reflection. BlueprintType can make supported enum types available to Blueprints.',
        code: 'UENUM(BlueprintType)\nenum class EState : uint8 {\n    Idle,\n    Running,\n    Dead\n};'
      },
      {
        heading: '7. Unreal USTRUCT',
        content: 'USTRUCT allows a struct to participate in Unreal reflection. UPROPERTY can be used for supported reflected members. Unreal struct names commonly begin with F.',
        code: 'USTRUCT(BlueprintType)\nstruct FItem {\n    GENERATED_BODY()\n\n    UPROPERTY(EditAnywhere)\n    int32 ID = 0;\n};'
      }
    ],

    ex: 'enum class State { Idle, Running, Dead };\nstruct Item { int id; float weight; };',

    fullExample: '#include <iostream>\n\n enum class State {\n    Idle,\n    Running,\n    Dead\n};\n\nstruct Item {\n    int id;\n    float weight;\n};\n\nint main() {\n    State currentState = State::Running;\n\n    Item potion;\n    potion.id = 1;\n    potion.weight = 0.5f;\n\n    std::cout << potion.id;\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'enum class State',
        explanation: 'Defines a scoped enumeration named State.'
      },
      {
        code: 'State::Running',
        explanation: 'Accesses the Running value within the State enumeration.'
      },
      {
        code: 'struct Item',
        explanation: 'Defines a structure that groups related information.'
      },
      {
        code: 'int id;',
        explanation: 'Stores an integer identifier.'
      },
      {
        code: 'float weight;',
        explanation: "Stores the item's weight."
      }
    ],

    realWorldExample: 'Enums can represent character states, weapon types, difficulty levels and menu states. Structs can represent inventory items, quest information, damage data and other groups of related values.',

    commonMistakes: [
      'Forgetting the enum class scope when accessing a value.',
      'Using an enum when a completely unrestricted numeric value is needed.',
      'Forgetting the semicolon after a struct definition.',
      'Confusing a struct object with the struct definition.',
      'Forgetting GENERATED_BODY() in reflected Unreal structs.'
    ],

    task: 'Write enum class State { Idle, Running, Dead }; and struct Item with int id; and float weight;',

    practice: [
      {
        question: 'Create an enum class named GameMode with Menu, Playing and Paused.',
        hint: 'Use enum class followed by the name and braces.'
      },
      {
        question: 'Create a struct named WeaponData with damage and range.',
        hint: 'Use float for both values.'
      }
    ],

    quiz: [
      {
        question: 'What is an enum useful for?',
        options: ['A fixed set of named values', 'Storing large files', 'Repeating code', 'Declaring pointers only'],
        answer: 0
      },
      {
        question: 'What is a struct used for?',
        options: ['Grouping related data', 'Starting a program', 'Creating loops', 'Including libraries'],
        answer: 0
      },
      {
        question: 'What prefix is commonly used for Unreal structs?',
        options: ['A', 'U', 'F', 'E'],
        answer: 2
      }
    ],

    summary: 'Enums represent named choices or states. Structs group related information. Unreal provides UENUM and USTRUCT to integrate suitable types with its reflection system.',

    start: '',

    chk: [
      [/enum\s+class\s+State\s*\{[^}]*Idle[^}]*Running[^}]*Dead[^}]*\}/, 'enum class State { Idle, Running, Dead };'],
      [/struct\s+Item/, 'struct Item'],
      [/int\s+id\s*;/, 'int id;'],
      [/float\s+weight\s*;/, 'float weight;']
    ]
  },

  {
    lv: 'Intermediate',
    t: 'Strings & Unreal text types',

    objectives: [
      'Understand strings.',
      'Learn std::string.',
      'Understand string initialisation.',
      'Learn basic string operations.',
      'Understand FString, FName and FText.',
      'Learn why Unreal uses different text types.'
    ],

    prerequisites: [
      'Understand variables and data types.',
      'Understand header files.'
    ],

    introduction: 'Text is an important part of almost every game. Names, dialogue, inventory descriptions, UI labels and debug messages all involve text. C++ and Unreal provide different types for working with text.',

    txt: 'Learn standard C++ strings and Unreal text types: FString, FName and FText.',

    sections: [
      {
        heading: '1. What is a string?',
        content: 'A string is a sequence of characters used to represent text. Standard C++ provides std::string for working with text.',
        code: '#include <string>\nstd::string name = "Hero";'
      },
      {
        heading: '2. Displaying strings',
        content: 'A string can be displayed using std::cout. It can also be combined with other strings using the + operator.',
        code: 'std::string name = "Hero";\nstd::cout << name;'
      },
      {
        heading: '3. Basic string operations',
        content: 'Strings support operations such as concatenation, checking their length and accessing individual characters.',
        code: 'std::string name = "Player";\nstd::cout << name.length();'
      },
      {
        heading: '4. Unreal FString',
        content: "FString is Unreal Engine's general-purpose mutable string type. It is useful for storing and modifying text in gameplay code.",
        code: 'FString PlayerName = TEXT("Hero");'
      },
      {
        heading: '5. Unreal FName',
        content: 'FName is designed for efficient identifiers. It is commonly used for names that are compared frequently and do not need to behave like ordinary editable text.',
        code: 'FName ItemID = TEXT("HealthPotion");'
      },
      {
        heading: '6. Unreal FText',
        content: 'FText is designed for user-facing text and localisation. It is commonly used for UI labels, dialogue and text that may need translation.',
        code: 'FText WelcomeText = NSLOCTEXT("Game", "Welcome", "Welcome!");'
      },
      {
        heading: '7. Understanding TEXT()',
        content: 'Unreal commonly uses the TEXT() macro around string literals when creating engine string types. It helps provide the appropriate character representation expected by the engine.'
      }
    ],

    ex: '#include <string>\nstd::string name = "Hero";\n// UE: FString S = TEXT("Hero");',

    fullExample: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "Hero";\n    std::string title = "Warrior";\n\n    std::string fullName = name + " " + title;\n\n    std::cout << fullName << std::endl;\n    std::cout << "Length: " << fullName.length();\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: '#include <string>',
        explanation: 'Includes the standard library string functionality.'
      },
      {
        code: 'std::string name = "Hero";',
        explanation: 'Creates a string containing the text Hero.'
      },
      {
        code: 'name + " " + title',
        explanation: 'Combines two strings with a space between them.'
      },
      {
        code: 'fullName.length()',
        explanation: 'Returns the number of characters in the string.'
      }
    ],

    realWorldExample: 'An RPG might use strings for player names, FName for item identifiers and FText for translated dialogue or UI labels. Choosing the correct Unreal text type helps integrate with the engine systems.',

    commonMistakes: [
      'Forgetting to include the string header.',
      'Confusing a single character with a string.',
      'Using FName for long user-facing dialogue.',
      'Using FString when localisation support is required.',
      'Forgetting TEXT() around Unreal string literals where required.'
    ],

    task: 'Include <string> and <iostream>, declare std::string name = "Hero", and print it with std::cout. Press Run to see it execute.',

    practice: [
      {
        question: 'Create a string named weapon containing Sword.',
        hint: 'Use std::string.'
      },
      {
        question: 'Combine two strings into a full player name.',
        hint: 'Use the + operator.'
      }
    ],

    quiz: [
      {
        question: 'Which standard C++ type stores text?',
        options: ['int', 'std::string', 'bool', 'FVector'],
        answer: 1
      },
      {
        question: 'Which Unreal type is designed for localisation?',
        options: ['FName', 'FString', 'FText', 'int32'],
        answer: 2
      },
      {
        question: 'Which Unreal type is useful for identifiers?',
        options: ['FName', 'FText', 'float', 'FVector'],
        answer: 0
      }
    ],

    summary: 'std::string stores text in standard C++. Unreal provides FString for general text, FName for efficient identifiers and FText for user-facing localisable text.',

    start: '#include <iostream>\n#include <string>\n\nint main() {\n    return 0;\n}',

    chk: [
      [/#include\s*<string>/, '#include <string>'],
      [/std::string\s+name\s*=\s*"Hero"/, 'std::string name = "Hero";'],
      [/std::cout\s*<<\s*name/, 'std::cout << name']
    ]
  },

  // ==========================================================
  // STANDARD C++ — ADVANCED
  // ==========================================================

  {
    lv: 'Advanced',
    t: 'Memory & smart pointers',

    objectives: [
      'Understand dynamic memory.',
      'Understand object lifetime.',
      'Understand the problems with manual memory management.',
      'Learn unique_ptr.',
      'Learn shared_ptr.',
      'Understand weak_ptr.',
      'Learn about Unreal object memory management.'
    ],

    prerequisites: [
      'Understand pointers and references.',
      'Understand classes and constructors.',
      'Understand object lifetime.'
    ],

    introduction: 'Programs sometimes need objects whose lifetime is not limited to a single local scope. C++ provides dynamic memory allocation, but managing that memory manually can introduce bugs. Smart pointers help manage ownership and cleanup automatically.',

    txt: 'Learn dynamic memory, ownership, RAII and standard smart pointers. Compare them with Unreal memory management.',

    sections: [
      {
        heading: '1. Understanding dynamic memory',
        content: 'Dynamic memory allows objects to be created with a lifetime that is not tied directly to a local block scope. Traditionally, C++ provides new and delete, but manually managing allocations is error-prone.',
        code: 'int* value = new int(10);\ndelete value;'
      },
      {
        heading: '2. What is RAII?',
        content: 'RAII means Resource Acquisition Is Initialization. It connects resource lifetime to object lifetime. When an object is destroyed, its owned resources are released. Standard smart pointers use this principle.'
      },
      {
        heading: '3. unique_ptr',
        content: 'std::unique_ptr represents exclusive ownership of a dynamically allocated object. When the unique_ptr is destroyed, it automatically releases the object. It cannot be copied, but ownership can be moved.',
        code: 'auto ammo = std::make_unique<int>(30);'
      },
      {
        heading: '4. shared_ptr',
        content: 'std::shared_ptr allows multiple smart pointers to share ownership of an object. The object is destroyed when the last owning shared_ptr is destroyed.',
        code: 'auto value = std::make_shared<int>(5);'
      },
      {
        heading: '5. weak_ptr',
        content: 'std::weak_ptr observes an object managed by shared_ptr without increasing its ownership count. It can help avoid ownership cycles.'
      },
      {
        heading: '6. Unreal object memory management',
        content: 'Unreal has its own memory management system. UObject-derived objects participate in Unreal garbage collection. Reflected references such as supported UPROPERTY object references help the engine track object references. Non-UObject resources can use Unreal smart pointer types such as TSharedPtr, TUniquePtr and TWeakPtr.'
      },
      {
        heading: '7. Choosing the correct pointer',
        content: "Use ownership models deliberately. Standard smart pointers are not interchangeable with Unreal UObject pointer systems. Follow Unreal's object creation, ownership and garbage collection rules when working with engine objects."
      }
    ],

    ex: 'auto p = std::make_unique<Enemy>(100);\nstd::shared_ptr<int> s = std::make_shared<int>(5);',

    fullExample: '#include <iostream>\n#include <memory>\n\nint main() {\n    std::unique_ptr<int> ammo = std::make_unique<int>(30);\n\n    std::cout << "Ammo: " << *ammo << std::endl;\n\n    std::shared_ptr<int> score = std::make_shared<int>(100);\n    std::shared_ptr<int> sharedScore = score;\n\n    std::cout << "Score: " << *sharedScore;\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: '#include <memory>',
        explanation: 'Includes the standard smart pointer facilities.'
      },
      {
        code: 'std::make_unique<int>(30)',
        explanation: 'Creates an integer object and returns a unique_ptr that owns it.'
      },
      {
        code: '*ammo',
        explanation: 'Dereferences the smart pointer to access the integer.'
      },
      {
        code: 'std::make_shared<int>(100)',
        explanation: 'Creates an integer managed by shared ownership.'
      },
      {
        code: 'std::shared_ptr<int> sharedScore = score;',
        explanation: 'Creates another shared_ptr that shares ownership of the same object.'
      }
    ],

    realWorldExample: 'A game may create temporary data objects, resource managers or shared data structures. In Unreal, UObject-derived objects are managed through the engine\'s object system, so using ordinary C++ delete on them is not the correct approach.',

    commonMistakes: [
      'Forgetting to release manually allocated memory.',
      'Deleting the same allocation more than once.',
      'Using a pointer after its object has been destroyed.',
      'Creating unnecessary shared ownership.',
      'Assuming std::shared_ptr can manage Unreal UObjects correctly.'
    ],

    task: 'Create a std::unique_ptr<int> named ammo using std::make_unique<int>(30). Include <memory>.',

    practice: [
      {
        question: 'Create a unique_ptr that owns an integer with value 50.',
        hint: 'Use std::make_unique<int>(50).'
      },
      {
        question: 'Create a shared_ptr that owns an integer with value 100.',
        hint: 'Use std::make_shared<int>(100).'
      }
    ],

    quiz: [
      {
        question: 'What does unique_ptr represent?',
        options: ['Exclusive ownership', 'Shared ownership', 'A raw integer', 'A reference only'],
        answer: 0
      },
      {
        question: 'When is a shared_ptr-managed object normally destroyed?',
        options: ['Immediately', 'When the last owning shared_ptr is destroyed', 'Every frame', 'Never'],
        answer: 1
      },
      {
        question: 'Which system manages UObject-derived objects?',
        options: ['std::cout', 'Unreal garbage collection', 'std::vector', 'The operating system alone'],
        answer: 1
      }
    ],

    summary: 'Smart pointers help manage object lifetime. unique_ptr provides exclusive ownership, shared_ptr provides shared ownership and weak_ptr observes shared objects without owning them. Unreal UObject memory management follows its own rules.',

    start: '',

    chk: [
      [/#include\s*<memory>/, '#include <memory>'],
      [/std::unique_ptr\s*<\s*int\s*>\s+ammo/, 'std::unique_ptr<int> ammo'],
      [/std::make_unique\s*<\s*int\s*>\s*\(\s*30\s*\)/, 'std::make_unique<int>(30)']
    ]
  },

  {
    lv: 'Advanced',
    t: 'Templates & containers',

    objectives: [
      'Understand generic programming.',
      'Understand function templates.',
      'Learn template parameters.',
      'Understand standard containers.',
      'Learn std::vector.',
      'Understand Unreal containers.',
      'Compare std::vector and TArray.'
    ],

    prerequisites: [
      'Understand functions.',
      'Understand classes and data types.',
      'Understand loops.'
    ],

    introduction: 'Games often need to store collections of objects. For example, an inventory contains many items, a level contains multiple enemies and a leaderboard contains scores. Templates allow reusable code to work with different data types, while containers organise collections of data.',

    txt: 'Templates allow reusable code for different types. Learn std::vector, maps and Unreal containers such as TArray.',

    sections: [
      {
        heading: '1. What is a template?',
        content: 'A template allows you to write code that works with different data types. Instead of creating separate functions for int, float and double, you can create one function template.',
        code: 'template<typename T>\nT Max(T a, T b) {\n    return a > b ? a : b;\n}'
      },
      {
        heading: '2. Understanding template parameters',
        content: 'The typename T syntax declares a type parameter. When the function is used, the compiler can determine the actual type from the arguments.',
        code: 'int result = Max(10, 20);\nfloat value = Max(2.5f, 5.0f);'
      },
      {
        heading: '3. What is a container?',
        content: 'A container is a data structure that stores multiple elements. The C++ standard library provides containers such as vector, array, list, map and set.'
      },
      {
        heading: '4. Understanding std::vector',
        content: 'std::vector is a dynamic array. It stores elements in sequence and can grow as elements are added. It provides functions such as push_back(), size() and clear().',
        code: 'std::vector<int> scores;\nscores.push_back(10);\nscores.push_back(20);'
      },
      {
        heading: '5. Iterating through a vector',
        content: 'A range-based for loop allows you to visit each element in a container.',
        code: 'for (int score : scores) {\n    std::cout << score;\n}'
      },
      {
        heading: '6. Unreal TArray',
        content: 'TArray is Unreal Engine\'s dynamic array type. It is commonly used for collections of objects and values. Useful functions include Add(), Num(), Remove() and Empty().',
        code: 'TArray<int32> Scores;\nScores.Add(10);\nScores.Add(20);'
      },
      {
        heading: '7. Other Unreal containers',
        content: 'TMap stores key-value pairs, while TSet stores unique elements. These containers are useful for inventory lookup, tracking unique identifiers and organising gameplay information.'
      }
    ],

    ex: 'template<typename T> T Max(T a, T b) { return a > b ? a : b; }\nTArray<int32> Scores; Scores.Add(10);',

    fullExample: '#include <iostream>\n#include <vector>\n\ntemplate<typename T>\nT Clamp01Max(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::vector<int> scores;\n\n    scores.push_back(10);\n    scores.push_back(20);\n    scores.push_back(30);\n\n    std::cout << Clamp01Max(10, 20) << std::endl;\n\n    for (int score : scores) {\n        std::cout << score << std::endl;\n    }\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'template<typename T>',
        explanation: 'Declares a template with a type parameter named T.'
      },
      {
        code: 'T Clamp01Max(T a, T b)',
        explanation: 'Defines a function that accepts and returns values of the template type.'
      },
      {
        code: 'std::vector<int> scores;',
        explanation: 'Creates a vector that stores integers.'
      },
      {
        code: 'scores.push_back(10);',
        explanation: 'Adds an integer to the end of the vector.'
      },
      {
        code: 'for (int score : scores)',
        explanation: 'Visits each element in the vector.'
      }
    ],

    realWorldExample: 'A game inventory can use an array to store items. A leaderboard can use a collection of scores. Unreal projects commonly use TArray for ordered collections, TMap for key-value data and TSet for unique elements.',

    commonMistakes: [
      'Forgetting to include the vector header.',
      'Using incompatible types with a template.',
      'Accessing an invalid vector index.',
      'Confusing size() with the last valid index.',
      'Assuming std::vector and TArray have identical APIs.'
    ],

    task: 'Write template<typename T> T Clamp01Max(T a, T b) that returns the larger value, plus a std::vector<int> named scores.',

    practice: [
      {
        question: 'Create a template function that returns the smaller of two values.',
        hint: 'Use a comparison operator.'
      },
      {
        question: 'Create a vector of integers and add three scores.',
        hint: 'Use push_back().'
      }
    ],

    quiz: [
      {
        question: 'What is the purpose of templates?',
        options: ['Generic reusable code', 'Display output', 'Delete memory', 'Create loops only'],
        answer: 0
      },
      {
        question: 'Which standard container is a dynamic array?',
        options: ['std::vector', 'std::string only', 'std::ifstream', 'std::mutex'],
        answer: 0
      },
      {
        question: 'Which Unreal container stores key-value pairs?',
        options: ['TArray', 'TMap', 'TSet', 'FVector'],
        answer: 1
      }
    ],

    summary: 'Templates allow reusable code to work with different types. Containers store collections of data. std::vector is a standard C++ dynamic array, while Unreal provides containers such as TArray, TMap and TSet.',

    start: '#include <vector>\n',

    chk: [
      [/template\s*<\s*typename\s+T\s*>/, 'template<typename T>'],
      [/T\s+Clamp01Max\s*\(\s*T\s+a\s*,\s*T\s+b\s*\)/, 'T Clamp01Max(T a, T b)'],
      [/std::vector\s*<\s*int\s*>\s+scores/, 'std::vector<int> scores']
    ]
  },

  {
    lv: 'Advanced',
    t: 'Lambdas & algorithms',

    objectives: [
      'Understand lambda expressions.',
      'Learn lambda syntax.',
      'Understand capture lists.',
      'Learn lambda parameters and return values.',
      'Understand standard algorithms.',
      'Learn how Unreal uses lambdas.',
      'Understand capture lifetime considerations.'
    ],

    prerequisites: [
      'Understand functions.',
      'Understand pointers and references.',
      'Understand containers.'
    ],

    introduction: 'Sometimes we need a small function for a single operation. Creating a separate named function for every small task can make code unnecessarily complicated. Lambda expressions allow us to create functions directly where they are needed.',

    txt: 'Lambdas are small inline functions. Learn captures, parameters and their use with algorithms and Unreal callbacks.',

    sections: [
      {
        heading: '1. What is a lambda?',
        content: 'A lambda is an unnamed function expression that can be written directly inside another part of your program.',
        code: 'auto greet = []() {\n    std::cout << "Hello";\n};'
      },
      {
        heading: '2. Understanding lambda syntax',
        content: 'A lambda consists of a capture list, optional parameters, optional return type and a function body.',
        code: '[capture](parameters) {\n    // body\n}'
      },
      {
        heading: '3. Capture lists',
        content: 'The capture list controls which outside variables the lambda can access. An empty list captures nothing. Capture by value copies a variable into the lambda, while capture by reference allows access to the original variable.',
        code: 'int health = 100;\nauto showHealth = [health]() {\n    std::cout << health;\n};'
      },
      {
        heading: '4. Lambda parameters and return values',
        content: 'Lambdas can accept parameters and return values just like ordinary functions. The compiler can often determine the return type automatically.',
        code: 'auto isDead = [](int hp) {\n    return hp <= 0;\n};'
      },
      {
        heading: '5. Standard algorithms',
        content: 'The standard library provides algorithms that work with iterators. Lambdas are frequently passed to algorithms such as sort, find_if and for_each.',
        code: 'std::sort(scores.begin(), scores.end());'
      },
      {
        heading: '6. Lambdas in Unreal Engine',
        content: 'Unreal APIs sometimes accept callable objects, including lambdas. They can be used with certain delegates, asynchronous operations and other callback-based systems.'
      },
      {
        heading: '7. Be careful with captures',
        content: 'Capturing an object by reference or capturing this does not automatically extend the lifetime of that object. If a lambda executes after the referenced object is destroyed, accessing it can be unsafe. Consider lifetime and ownership when creating delayed callbacks.'
      }
    ],

    ex: 'auto isDead = [](int hp) { return hp <= 0; };\nbool b = isDead(0);',

    fullExample: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    auto isDead = [](int hp) {\n        return hp <= 0;\n    };\n\n    std::cout << isDead(0) << std::endl;\n\n    std::vector<int> scores = {30, 10, 20};\n\n    std::sort(scores.begin(), scores.end());\n\n    for (int score : scores) {\n        std::cout << score << std::endl;\n    }\n\n    return 0;\n}',

    codeExplanation: [
      {
        code: 'auto isDead',
        explanation: 'Creates a variable that stores the lambda. auto allows the compiler to determine its type.'
      },
      {
        code: '[]',
        explanation: 'The empty capture list means the lambda does not capture outside variables.'
      },
      {
        code: '(int hp)',
        explanation: 'Defines one integer parameter.'
      },
      {
        code: 'return hp <= 0;',
        explanation: 'Returns true when health is zero or below.'
      },
      {
        code: 'std::sort(scores.begin(), scores.end())',
        explanation: 'Sorts the elements of the vector in ascending order.'
      }
    ],

    realWorldExample: 'A game may use a lambda to check whether an enemy is defeated, sort a collection of scores or filter inventory items. Unreal also uses callback-style operations where lambdas can provide short pieces of behaviour.',

    commonMistakes: [
      'Forgetting the capture list.',
      'Capturing a variable by reference when its lifetime is too short.',
      'Confusing capture by value with capture by reference.',
      'Forgetting required algorithm headers.',
      'Capturing this without considering the object\'s lifetime.'
    ],

    task: 'Write auto isDead = [](int hp) { return hp <= 0; }; then call isDead(0).',

    practice: [
      {
        question: 'Write a lambda that doubles an integer.',
        hint: 'Accept one int parameter and return it multiplied by two.'
      },
      {
        question: 'Create a lambda that checks whether a score is greater than 100.',
        hint: 'Return a Boolean comparison.'
      }
    ],

    quiz: [
      {
        question: 'What is a lambda?',
        options: ['An unnamed function expression', 'A class constructor', 'A header file', 'A pointer type'],
        answer: 0
      },
      {
        question: 'What does an empty capture list mean?',
        options: ['Capture everything', 'Capture nothing', 'Delete variables', 'Return nothing'],
        answer: 1
      },
      {
        question: 'What should you consider when capturing this?',
        options: ['Object lifetime', 'Screen resolution', 'Variable spelling only', 'Compiler colour'],
        answer: 0
      }
    ],

    summary: 'Lambdas are inline function expressions. Their capture lists determine which outside variables they can access. They are useful with algorithms and callback-based systems, but capture lifetime must be considered.',

    start: '',

    chk: [
      [/auto\s+isDead\s*=\s*\[\s*\]\s*\(\s*int\s+hp\s*\)/, 'auto isDead = [](int hp)'],
      [/return\s+hp\s*<=\s*0/, 'return hp <= 0;'],
      [/isDead\s*\(\s*0\s*\)/, 'Call isDead(0)']
    ]
  },

  // ==========================================================
  // UNREAL ENGINE C++
  // ==========================================================

  {
    lv: 'Unreal',
    t: 'Unreal classes & macros',

    objectives: [
      'Understand how Unreal C++ differs from standard C++.',
      'Understand Unreal reflection.',
      'Understand UCLASS().',
      'Understand GENERATED_BODY().',
      'Understand UPROPERTY().',
      'Understand UFUNCTION().',
      'Understand Unreal header file requirements.',
      'Create a basic Actor class.'
    ],

    prerequisites: [
      'Understand standard C++ classes.',
      'Understand variables and functions.',
      'Understand inheritance.'
    ],

    introduction: 'Unreal Engine uses C++ as one of its main programming languages. However, Unreal C++ includes additional systems that integrate your code with the editor, Blueprints, garbage collection and other engine features. This lesson introduces the reflection system and the macros used to connect C++ classes to Unreal Engine.',

    txt: 'Learn UCLASS, GENERATED_BODY, UPROPERTY and UFUNCTION. Understand how Unreal reflection connects C++ with the engine.',

    sections: [
      {
        heading: '1. What is Unreal reflection?',
        content: 'Reflection is a system that allows Unreal Engine to examine information about certain C++ types and members at runtime and through its tooling. It enables features such as editor properties, Blueprint integration and object management.'
      },
      {
        heading: '2. Understanding UCLASS()',
        content: 'UCLASS() marks a class for Unreal reflection. It is commonly used for classes derived from UObject or one of its subclasses, such as AActor.',
        code: 'UCLASS()\nclass AHealthPack : public AActor {\n    GENERATED_BODY()\n};'
      },
      {
        heading: '3. Understanding GENERATED_BODY()',
        content: 'GENERATED_BODY() provides declarations and functionality produced by Unreal Header Tool. It is an important part of reflected Unreal classes and structs.'
      },
      {
        heading: '4. Understanding UPROPERTY()',
        content: 'UPROPERTY() marks supported class members for Unreal\'s property system. Depending on the specifiers, properties can be exposed to the editor, Blueprints and garbage collection tracking.',
        code: 'UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Health")\nfloat HealAmount = 25.f;'
      },
      {
        heading: '5. Understanding property specifiers',
        content: 'EditAnywhere allows a property to be edited in supported editor contexts. BlueprintReadWrite allows Blueprint graphs to read and write the property. Category organises the property in the editor.'
      },
      {
        heading: '6. Understanding UFUNCTION()',
        content: 'UFUNCTION() marks supported functions for Unreal reflection. Depending on its specifiers, a function can be exposed to Blueprints or used with other engine systems.',
        code: 'UFUNCTION(BlueprintCallable)\nvoid HealPlayer();'
      },
      {
        heading: '7. Unreal header files',
        content: 'An Unreal class commonly has a header file and a source file. The generated header include must appear after the other includes in the header. For example, HealthPack.generated.h should be the final include directive.'
      },
      {
        heading: '8. Creating your first Actor',
        content: 'AActor is a base class for objects that can be placed or spawned in a world. A custom Actor can contain properties, functions and components that define its behaviour.'
      }
    ],

    ex: 'UCLASS()\nclass AMyPickup : public AActor {\n    GENERATED_BODY()\npublic:\n    UPROPERTY(EditAnywhere, BlueprintReadWrite)\n    int32 Points = 10;\n};',

    fullExample: '#pragma once\n\n#include "CoreMinimal.h"\n#include "GameFramework/Actor.h"\n#include "HealthPack.generated.h"\n\nUCLASS()\nclass YOURPROJECT_API AHealthPack : public AActor\n{\n    GENERATED_BODY()\n\npublic:\n    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Health")\n    float HealAmount = 25.f;\n\n    UFUNCTION(BlueprintCallable, Category = "Health")\n    void DisplayHealthAmount();\n};',

    codeExplanation: [
      {
        code: '#include "CoreMinimal.h"',
        explanation: 'Includes commonly used core Unreal Engine declarations.'
      },
      {
        code: '#include "GameFramework/Actor.h"',
        explanation: 'Includes the AActor class definition.'
      },
      {
        code: '#include "HealthPack.generated.h"',
        explanation: 'Includes generated declarations for this reflected header. It should be the last include.'
      },
      {
        code: 'UCLASS()',
        explanation: 'Marks the class for Unreal reflection.'
      },
      {
        code: 'class YOURPROJECT_API AHealthPack : public AActor',
        explanation: 'Declares an Actor-derived class. Replace YOURPROJECT_API with the API macro generated for your project.'
      },
      {
        code: 'GENERATED_BODY()',
        explanation: 'Adds declarations generated by Unreal Header Tool.'
      },
      {
        code: 'UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Health")',
        explanation: 'Exposes the supported property to the editor and Blueprint system.'
      },
      {
        code: 'UFUNCTION(BlueprintCallable, Category = "Health")',
        explanation: 'Makes the supported function available to Blueprint graphs.'
      }
    ],

    realWorldExample: 'A health pickup in a game can be represented by an AActor-derived class. Its HealAmount property can be adjusted in the editor, while a Blueprint can access its exposed properties and callable functions.',

    commonMistakes: [
      'Forgetting GENERATED_BODY().',
      'Forgetting the generated header include.',
      'Placing the generated header include before another include.',
      'Using the wrong project API macro.',
      'Assuming every ordinary C++ member is automatically visible to Blueprints.',
      'Using UPROPERTY or UFUNCTION with unsupported declarations or specifiers.'
    ],

    task: 'Write an AHealthPack Actor class with UCLASS(), GENERATED_BODY(), and a UPROPERTY(EditAnywhere) float HealAmount = 25.f;',

    practice: [
      {
        question: 'Create an Actor class named AScorePickup.',
        hint: 'Use UCLASS and derive from AActor.'
      },
      {
        question: 'Add an editable integer property named Points.',
        hint: 'Use UPROPERTY(EditAnywhere) and int32.'
      }
    ],

    quiz: [
      {
        question: 'What does UCLASS() do?',
        options: ['Creates a loop', 'Marks a class for Unreal reflection', 'Compiles a game', 'Creates a vector'],
        answer: 1
      },
      {
        question: 'Which macro is commonly required inside a reflected Unreal class?',
        options: ['GENERATED_BODY()', 'MAIN_BODY()', 'ACTOR_BODY()', 'CPP_BODY()'],
        answer: 0
      },
      {
        question: 'Which specifier allows Blueprint graphs to read and write a property?',
        options: ['EditAnywhere', 'BlueprintReadWrite', 'Category', 'VisibleAnywhere'],
        answer: 1
      }
    ],

    summary: 'Unreal reflection connects C++ types and members to engine systems. UCLASS marks classes, GENERATED_BODY provides generated declarations, UPROPERTY exposes supported properties and UFUNCTION exposes supported functions.',

    start: '#pragma once\n#include "CoreMinimal.h"\n#include "GameFramework/Actor.h"\n// #include "HealthPack.generated.h"\n',

    chk: [
      [/UCLASS\s*\(/, 'UCLASS()'],
      [/class\s+\w*\s*AHealthPack\s*:\s*public\s+AActor/, 'class AHealthPack : public AActor'],
      [/GENERATED_BODY\s*\(\s*\)/, 'GENERATED_BODY()'],
      [/UPROPERTY\s*\(\s*EditAnywhere[^)]*\)\s*float\s+HealAmount\s*=\s*25(\.0?)?f/, 'UPROPERTY(EditAnywhere) float HealAmount = 25.f;']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Tick, vectors & movement',

    objectives: [
      'Understand the Unreal Actor lifecycle.',
      'Understand BeginPlay().',
      'Understand Tick().',
      'Understand DeltaTime.',
      'Learn FVector.',
      'Understand world and local movement.',
      'Learn AddActorWorldOffset.'
    ],

    prerequisites: [
      'Understand Unreal Actor classes.',
      'Understand standard C++ functions.',
      'Understand basic vectors and floating-point values.'
    ],

    introduction: 'In a game, objects need to move and update over time. Unreal provides an Actor lifecycle that includes functions such as BeginPlay() and Tick(). It also provides FVector for representing positions, directions and movement amounts in three-dimensional space.',

    txt: 'Learn BeginPlay, Tick, DeltaTime, FVector and actor movement. Understand frame-rate-independent movement.',

    sections: [
      {
        heading: '1. What is BeginPlay()?',
        content: 'BeginPlay() is an Actor lifecycle function that is called when the Actor begins play. It is commonly used for initial setup, starting timers and preparing gameplay behaviour.',
        code: 'void AMyActor::BeginPlay() {\n    Super::BeginPlay();\n}'
      },
      {
        heading: '2. What is Tick()?',
        content: 'Tick() is called during gameplay when ticking is enabled for the Actor. It is commonly used for behaviour that needs to update continuously. However, unnecessary work in Tick can affect performance.',
        code: 'void AMyActor::Tick(float DeltaTime) {\n    Super::Tick(DeltaTime);\n}'
      },
      {
        heading: '3. Understanding DeltaTime',
        content: 'DeltaTime represents the time elapsed since the previous frame. Multiplying movement speed by DeltaTime helps make movement consistent across different frame rates.',
        code: 'float Movement = Speed * DeltaTime;'
      },
      {
        heading: '4. What is FVector?',
        content: 'FVector represents a three-dimensional vector with X, Y and Z components. It is used for positions, directions, offsets and other spatial calculations.',
        code: 'FVector Direction(1.f, 0.f, 0.f);'
      },
      {
        heading: '5. Understanding world movement',
        content: 'AddActorWorldOffset moves an Actor by a supplied offset in world space. You can multiply a direction vector by a movement amount to calculate the offset.',
        code: 'AddActorWorldOffset(FVector(100.f, 0.f, 0.f) * DeltaTime);'
      },
      {
        heading: '6. Understanding local and world space',
        content: 'World space describes positions relative to the game world. Local space describes positions relative to an object\'s own transform or parent. Choosing the correct coordinate space is important when moving and rotating objects.'
      },
      {
        heading: '7. Tick performance',
        content: 'Tick can run frequently, so avoid expensive operations when they are not necessary. If an action only needs to happen occasionally, a timer or event-driven approach may be more appropriate.'
      }
    ],

    ex: 'void AMyActor::Tick(float DeltaTime) {\n    Super::Tick(DeltaTime);\n    AddActorWorldOffset(FVector(100.f,0,0) * DeltaTime);\n}',

    fullExample: 'void AMover::Tick(float DeltaTime)\n{\n    Super::Tick(DeltaTime);\n\n    FVector MovementOffset(0.f, 0.f, 50.f * DeltaTime);\n\n    AddActorWorldOffset(MovementOffset);\n}',

    codeExplanation: [
      {
        code: 'void AMover::Tick(float DeltaTime)',
        explanation: 'Defines the Tick function for the AMover class.'
      },
      {
        code: 'Super::Tick(DeltaTime);',
        explanation: 'Calls the parent class implementation of Tick.'
      },
      {
        code: 'FVector MovementOffset',
        explanation: 'Creates a three-dimensional movement offset.'
      },
      {
        code: '50.f * DeltaTime',
        explanation: 'Scales the movement amount by elapsed frame time.'
      },
      {
        code: 'AddActorWorldOffset(MovementOffset);',
        explanation: 'Moves the Actor by the supplied world-space offset.'
      }
    ],

    realWorldExample: 'A floating pickup could move slowly upward and downward. A moving platform could update its position over time. A simple Actor can also rotate or move using Tick, although movement components and other systems are often better choices for more complex gameplay.',

    commonMistakes: [
      'Forgetting Super::Tick(DeltaTime).',
      'Forgetting to enable ticking when required.',
      'Moving by a fixed amount every frame without considering DeltaTime.',
      'Confusing X, Y and Z directions.',
      'Confusing world space with local space.',
      'Performing unnecessary expensive work in Tick.'
    ],

    task: 'Implement AMover::Tick that calls Super::Tick and moves the actor up (Z) by 50 * DeltaTime using AddActorWorldOffset.',

    practice: [
      {
        question: 'Create an FVector that points along the X axis.',
        hint: 'Set X to 1 and Y and Z to 0.'
      },
      {
        question: 'Modify the example to move the Actor along the Y axis.',
        hint: 'Change the Y component of the vector.'
      }
    ],

    quiz: [
      {
        question: 'When is BeginPlay normally called?',
        options: ['When the Actor begins play', 'Every frame', 'When a header is included', 'When the game is compiled'],
        answer: 0
      },
      {
        question: 'What does DeltaTime represent?',
        options: ['Player health', 'Time elapsed since the previous frame', 'Actor location', 'Number of components'],
        answer: 1
      },
      {
        question: 'Which type represents a 3D vector in Unreal?',
        options: ['FString', 'FName', 'FVector', 'FTimerHandle'],
        answer: 2
      }
    ],

    summary: 'BeginPlay is used for initial setup, Tick runs during gameplay when enabled, DeltaTime helps make updates frame-rate independent, and FVector represents three-dimensional vectors.',

    start: 'void AMover::Tick(float DeltaTime)\n{\n}',

    chk: [
      [/Super::Tick\s*\(\s*DeltaTime\s*\)/, 'Call Super::Tick(DeltaTime)'],
      [/AddActorWorldOffset\s*\(/, 'Use AddActorWorldOffset'],
      [/FVector\s*\([^)]*50[^)]*\)/, 'Build an FVector using 50'],
      [/DeltaTime/, 'Scale with DeltaTime']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Components, delegates & performance',

    objectives: [
      'Understand the Actor-component system.',
      'Understand what components are.',
      'Learn CreateDefaultSubobject().',
      'Understand RootComponent.',
      'Understand delegates and events.',
      'Understand why Tick should be used carefully.',
      'Learn basic performance practices.'
    ],

    prerequisites: [
      'Understand Unreal Actor classes.',
      'Understand constructors.',
      'Understand pointers and references.'
    ],

    introduction: 'Unreal Actors are often built from smaller reusable pieces called components. Instead of implementing every feature directly inside an Actor, you can attach components that provide functionality such as meshes, collision, movement and audio.',

    txt: 'Learn Actor components, CreateDefaultSubobject, root components, delegates and basic performance practices.',

    sections: [
      {
        heading: '1. What is a component?',
        content: 'A component is a reusable piece of functionality that can be attached to an Actor. Examples include static mesh components, collision components, audio components and camera components.'
      },
      {
        heading: '2. Creating a default subobject',
        content: 'CreateDefaultSubobject is commonly used inside an Actor constructor to create a component that belongs to the Actor.',
        code: 'Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));'
      },
      {
        heading: '3. Understanding RootComponent',
        content: 'The RootComponent is the root of an Actor\'s component hierarchy. Other scene components can be attached beneath it. It plays an important role in the Actor\'s transform hierarchy.',
        code: 'RootComponent = Mesh;'
      },
      {
        heading: '4. Component attachment',
        content: 'Components can be attached to other scene components to form a hierarchy. Their transforms can then be relative to their parent component.'
      },
      {
        heading: '5. What are delegates?',
        content: 'Delegates are Unreal\'s event and callback mechanism. They allow one part of a program to notify another part when something happens. They are useful for events such as a button being pressed or a pickup being collected.'
      },
      {
        heading: '6. Dynamic multicast delegates',
        content: 'Dynamic multicast delegates can support reflection and Blueprint interaction. They can have multiple listeners. Unreal provides declaration macros for different delegate forms.'
      },
      {
        heading: '7. Performance considerations',
        content: 'Avoid unnecessary work in Tick. Cache references when appropriate, avoid repeatedly searching for objects without need, and use timers or events when continuous updates are unnecessary.'
      },
      {
        heading: '8. Forward declarations',
        content: 'Forward declarations can reduce header dependencies when you only need to refer to a class through a pointer or reference. Include the full header in the source file when the complete type definition is required.'
      }
    ],

    ex: 'Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));\nRootComponent = Mesh;\nPrimaryActorTick.bCanEverTick = false;',

    fullExample: '#include "Components/StaticMeshComponent.h"\n\nAMyActor::AMyActor()\n{\n    PrimaryActorTick.bCanEverTick = false;\n\n    Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));\n\n    RootComponent = Mesh;\n}',

    codeExplanation: [
      {
        code: 'AMyActor::AMyActor()',
        explanation: 'Defines the constructor for the Actor class.'
      },
      {
        code: 'PrimaryActorTick.bCanEverTick = false;',
        explanation: 'Disables Actor ticking because this example does not require per-frame updates.'
      },
      {
        code: 'CreateDefaultSubobject<UStaticMeshComponent>',
        explanation: 'Creates a static mesh component as a default subobject.'
      },
      {
        code: 'TEXT("Mesh")',
        explanation: 'Provides the component with a name.'
      },
      {
        code: 'RootComponent = Mesh;',
        explanation: 'Makes the mesh component the root of the Actor component hierarchy.'
      }
    ],

    realWorldExample: 'A door Actor could contain a static mesh component, a collision component and an audio component. A pickup could contain a mesh and a sphere collision component. Delegates can notify other systems when the door opens or the pickup is collected.',

    commonMistakes: [
      'Creating default subobjects outside the constructor.',
      'Forgetting to include the component header when required.',
      'Forgetting to assign a suitable root component.',
      'Confusing a component with an Actor.',
      'Leaving Tick enabled when it is not needed.',
      'Assuming a delegate automatically calls every function in a class.'
    ],

    task: 'In a constructor, create a UStaticMeshComponent named Mesh with CreateDefaultSubobject, set it as RootComponent, and disable ticking.',

    practice: [
      {
        question: 'Create a sphere component in an Actor constructor.',
        hint: 'Use CreateDefaultSubobject<USphereComponent>().'
      },
      {
        question: 'Explain why an Actor might not need Tick.',
        hint: 'Consider whether the Actor needs to update every frame.'
      }
    ],

    quiz: [
      {
        question: 'What is a component?',
        options: ['A reusable piece of Actor functionality', 'A C++ loop', 'A compiler', 'A game level'],
        answer: 0
      },
      {
        question: 'Where is CreateDefaultSubobject commonly used?',
        options: ['Actor constructor', 'Every Tick call', 'Inside a header comment', 'Only in main()'],
        answer: 0
      },
      {
        question: 'What does disabling unnecessary Tick do?',
        options: ['Prevents all gameplay', 'Avoids unnecessary per-frame updates', 'Deletes components', 'Disables Blueprints'],
        answer: 1
      }
    ],

    summary: 'Components provide reusable Actor functionality. CreateDefaultSubobject creates default components, RootComponent defines the component hierarchy root, delegates support events and careful Tick usage helps performance.',

    start: 'AMyActor::AMyActor()\n{\n}',

    chk: [
      [/CreateDefaultSubobject\s*<\s*UStaticMeshComponent\s*>\s*\(\s*TEXT\s*\(\s*"Mesh"\s*\)\s*\)/, 'CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"))'],
      [/RootComponent\s*=\s*Mesh/, 'RootComponent = Mesh;'],
      [/bCanEverTick\s*=\s*false/, 'PrimaryActorTick.bCanEverTick = false;']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Player input & character movement',

    objectives: [
      'Understand the difference between Actor and Character.',
      'Understand player input.',
      'Learn SetupPlayerInputComponent().',
      'Understand input binding.',
      'Learn AddMovementInput().',
      'Understand actor direction vectors.',
      'Get an introduction to Enhanced Input.'
    ],

    prerequisites: [
      'Understand Actor classes.',
      'Understand functions and pointers.',
      'Understand FVector and movement.'
    ],

    introduction: 'A playable character needs to receive input from the player and respond by moving, jumping or performing actions. Unreal provides character and movement systems that help implement this behaviour. This lesson introduces the traditional axis binding approach and explains the basic movement functions.',

    txt: 'Learn how Unreal receives player input, binds functions and moves characters using AddMovementInput.',

    sections: [
      {
        heading: '1. Actor, Pawn and Character',
        content: 'AActor is the general base class for objects in the world. APawn represents an Actor that can be possessed by a controller. ACharacter is a specialised Pawn with character movement functionality.'
      },
      {
        heading: '2. What is input binding?',
        content: 'Input binding connects an input action or axis to a function. When the configured input occurs, Unreal calls the associated function.'
      },
      {
        heading: '3. SetupPlayerInputComponent',
        content: 'SetupPlayerInputComponent is used by Pawn-derived classes to configure input bindings. It receives an input component that can be used to register input behaviour.',
        code: 'void AHero::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)\n{\n    Super::SetupPlayerInputComponent(PlayerInputComponent);\n}'
      },
      {
        heading: '4. Understanding BindAxis',
        content: 'In the traditional input system, BindAxis connects an axis mapping to a function. Axis values commonly represent a range, allowing input strength or direction to be represented.',
        code: 'PlayerInputComponent->BindAxis("MoveForward", this, &AHero::MoveForward);'
      },
      {
        heading: '5. Understanding AddMovementInput',
        content: 'AddMovementInput supplies a movement direction and scale value to the Pawn movement system. For a Character, the CharacterMovementComponent processes the resulting movement.',
        code: 'AddMovementInput(GetActorForwardVector(), Value);'
      },
      {
        heading: '6. Actor direction vectors',
        content: 'GetActorForwardVector returns the Actor\'s forward direction in world space. Other useful functions include GetActorRightVector and GetActorUpVector.'
      },
      {
        heading: '7. Enhanced Input',
        content: 'Modern Unreal projects commonly use the Enhanced Input system. It uses Input Actions and Mapping Contexts to organise input. The underlying idea is similar: player input triggers gameplay functions, but the setup and configuration are different.'
      }
    ],

    ex: 'PlayerInputComponent->BindAxis("MoveForward", this, &AHero::MoveForward);\nAddMovementInput(GetActorForwardVector(), Value);',

    fullExample: 'void AHero::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)\n{\n    Super::SetupPlayerInputComponent(PlayerInputComponent);\n\n    PlayerInputComponent->BindAxis("MoveForward", this, &AHero::MoveForward);\n}\n\nvoid AHero::MoveForward(float Value)\n{\n    AddMovementInput(GetActorForwardVector(), Value);\n}',

    codeExplanation: [
      {
        code: 'SetupPlayerInputComponent',
        explanation: 'Configures input bindings for the Pawn.'
      },
      {
        code: 'Super::SetupPlayerInputComponent(PlayerInputComponent);',
        explanation: 'Calls the parent implementation.'
      },
      {
        code: 'BindAxis("MoveForward", this, &AHero::MoveForward)',
        explanation: 'Connects the MoveForward axis mapping to the class function.'
      },
      {
        code: 'void AHero::MoveForward(float Value)',
        explanation: 'Defines the function that receives the axis value.'
      },
      {
        code: 'GetActorForwardVector()',
        explanation: 'Gets the Actor\'s forward direction.'
      },
      {
        code: 'AddMovementInput(..., Value)',
        explanation: 'Requests movement using the supplied direction and scale.'
      }
    ],

    realWorldExample: 'A third-person character can use forward and right movement input to move around a level. A player can also have separate actions for jumping, interacting, attacking and opening an inventory.',

    commonMistakes: [
      'Forgetting to call the parent SetupPlayerInputComponent.',
      'Binding an input mapping that has not been configured.',
      'Using the wrong function signature.',
      'Forgetting to declare the movement function.',
      'Confusing the traditional input system with Enhanced Input.',
      'Assuming AddMovementInput directly teleports the Actor.'
    ],

    task: 'In SetupPlayerInputComponent call Super, bind axis "MoveForward" to &AHero::MoveForward, then write MoveForward calling AddMovementInput(GetActorForwardVector(), Value).',

    practice: [
      {
        question: 'Write a function that moves the character to the right.',
        hint: 'Use GetActorRightVector().'
      },
      {
        question: 'What is the purpose of SetupPlayerInputComponent?',
        hint: 'Think about connecting player controls to functions.'
      }
    ],

    quiz: [
      {
        question: 'Which class is designed for a character with character movement functionality?',
        options: ['AActor', 'ACharacter', 'UObject', 'FVector'],
        answer: 1
      },
      {
        question: 'What does BindAxis do?',
        options: ['Creates a mesh', 'Connects an axis mapping to a function', 'Destroys an Actor', 'Starts a timer'],
        answer: 1
      },
      {
        question: 'What does AddMovementInput do?',
        options: ['Requests movement input', 'Creates an Actor', 'Displays text', 'Creates a material'],
        answer: 0
      }
    ],

    summary: 'Pawn-derived classes can configure player input using SetupPlayerInputComponent. Input bindings connect controls to functions. AddMovementInput requests movement in a supplied direction and scale.',

    start: 'void AHero::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)\n{\n}\n\nvoid AHero::MoveForward(float Value)\n{\n}',

    chk: [
      [/Super::SetupPlayerInputComponent\s*\(\s*PlayerInputComponent\s*\)/, 'Super::SetupPlayerInputComponent(PlayerInputComponent)'],
      [/BindAxis\s*\(\s*"MoveForward"\s*,\s*this\s*,\s*&AHero::MoveForward\s*\)/, 'BindAxis("MoveForward", this, &AHero::MoveForward)'],
      [/AddMovementInput\s*\(\s*GetActorForwardVector\s*\(\s*\)\s*,\s*Value\s*\)/, 'AddMovementInput(GetActorForwardVector(), Value)']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Collision & overlap events',

    objectives: [
      'Understand collision in Unreal Engine.',
      'Understand collision components.',
      'Understand blocking and overlap events.',
      'Learn UBoxComponent and USphereComponent.',
      'Understand OnComponentBeginOverlap.',
      'Learn AddDynamic.',
      'Understand UFUNCTION callbacks.'
    ],

    prerequisites: [
      'Understand Actor classes.',
      'Understand components.',
      'Understand Unreal reflection and UFUNCTION.'
    ],

    introduction: 'Collision is essential in games. It allows objects to detect contact, block movement or trigger gameplay events. For example, a player might collect an item by entering a pickup area, activate a trigger by walking through it or detect an enemy entering a detection zone.',

    txt: 'Learn Unreal collision components, overlap events, callback functions and delegate binding.',

    sections: [
      {
        heading: '1. What is collision?',
        content: 'Collision systems determine how objects interact physically or detect each other. Depending on the configuration, objects may block one another or generate overlap events.'
      },
      {
        heading: '2. Collision components',
        content: 'Unreal provides components such as UBoxComponent and USphereComponent. These components can define collision shapes used for blocking or overlap detection.',
        code: 'Box = CreateDefaultSubobject<UBoxComponent>(TEXT("Box"));'
      },
      {
        heading: '3. Blocking versus overlap',
        content: 'Blocking collision prevents objects from passing through each other according to their collision settings. Overlap allows objects to pass through while generating events when the overlap begins or ends.'
      },
      {
        heading: '4. Understanding OnComponentBeginOverlap',
        content: 'OnComponentBeginOverlap is an event that can notify your code when another component begins overlapping the component. It is useful for pickups, trigger zones and detection areas.'
      },
      {
        heading: '5. Binding with AddDynamic',
        content: 'AddDynamic connects a compatible UFUNCTION callback to a dynamic multicast delegate. The callback must have the required signature.',
        code: 'Box->OnComponentBeginOverlap.AddDynamic(this, &APickup::OnOverlap);'
      },
      {
        heading: '6. Understanding the callback parameters',
        content: 'The overlap callback receives information about the component that overlapped, the other Actor and component, the body index, sweep information and a hit result. These parameters help identify what triggered the event.'
      },
      {
        heading: '7. Collision configuration',
        content: 'Collision behaviour also depends on collision profiles, object types, collision channels and responses. A component may need overlap generation enabled and compatible responses configured for the event to occur.'
      }
    ],

    ex: 'Box->OnComponentBeginOverlap.AddDynamic(this, &APickup::OnOverlap);',

    fullExample: 'UFUNCTION()\nvoid OnOverlap(\n    UPrimitiveComponent* OverlappedComp,\n    AActor* OtherActor,\n    UPrimitiveComponent* OtherComp,\n    int32 OtherBodyIndex,\n    bool bFromSweep,\n    const FHitResult& SweepResult\n);\n\n// In the constructor or setup code:\nBox->OnComponentBeginOverlap.AddDynamic(this, &APickup::OnOverlap);',

    codeExplanation: [
      {
        code: 'UFUNCTION()',
        explanation: 'Marks the callback function for Unreal reflection so it can be used with this dynamic delegate.'
      },
      {
        code: 'OnOverlap(...)',
        explanation: 'Declares the function that receives overlap information.'
      },
      {
        code: 'UPrimitiveComponent* OverlappedComp',
        explanation: 'Identifies the component whose overlap event was triggered.'
      },
      {
        code: 'AActor* OtherActor',
        explanation: 'Provides the other Actor involved in the overlap.'
      },
      {
        code: 'const FHitResult& SweepResult',
        explanation: 'Provides sweep information when applicable.'
      },
      {
        code: 'AddDynamic(this, &APickup::OnOverlap)',
        explanation: 'Connects the Actor\'s callback function to the overlap event.'
      }
    ],

    realWorldExample: 'A health pickup can use a sphere collision component around its mesh. When the player enters the sphere, the overlap callback can identify the player and trigger the pickup behaviour.',

    commonMistakes: [
      'Forgetting UFUNCTION() on a dynamic delegate callback.',
      'Using the wrong callback signature.',
      'Forgetting to bind the delegate.',
      'Not configuring collision responses correctly.',
      'Not enabling overlap events where required.',
      'Assuming every collision event is an overlap event.'
    ],

    task: 'Declare a UFUNCTION() void OnOverlap(UPrimitiveComponent* OverlappedComp, AActor* OtherActor, UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult); and bind it with Box->OnComponentBeginOverlap.AddDynamic(this, &APickup::OnOverlap);',

    practice: [
      {
        question: 'Explain the difference between blocking and overlap.',
        hint: 'Consider whether objects can pass through each other.'
      },
      {
        question: 'Which component could be used for a spherical pickup detection area?',
        hint: 'Think about USphereComponent.'
      }
    ],

    quiz: [
      {
        question: 'Which component creates a box-shaped collision area?',
        options: ['UBoxComponent', 'FVector', 'FString', 'UAudioComponent'],
        answer: 0
      },
      {
        question: 'What does OnComponentBeginOverlap indicate?',
        options: ['An overlap has begun', 'The game has closed', 'An Actor has compiled', 'A timer has stopped'],
        answer: 0
      },
      {
        question: 'Which macro is required for a compatible dynamic delegate callback?',
        options: ['UCLASS', 'UFUNCTION', 'UPROPERTY', 'GENERATED_CLASS'],
        answer: 1
      }
    ],

    summary: 'Collision components detect interactions. Blocking prevents movement through objects, while overlap events notify gameplay code. AddDynamic binds a compatible UFUNCTION callback to a dynamic delegate.',

    start: '',

    chk: [
      [/UFUNCTION\s*\(/, 'UFUNCTION()'],
      [/void\s+OnOverlap\s*\(/, 'void OnOverlap(...)'],
      [/FHitResult\s*&\s*SweepResult/, 'const FHitResult& SweepResult parameter'],
      [/OnComponentBeginOverlap\s*\.\s*AddDynamic\s*\(\s*this\s*,\s*&APickup::OnOverlap\s*\)/, 'Box->OnComponentBeginOverlap.AddDynamic(this, &APickup::OnOverlap)']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Timers',

    objectives: [
      'Understand why timers are useful.',
      'Understand FTimerHandle.',
      'Learn SetTimer().',
      'Understand looping and one-shot timers.',
      'Learn ClearTimer().',
      'Understand timer callbacks.',
      'Compare timers with Tick.'
    ],

    prerequisites: [
      'Understand Actor classes.',
      'Understand functions and pointers.',
      'Understand BeginPlay.'
    ],

    introduction: 'Games often need to perform actions after a certain amount of time. For example, an enemy might attack every few seconds, a door might close after a delay or a temporary effect might disappear after a duration. Unreal provides a timer system for scheduling these actions.',

    txt: 'Learn FTimerHandle, SetTimer, looping timers and ClearTimer. Understand when to use timers instead of Tick.',

    sections: [
      {
        heading: '1. What is a timer?',
        content: 'A timer schedules a function to execute after a specified amount of time. It can execute once or repeatedly depending on its configuration.'
      },
      {
        heading: '2. Understanding FTimerHandle',
        content: 'FTimerHandle is used to identify and manage a timer. You can use the handle to check, pause or clear the timer through the appropriate timer manager functions.',
        code: 'FTimerHandle SpawnTimerHandle;'
      },
      {
        heading: '3. Understanding SetTimer',
        content: 'GetWorldTimerManager().SetTimer schedules a function to be called after a given time. It receives a handle, an object, a member function, a time interval and a looping setting.',
        code: 'GetWorldTimerManager().SetTimer(Handle, this, &ASpawner::Spawn, 2.0f, true);'
      },
      {
        heading: '4. Looping versus one-shot timers',
        content: 'A one-shot timer executes once. A looping timer repeats at the configured interval until it is stopped or otherwise expires.',
        code: '// One-shot example\nGetWorldTimerManager().SetTimer(Handle, this, &ASpawner::Spawn, 2.0f, false);'
      },
      {
        heading: '5. Clearing timers',
        content: 'ClearTimer stops a timer associated with a handle. This is useful when an Actor is no longer active or an action should be cancelled.',
        code: 'GetWorldTimerManager().ClearTimer(Handle);'
      },
      {
        heading: '6. Timers versus Tick',
        content: 'Tick is useful for behaviour that needs frequent updates. Timers are useful for actions that should happen after a delay or at intervals. Choosing the appropriate system can reduce unnecessary per-frame work.'
      },
      {
        heading: '7. Timer callback functions',
        content: 'The function supplied to SetTimer must match the requirements of the timer overload being used. The simple member-function form shown here uses a compatible member function with no parameters and a void return type.'
      }
    ],

    ex: 'FTimerHandle Handle;\nGetWorldTimerManager().SetTimer(Handle, this, &ASpawner::Spawn, 2.0f, true);',

    fullExample: 'void ASpawner::BeginPlay()\n{\n    Super::BeginPlay();\n\n    GetWorldTimerManager().SetTimer(\n        Handle,\n        this,\n        &ASpawner::Spawn,\n        2.0f,\n        true\n    );\n}\n\nvoid ASpawner::Spawn()\n{\n    // Spawn gameplay objects here.\n}',

    codeExplanation: [
      {
        code: 'FTimerHandle Handle;',
        explanation: 'Declares a handle used to manage the timer.'
      },
      {
        code: 'GetWorldTimerManager()',
        explanation: 'Accesses the timer manager associated with the Actor\'s world.'
      },
      {
        code: '&ASpawner::Spawn',
        explanation: 'Provides the member function that the timer should call.'
      },
      {
        code: '2.0f',
        explanation: 'Sets the timer interval to two seconds.'
      },
      {
        code: 'true',
        explanation: 'Requests a looping timer.'
      },
      {
        code: 'ClearTimer(Handle)',
        explanation: 'Stops the timer associated with the handle.'
      }
    ],

    realWorldExample: 'An enemy could attack every two seconds, a spawner could create an enemy periodically, and a temporary power-up could expire after a fixed duration. Timers are often cleaner than checking elapsed time manually every frame.',

    commonMistakes: [
      'Forgetting to declare a timer handle when the chosen API requires one.',
      'Using an incompatible callback function signature.',
      'Forgetting to call the parent BeginPlay implementation.',
      'Using a looping timer when only one execution is needed.',
      'Not clearing timers when the gameplay behaviour should stop.'
    ],

    task: 'Declare FTimerHandle Handle; and in BeginPlay set a looping 2 second timer calling &ASpawner::Spawn.',

    practice: [
      {
        question: 'Create a one-shot timer that calls Spawn after three seconds.',
        hint: 'Use false for the looping argument.'
      },
      {
        question: 'Stop a timer using its handle.',
        hint: 'Use GetWorldTimerManager().ClearTimer().'
      }
    ],

    quiz: [
      {
        question: 'What is FTimerHandle used for?',
        options: ['Managing a timer', 'Storing a vector', 'Creating a mesh', 'Displaying text'],
        answer: 0
      },
      {
        question: 'What does the looping argument control?',
        options: ['Whether the timer repeats', 'The Actor location', 'The player\'s health', 'The compiler'],
        answer: 0
      },
      {
        question: 'Which function clears a timer?',
        options: ['RemoveActor', 'ClearTimer', 'DestroyWorld', 'StopTick'],
        answer: 1
      }
    ],

    summary: 'Unreal timers schedule functions to execute after delays or at intervals. FTimerHandle identifies a timer, SetTimer creates it and ClearTimer stops it. Timers can be more suitable than Tick for delayed or periodic actions.',

    start: 'void ASpawner::BeginPlay()\n{\n    Super::BeginPlay();\n}',

    chk: [
      [/FTimerHandle\s+Handle/, 'FTimerHandle Handle;'],
      [/GetWorldTimerManager\s*\(\s*\)\s*\.\s*SetTimer\s*\(\s*Handle\s*,\s*this\s*,\s*&ASpawner::Spawn\s*,\s*2(\.0?)?f\s*,\s*true\s*\)/, 'GetWorldTimerManager().SetTimer(Handle, this, &ASpawner::Spawn, 2.0f, true)']
    ]
  },

  {
    lv: 'Unreal',
    t: 'Spawning actors & line traces',

    objectives: [
      'Understand runtime Actor spawning.',
      'Learn SpawnActor().',
      'Understand actor classes and spawn parameters.',
      'Understand transforms.',
      'Learn what a line trace is.',
      'Understand FHitResult.',
      'Learn LineTraceSingleByChannel().',
      'Understand how spawning and traces are used in gameplay.'
    ],

    prerequisites: [
      'Understand Actor classes.',
      'Understand FVector and FRotator.',
      'Understand collision and overlap events.',
      'Understand pointers and references.'
    ],

    introduction: 'Many games create objects while the game is running. Enemies, projectiles, pickups and effects may all be spawned dynamically. Games also need to detect what is in front of the player or what an attack hits. Unreal provides Actor spawning and line tracing for these tasks.',

    txt: 'Learn how to spawn Actors at runtime and use line traces to detect objects in the world.',

    sections: [
      {
        heading: '1. What is Actor spawning?',
        content: 'Spawning creates an Actor while the game is running. This is useful when an object should only exist after a gameplay event, such as an enemy appearing or a pickup being created.'
      },
      {
        heading: '2. Understanding SpawnActor',
        content: 'SpawnActor is a function provided by the world that can create an Actor of a specified class. It commonly receives the class to spawn, a location and a rotation.',
        code: 'GetWorld()->SpawnActor<AEnemy>(EnemyClass, Location, Rotation);'
      },
      {
        heading: '3. Actor classes and spawn transforms',
        content: 'The class parameter determines which kind of Actor should be created. The location and rotation describe where the new Actor should appear and which direction it should face.'
      },
      {
        heading: '4. Checking the returned pointer',
        content: 'SpawnActor can return a pointer to the newly created Actor. The result may be null if spawning fails, so check the returned pointer before using it.'
      },
      {
        heading: '5. What is a line trace?',
        content: 'A line trace tests a line segment through the world to determine whether it hits a collision object. It is useful for interactions, visibility checks and many gameplay systems.'
      },
      {
        heading: '6. Understanding FHitResult',
        content: 'FHitResult stores information about a hit, such as the hit Actor, component, impact point and impact normal. It provides details about the result of a trace or other collision query.'
      },
      {
        heading: '7. LineTraceSingleByChannel',
        content: 'LineTraceSingleByChannel performs a trace using a collision channel and stores the result in an FHitResult. It returns a Boolean indicating whether the trace hit something.',
        code: 'FHitResult Hit;\nbool bHit = GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility);'
      },
      {
        heading: '8. Understanding collision channels',
        content: 'Collision channels determine which objects a trace should consider and how they respond. ECC_Visibility is one built-in channel commonly used for visibility-related traces. Projects can also define custom channels.'
      }
    ],

    ex: 'GetWorld()->SpawnActor<AEnemy>(EnemyClass, Loc, Rot);\nGetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility);',

    fullExample: 'void AShooter::Fire()\n{\n    FHitResult Hit;\n\n    bool bHit = GetWorld()->LineTraceSingleByChannel(\n        Hit,\n        Start,\n        End,\n        ECC_Visibility\n    );\n\n    if (bHit)\n    {\n        AActor* HitActor = Hit.GetActor();\n\n        if (HitActor != nullptr)\n        {\n            // Handle the hit Actor here.\n        }\n    }\n}',

    codeExplanation: [
      {
        code: 'FHitResult Hit;',
        explanation: 'Creates a structure that will store the trace result.'
      },
      {
        code: 'GetWorld()',
        explanation: 'Gets the world in which the Actor exists.'
      },
      {
        code: 'LineTraceSingleByChannel',
        explanation: 'Performs a line trace and returns whether it hit something.'
      },
      {
        code: 'ECC_Visibility',
        explanation: 'Selects the visibility collision channel for the query.'
      },
      {
        code: 'if (bHit)',
        explanation: 'Runs the block only if the trace reports a hit.'
      },
      {
        code: 'Hit.GetActor()',
        explanation: 'Retrieves the Actor associated with the hit result.'
      },
      {
        code: 'HitActor != nullptr',
        explanation: 'Checks that a valid Actor pointer was returned before using it.'
      }
    ],

    realWorldExample: 'A first-person interaction system might trace from the camera to determine which object the player is looking at. A shooter might use a trace to determine what a hitscan attack hits. A game might also spawn enemies or pickups when a gameplay event occurs.',

    commonMistakes: [
      'Calling SpawnActor without a valid world.',
      'Using an invalid or unassigned class to spawn.',
      'Not checking the returned Actor pointer.',
      'Using an incorrect trace start or end position.',
      'Not configuring collision responses for the trace channel.',
      'Using FHitResult data without checking whether the trace hit.'
    ],

    task: 'Spawn an AEnemy with SpawnActor<AEnemy>(EnemyClass, Location, Rotation) and perform LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility) inside an if.',

    practice: [
      {
        question: 'Explain why you should check the result of SpawnActor.',
        hint: 'Consider what happens if the Actor could not be created.'
      },
      {
        question: 'What information can FHitResult provide?',
        hint: 'Think about the Actor, component and impact point.'
      }
    ],

    quiz: [
      {
        question: 'What does SpawnActor do?',
        options: ['Creates an Actor at runtime', 'Deletes a level', 'Compiles a class', 'Creates a string'],
        answer: 0
      },
      {
        question: 'What does FHitResult store?',
        options: ['Trace or hit information', 'Only player health', 'Only text', 'A timer handle'],
        answer: 0
      },
      {
        question: 'What does LineTraceSingleByChannel return?',
        options: ['A string', 'A Boolean indicating whether it hit', 'A FVector only', 'A timer'],
        answer: 1
      }
    ],

    summary: 'SpawnActor creates Actors during gameplay. LineTraceSingleByChannel tests a line through the world. FHitResult stores information about a hit, and returned pointers should be checked before use.',

    start: 'void AShooter::Fire()\n{\n    FHitResult Hit;\n}',

    chk: [
      [/GetWorld\s*\(\s*\)\s*->\s*SpawnActor\s*<\s*AEnemy\s*>\s*\(\s*EnemyClass\s*,\s*Location\s*,\s*Rotation\s*\)/, 'GetWorld()->SpawnActor<AEnemy>(EnemyClass, Location, Rotation)'],
      [/if\s*\(\s*GetWorld\s*\(\s*\)\s*->\s*LineTraceSingleByChannel\s*\(\s*Hit\s*,\s*Start\s*,\s*End\s*,\s*ECC_Visibility\s*\)\s*\)/, 'if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility))']
    ]
  }

];


// ============================================================
// LESSON FILTERS
// These exports are used by App.jsx to separate learning modes.
// ============================================================

export const STANDARD_LESSONS = LESSONS.filter(
  lesson => ['Beginner', 'Intermediate', 'Advanced'].includes(lesson.lv)
);

export const UNREAL_LESSONS = LESSONS.filter(
  lesson => lesson.lv === 'Unreal'
<<<<<<< HEAD
);

