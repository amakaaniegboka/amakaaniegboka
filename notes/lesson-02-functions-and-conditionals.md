# Lesson 02: Python Functions and Conditional Statements

## Learning context

This lesson documents the Python concepts covered in my functions and conditional statements follow-along notebook. It records the concepts and examples studied so far; it does not claim mastery of Python.

## 1. Functions

A function is a reusable block of code that performs a task.

A function is defined with `def`. It can accept inputs (parameters) and can return a result.

```python
def greeting(name):
    print("Welcome, " + name + "!")
    print("You are part of the team!")

greeting("Rebecca")
```

- `name` is a parameter.
- `"Rebecca"` is an argument supplied when calling the function.
- The function call runs the instructions inside the function.

## 2. print() and return

- `print()` displays information.
- `return` sends a result back to the part of the program that called the function.

```python
def area_triangle(base, height):
    return base * height / 2

triangle_area = area_triangle(5, 4)
print(triangle_area)  # 10.0
```

## 3. Variables and type conversion

A variable stores a value. Python can convert between compatible data types.

```python
number = 15
print(type(number))  # <class 'int'>

number = str(number)
print(type(number))  # <class 'str'>
```

## 4. Reusable calculations

Functions help avoid repeating the same instructions.

```python
def get_seconds(hours, minutes, seconds):
    total_seconds = (hours * 3600) + (minutes * 60) + seconds
    return total_seconds

print(get_seconds(16, 45, 20))  # 60320
```

## 5. Loops and repeated operations

A `for` loop repeats instructions for each value in a sequence. The lesson also introduced a factorial calculation.

```python
def factorial(n):
    result = 1
    for i in range(int(n)):
        result = result * (i + 1)
    return result

print(factorial(5))  # 120
```

## 6. Comments and docstrings

- A comment begins with `#` and explains code to a reader.
- A docstring is a string placed at the start of a function or module to describe its purpose, inputs or outputs.

## 7. Comparison operators

| Operator | Meaning |
|---|---|
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |
| `==` | Equal to (comparison) |
| `!=` | Not equal to |

Important distinction:

- `=` assigns a value to a variable.
- `==` checks whether two values are equal.

Example: `revenue >= 200000` checks whether revenue is at least 200,000.

## 8. Logical operators

- `and` is true when both conditions are true.
- `or` is true when at least one condition is true.
- `not` reverses a Boolean result.

## 9. Conditional statements

Conditional statements let a program choose what to do based on whether a condition is true or false.

```python
username = "data_learner"

if len(username) < 8:
    print("Username is too short")
elif len(username) > 15:
    print("Username is too long")
else:
    print("Username length is valid")
```

- `if` checks the first condition.
- `elif` checks another condition if the earlier condition was not met.
- `else` runs when none of the preceding conditions are true.
- `len()` returns the number of characters in a string.

## 10. Modulo and even numbers

The modulo operator `%` returns the remainder after division.

```python
def is_even(number):
    return number % 2 == 0

print(is_even(10))  # True
print(is_even(11))  # False
```

## Key takeaways

- Functions make code reusable.
- Parameters receive inputs; arguments are the values supplied in a function call.
- `return` gives a result back; `print()` displays it.
- Loops repeat instructions.
- Comparison and logical operators produce Boolean results.
- Conditional statements allow code to make decisions.

## Next practice goals

- Write small functions without copying examples.
- Practise `if`, `elif` and `else` with different inputs.
- Use functions to solve simple business calculations, such as revenue and average sales.
- Continue with Python data structures and data handling when covered in the course.
