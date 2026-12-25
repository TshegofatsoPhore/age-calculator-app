# Frontend Mentor - Age calculator app solution

This is a solution to the [Age calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- View an age in years, months, and days after submitting a valid date through the form
- Receive validation errors if:
  - Any field is empty when the form is submitted
  - The day number is not between 1-31
  - The month number is not between 1-12
  - The year is in the future
  - The date is invalid e.g. 31/04/1991 (there are 30 days in April)
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: See the age numbers animate to their final number when the form is submitted

### Screenshot

![](./screenshots/'Screenshot 2026-12-25 195342'.jpg)
(./screenshots/'Screenshot 2026-12-25 195410'.jpg)
(./screenshots/'Screenshot 2026-12-25 195425'.jpg)


### Links

- Solution URL: [Frontend Mentor Solution](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q)
- Live Site URL: [GitHub Pages](https://tshegofatsophore.github.io/age-calculator-app/)


## My process

- I first worked on the HTML file built the form, headings, paragraphs, inputs and the button.
- I then went to work on the result section as well added all the content.
- Began working on CSS to style and organize/structure the page according to the design images.
- For some time I was going back and forth between HTML and CSS to make tweaks and changes.
- For certain things I'm not familiar with I use google and AI for help and to learn.
- When I finally had the design, I began working on JavaScript.
- Created variables for all the elements I needed from HTML, then the event listeners for the form submission and clear button.
- Do test if there issues try and figure it out, moved to all the other functions. 
- Whenever I struggle I google or ask AI to explain in plain English how to approach the issue, unless it's something I'm unfamiliar with e.g. "e.preventDefault();"


### Built with

- Semantic HTML5 markup (main, ARIA live)
- CSS custom properties, Flexbox, hover, active and focus, hidden
- Vanilla JS, DOM Manipulation, form validation, New Date() function


### What I learned

I learned how to get today's date & time on JavaScript and how to get access to the values. I also learnt how to calculate for months that have 30 days or less and how to get last months total days.

see below:

```js
const today = new Date();
today.getFullYear()
ageDay += new Date(todayYear, todayMonth, 0).getDate();
```

### Continued development

Use this section to outline areas that you want to continue focusing on in future projects. These could be concepts you're still not completely comfortable with or techniques you found useful that you want to refine and perfect.


### AI Collaboration

- What tools did you use? (DeepSeek, Gemini, GitHub Copilot)
- How did you use them? (debugging, brainstorming solutions, explanation of concepts)


## Author

- Frontend Mentor - [@TshegofatsoPhore](https://www.frontendmentor.io/profile/TshegofatsoPhore)
- GitHub - [@TshegofatsoPhore](https://github.com/TshegofatsoPhore)
