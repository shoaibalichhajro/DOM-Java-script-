// getElementById
let button= document.getElementById("mybtn");
console.dir(button);


// getElementsByClassName
let headings= document.getElementsByClassName("heading");
console.dir(headings);
console.log(headings);    // dir vs log ??

// getElementsByTagName
let paragraphs= document.getElementsByTagName("p");
console.log(paragraphs);

// querySelector(claas, id, tag)...in this we can use any selector
let firstElement= document.querySelector(".heading");
console.log(firstElement);

// querySelectorAll(class, id, tag)...Returns a NodeList 
let allElements= document.querySelectorAll(".heading");
console.log(allElements);



// Properties of DOM elements

// tagName...it returns the tag name of the element in uppercase
console.log(firstElement.tagName);
console.log(button.tagName);

// innerText...it returns the text content of the element
let div= document.querySelector("div");
console.log(div);

// innerHTML...it returns the HTML content of the element
console.log(div.innerHTML);


// textContent...it returns the text content of the element even for hidden elements
let h2= document.querySelector("h2");
console.log(h2);

// className...it returns the class name of the element