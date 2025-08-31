
from random import *


name =  input("What's your name?") 
print(f'Hi {name}, nice to meet you')
guess = input("I'm thinking of a number between 1 & 100... Take a guess!")
guess = int(guess)
maximum_guesses = 8

# need to randomize after each game b
answer = randint(1,100)


while maximum_guesses > 0:
    maximum_guesses -= 1;
    if guess == answer:
        print("THAT'S CORRECT, YOU WIN!")
        break

    elif guess < 1 or guess > 100:
        print("Your guess is out of the range")
        guess = input(f'Try Again..You have {maximum_guesses} tries left!')
        guess = int(guess)
        continue

    elif guess > answer:
        print("Wrong, guess lower!")
        guess = input(f'Try Again..You have {maximum_guesses} tries left!')
        guess = int(guess)
        continue

    elif guess < answer:
        print("Wrong, guess higher!")
        guess = input(f'Try Again..You have {maximum_guesses} tries left!')
        guess = int(guess)
        continue

else:
        print(f"GAME OVER! YOU LOSE!... THE ANSWER WAS {answer}")

    

