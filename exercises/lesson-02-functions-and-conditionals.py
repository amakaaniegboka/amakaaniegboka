"""Practice exercises: Python functions and conditional statements.

These examples reinforce concepts documented in notes/lesson-02-functions-and-conditionals.md.
Run this file with Python 3.
"""


def greeting(name):
    """Print a short welcome message."""
    print("Welcome, " + name + "!")
    print("You are part of the team!")


def area_triangle(base, height):
    """Return the area of a triangle."""
    return base * height / 2


def get_seconds(hours, minutes, seconds):
    """Convert hours, minutes and seconds into total seconds."""
    return (hours * 3600) + (minutes * 60) + seconds


def factorial(n):
    """Return the factorial of a non-negative integer."""
    result = 1
    for i in range(int(n)):
        result *= i + 1
    return result


def is_even(number):
    """Return True when number is even, otherwise False."""
    return number % 2 == 0


def validate_username(username):
    """Check whether a username contains 8 to 15 characters."""
    if len(username) < 8:
        return "Username is too short"
    elif len(username) > 15:
        return "Username is too long"
    else:
        return "Username length is valid"


if __name__ == "__main__":
    greeting("Python learner")
    print("Triangle area:", area_triangle(5, 4))
    print("Total seconds:", get_seconds(16, 45, 20))
    print("Factorial of 5:", factorial(5))
    print("Is 10 even?", is_even(10))
    print("Username check:", validate_username("data_learner"))
