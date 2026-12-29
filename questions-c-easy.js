// [topic, question, option1, option2, option3, option4, correct option number]
module.exports = [
  // Basics and Data Types
  ['Basics and Data Types', 'Which data type is used to store a decimal number?', 'float', 'int', 'char', 'void', 1],
  ['Basics and Data Types', 'What is the usual size of a char in C?', '1 byte', '2 bytes', '4 bytes', '8 bytes', 1],
  ['Basics and Data Types', 'Which of these is a valid variable name?', '2total', 'total_2', 'total-2', 'total 2', 2],
  ['Basics and Data Types', 'Which format specifier is used to print an int?', '%c', '%f', '%d', '%s', 3],
  ['Basics and Data Types', 'Which keyword makes a variable constant?', 'static', 'const', 'fixed', 'final', 2],

  // Operators
  ['Operators', 'What is the result of 7 / 2 when both are int?', '3.5', '3', '4', '2', 2],
  ['Operators', 'What is the result of 10 % 3?', '1', '3', '0', '3.33', 1],
  ['Operators', 'Which operator is the logical AND?', '&', '&&', '|', '||', 2],
  ['Operators', 'What does a++ do?', 'Decreases a by 1', 'Increases a by 1', 'Doubles a', 'Sets a to 1', 2],
  ['Operators', 'Which operator is used to assign a value?', '==', '=', '!=', '=>', 2],

  // Control Statements
  ['Control Statements', 'Which statement makes a decision based on a condition?', 'if', 'int', 'return', 'printf', 1],
  ['Control Statements', 'When does the else block run?', 'When the if condition is true', 'When the if condition is false', 'Always', 'Never', 2],
  ['Control Statements', 'Which statement selects one block out of many fixed values?', 'switch', 'while', 'break', 'return', 1],
  ['Control Statements', 'Which keyword stops a switch case from running the next case?', 'continue', 'break', 'stop', 'exit', 2],
  ['Control Statements', 'Which keyword is used for the fallback case in a switch?', 'else', 'default', 'other', 'final', 2],

  // Loops
  ['Loops', 'Which loop checks the condition first and may run zero times?', 'do-while', 'while', 'None of these', 'goto', 2],
  ['Loops', 'Which loop always runs at least once?', 'for', 'while', 'do-while', 'if', 3],
  ['Loops', 'How many times does for(i = 0; i < 5; i++) run?', '4', '5', '6', '0', 2],
  ['Loops', 'Which keyword skips the current iteration of a loop?', 'break', 'continue', 'skip', 'exit', 2],
  ['Loops', 'Which keyword exits a loop immediately?', 'break', 'continue', 'pass', 'next', 1],

  // Functions
  ['Functions', 'Which keyword sends a value back from a function?', 'break', 'return', 'exit', 'give', 2],
  ['Functions', 'What is the return type of a function that returns nothing?', 'int', 'void', 'null', 'none', 2],
  ['Functions', 'Values passed to a function when calling it are called?', 'Arguments', 'Headers', 'Loops', 'Labels', 1],
  ['Functions', 'A function declaration written before main() is called?', 'Function prototype', 'Header', 'Macro', 'Loop', 1],
  ['Functions', 'Execution of every C program starts from which function?', 'start()', 'main()', 'begin()', 'run()', 2],

  // Recursion
  ['Recursion', 'What is recursion?', 'A function calling itself', 'A loop inside main', 'A function with no name', 'An array of functions', 1],
  ['Recursion', 'What is needed to stop a recursive function?', 'Base case', 'Array', 'Pointer', 'Header file', 1],
  ['Recursion', 'What is the factorial of 5?', '25', '120', '60', '24', 2],
  ['Recursion', 'What happens if a recursive function has no base case?', 'It runs very fast', 'It keeps calling itself until stack overflow', 'It prints 0', 'Nothing happens', 2],
  ['Recursion', 'Which memory area stores recursive function calls?', 'Stack', 'Heap', 'File', 'Register only', 1],

  // Arrays
  ['Arrays', 'What is the index of the first element of an array in C?', '0', '1', '-1', '2', 1],
  ['Arrays', 'Which is the correct way to declare an array of 5 integers?', 'int a[5];', 'int a(5);', 'array a[5];', 'int[5] a;', 1],
  ['Arrays', 'For int a[5], what is the last valid index?', '5', '4', '6', '3', 2],
  ['Arrays', 'How are array elements stored in memory?', 'Next to each other (contiguous)', 'At random places', 'In a file', 'Only in the heap', 1],
  ['Arrays', 'What does a[2] mean?', 'First element', 'Second element', 'Third element', 'Size of the array', 3],

  // Strings
  ['Strings', 'A string in C is an array of?', 'int', 'char', 'float', 'void', 2],
  ['Strings', 'Which character marks the end of a string?', '\\n', '\\0', 'space', '.', 2],
  ['Strings', 'Which function gives the length of a string?', 'strlen()', 'strlength()', 'length()', 'size()', 1],
  ['Strings', 'Which header file has string functions like strlen?', 'stdio.h', 'string.h', 'math.h', 'ctype.h', 2],
  ['Strings', 'Which format specifier prints a string?', '%c', '%s', '%d', '%f', 2],

  // Pointers
  ['Pointers', 'What does a pointer store?', 'A value', 'Address of a variable', 'Size of a variable', 'Name of a variable', 2],
  ['Pointers', 'Which operator gives the address of a variable?', '*', '&', '#', '@', 2],
  ['Pointers', 'Which operator gets the value stored at an address?', '&', '*', '%', '->', 2],
  ['Pointers', 'What does int *p; declare?', 'A pointer to an integer', 'An array', 'A function', 'A constant', 1],
  ['Pointers', 'A pointer that points to nothing is called?', 'NULL pointer', 'Double pointer', 'Array pointer', 'Int pointer', 1],

  // Structures and Unions
  ['Structures and Unions', 'Which keyword defines a structure?', 'struct', 'structure', 'class', 'record', 1],
  ['Structures and Unions', 'Which operator accesses a member using a structure variable?', '. (dot)', '->', '&', '::', 1],
  ['Structures and Unions', 'Which operator accesses a member using a pointer to a structure?', '. (dot)', '->', '&', '*', 2],
  ['Structures and Unions', 'In a union, all members share?', 'The same memory', 'Separate memory', 'A file', 'Only the stack', 1],
  ['Structures and Unions', 'Can a structure hold different data types together?', 'Yes', 'No', 'Only int', 'Only char', 1],

  // File Handling
  ['File Handling', 'Which function opens a file in C?', 'fopen()', 'open_file()', 'fread()', 'fstart()', 1],
  ['File Handling', 'Which mode opens a file for reading?', 'w', 'r', 'a', 'x', 2],
  ['File Handling', 'Which function closes a file?', 'fclose()', 'close()', 'fend()', 'fstop()', 1],
  ['File Handling', 'What does mode w do?', 'Only reads the file', 'Writes to the file (overwrites old content)', 'Adds at the end of the file', 'Deletes the file', 2],
  ['File Handling', 'What is the type of a file pointer in C?', 'FILE *', 'file', 'int', 'char', 1],

  // Linked List
  ['Linked List', 'What does each node of a linked list contain?', 'Data and a pointer to the next node', 'Only data', 'Only a pointer', 'An index', 1],
  ['Linked List', 'What does the next pointer of the last node hold?', 'NULL', 'Head', 'Itself', 'Garbage value', 1],
  ['Linked List', 'What is an advantage of a linked list over an array?', 'Dynamic size and easy insertion', 'Faster random access', 'Uses less memory always', 'No pointers needed', 1],
  ['Linked List', 'The first node of a linked list is called?', 'Tail', 'Head', 'Root', 'Leaf', 2],
  ['Linked List', 'Which function is used to allocate memory for a new node?', 'malloc()', 'alloc()', 'new()', 'create()', 1],

  // Stack and Queue
  ['Stack and Queue', 'A stack follows which order?', 'FIFO', 'LIFO', 'Random', 'Sorted', 2],
  ['Stack and Queue', 'A queue follows which order?', 'LIFO', 'FIFO', 'Random', 'Sorted', 2],
  ['Stack and Queue', 'What is inserting an element into a stack called?', 'Push', 'Pop', 'Enqueue', 'Peek', 1],
  ['Stack and Queue', 'What is removing an element from a queue called?', 'Dequeue', 'Push', 'Insert', 'Top', 1],
  ['Stack and Queue', 'When does stack overflow happen?', 'Pushing into a full stack', 'Popping from an empty stack', 'Reading the top element', 'Creating a stack', 1],

  // Trees
  ['Trees', 'What is the topmost node of a tree called?', 'Leaf', 'Root', 'Branch', 'Child', 2],
  ['Trees', 'A node with no children is called?', 'Leaf', 'Root', 'Parent', 'Edge', 1],
  ['Trees', 'Maximum children a node can have in a binary tree?', '1', '2', '3', 'Unlimited', 2],
  ['Trees', 'Which traversal visits left, root, then right?', 'Preorder', 'Inorder', 'Postorder', 'Level order', 2],
  ['Trees', 'In a binary search tree, the left child is?', 'Greater than the parent', 'Smaller than the parent', 'Equal to the parent', 'Random', 2],

  // Graphs
  ['Graphs', 'A graph is made of?', 'Vertices and edges', 'Rows and columns', 'Only nodes', 'Only arrays', 1],
  ['Graphs', 'A graph whose edges have a direction is called?', 'Directed graph', 'Undirected graph', 'Complete graph', 'Empty graph', 1],
  ['Graphs', 'Which data structure does BFS use?', 'Stack', 'Queue', 'Tree', 'Heap', 2],
  ['Graphs', 'Which data structure does DFS use (or recursion)?', 'Queue', 'Stack', 'Array only', 'Hash table', 2],
  ['Graphs', 'Another name for a vertex is?', 'Node', 'Edge', 'Path', 'Cycle', 1],

  // Sorting and Searching
  ['Sorting and Searching', 'Which search works on a sorted array by halving it each time?', 'Linear search', 'Binary search', 'Bubble search', 'Random search', 2],
  ['Sorting and Searching', 'How does linear search work?', 'Checks each element one by one', 'Checks only the middle', 'Checks random elements', 'Works only on sorted data', 1],
  ['Sorting and Searching', 'Bubble sort works by?', 'Swapping adjacent elements', 'Splitting the array in half', 'Using a hash table', 'Counting elements', 1],
  ['Sorting and Searching', 'What is the time complexity of binary search?', 'O(n)', 'O(log n)', 'O(n^2)', 'O(1)', 2],
  ['Sorting and Searching', 'What does selection sort pick in each pass?', 'The smallest element', 'The last element', 'A random element', 'The middle element', 1]
];