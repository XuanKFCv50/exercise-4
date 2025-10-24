# Exercise #4: Mood Board
10 points

**DUE: Friday, Oct 31 by 5:00pm**

### Instructions
![A Screenshot of Pinterest.com from 2010](pinterest_2010.jpg)
For this exercise, we'll put together all the techniques we covered this week to
make an interactive web page to build a collection of images related to a
theme—a [mood board](https://en.wikipedia.org/wiki/Mood_board).

Update `index.html` so that users start with an empty board and a prompt to 
enter a search query. Update `mood.js` to use an image search API to fetch 
images matching that  query and present them to the user. Using the same API 
or a different one, fetch additional suggested search terms based on the 
user's submission. Let users select images from the result set to be placed on 
their board (by adding them to the DOM). Keep those images on the board and 
allow users to keep running searches and adding more images.

You will need to find suitable APIs to use and create your own credentials. 
Save your API keys and any other required account information in a file called 
`apikey.js`. You'll notice that `apikey.js` is in the `.gitignore` file; 
**please do not check API keys into GitHub**.Even if it's not found by bots 
run by malicious users, it will likely be found by Microsoft's own bots and 
deactivated, breaking your code.

Use your browser's developer tools to examine the response you get back from the
API and figure out which fields you want to use.
In your search results you'll also find a list of related search terms. Display
those to the user and make them clickable, such that clicking them runs a new
search with the suggested term as the query.
Don't worry about saving mood boards once they've been created. For this week we
will embrace ephemerality.

Remember to include in your submission any classmates you collaborated with and
any materials you consulted.

### Rubric
- Use `XMLHTTPRequest` to make an AJAX requests to an image search API (1 point)
- Use `XMLHTTPRequest` to make an AJAX requests to a suggested searches API  (1 point)
- Put your api credentials in `apikey.js`. Do not check them into GitHub, but *do* paste them into your submission on Canvas (1 point)
- Running a search clears previous search results (1 point)
- Use the DOM API to display image results to the user (2 points)
- Use the DOM API to display related concept results to the user (1 point)
- Clicking on a result image adds it to the user's mood board (2 points)
- Clicking on a related concept runs a new search for that concept (1 point)
