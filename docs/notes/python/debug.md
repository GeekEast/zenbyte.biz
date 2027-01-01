---
date: '2024-04-02'
lang: en-US
tags: ["Python","Tools"]
description: "Inspect local variables and pause execution while debugging."
---

# Debug


### locals()

- print local variables within a function

```python

def nthPrime(n):
    found = 0
    guess = 0
    while (found <= n):
        print(locals()) ### <--- THIS is our well-placed print statement!
        input()         
        guess += 1
        if (isPrime(guess)):
            found + 1
    return guess
print(nthPrime(5))
```

### input()

- hand the code somewhere
- continue after you enter anything

```python
def nthPrime(n):
    found = 0
    guess = 0
    while (found <= n):
        print(locals())
        input()         ### <--- THIS pauses until we hit Enter. Sweet!
        guess += 1
        if (isPrime(guess)):
            found + 1
    return guess
```