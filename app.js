 //Write a program that makes a character (number or string) in a variable & checks whether the give input is a number, uppercase letter or lowercase letter. (Hint: ASCII codes: A=65, Z=90, a=97, z=122).

 var char = prompt("Enter a character:");
 var asciiCode = char.charCodeAt(0);
 if (asciiCode >= 48 && asciiCode <= 57) 
     {
     document.write("It is a number");
      }
  else if (asciiCode >= 65 && asciiCode <= 90)
     {
     document.write("It is an uppercase letter");
     } 
 else if (asciiCode >= 97 && asciiCode <= 122) 
    {
     document.write("It is a lowercase letter");
     }
  else 
    {
     document.write("It is neither a number nor a letter");
    }

 //Write a program that accept two integers and display the larger. Also show if the two integers are equal.

 var int1 = prompt("Enter the first integer:");
 var int2 = prompt("Enter the second integer:");
 if (int1 > int2)
     {
     document.write("The larger integer is: " + int1);
     } 
 else if (int2 > int1)
     {
     document.write("The larger integer is: " + int2);
     }
  else 
    {
     document.write("Both integers are equal.");
     }

//Write a program that takes input a number from user & state whether the number is positive, negative or zero.

var number = prompt("Enter a number:");
 if (number > 0)
     {
     document.write("The number is positive.");
     } 
 else if (number < 0)  
    {
     document.write("The number is negative.");
     } 
 else
     {
     document.write("The number is zero.");
     }
// //Write a program that takes a character (i.e. string of length 1) and returns true if it is a vowel, false otherwise.

var char = prompt("Enter a character:");
 var vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
 if (vowels.includes(char)) 
    {
     document.write("true");
     }
  else 
    {
     document.write("false");
    }

//Write a program that
//a. Store correct password in a JS variable.
//b. Ask user to enter his/her password
//c. Validate the two passwords:
//i. Check if user has entered password. If not, then give message “ Please enter your password”
//ii. Check if both passwords are same. If they are same, show message “Correct! The password you entered matches the original password”.

var correctPassword = "12969";
 var userPassword = prompt("Enter your password:");
 if (userPassword == '') 
    {
     document.write("Please enter your password");
     }
  else if (userPassword === correctPassword) 
      {
     document.write("Correct! The password you entered matches the original password");
     } 
 else
     {
     document.write("Incorrect Password");
     }

//This if/else statement does not work. Try to fix it.

var greeting = prompt("Enter Time:");
var hour = 13;
if (hour < 18) 
    {
    greeting = "Good Day";
    document.write(greeting);
     }
 else 
    {
    greeting = "Good Evening";
    document.write(greeting);
    }

//Write a program that takes time as an input from user in 24 hours clock format like: 1900 = 7pm. Implement the following case using if, else & else if statements

 var time = prompt("Enter time in 24-hour format (e.g: 1900 for 7pm):");
if (time >= 0 && time < 1200)
     {
    document.write("Good Morning");
     }
else if (time >= 1200 && time < 1700) 
    {
    document.write("Good Afternoon");
     }
else if (time >= 1700 && time < 2100)
     {
    document.write("Good Evening");
     }
else if (time >= 2100 && time <= 2359) 
    {
    document.write("Good Night");
    }


   //------------------------------THE END-----------------------------//