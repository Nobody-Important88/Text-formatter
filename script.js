let values = [];

function upper() {
    const input = document.getElementById('bookList');
    const value = input.value.toUpperCase();
    console.log(value);

    if (value !== "") {
        document.getElementById('stuf').innerHTML = value
    }
}
function lower() {
    const input = document.getElementById('bookList');
    const value = input.value.toLowerCase();
    console.log(value);

    if (value !== "") {
        document.getElementById('stuf').innerHTML = value
    }
}



function capped() {
    const input = document.getElementById('bookList');
    console.log(input.value)
    let cappedword= input.value.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    let final = cappedword.join(" ")
    if (final !== "") {
        document.getElementById('stuf').innerHTML = final
    }
}

function removeSpace() {
    const input = document.getElementById('bookList');
    const value = input.value.trim();
console.log(values.length)
    if (value !== "") {
        document.getElementById('stuf').innerHTML = value
    }
    

}

function replaceWord(){
    const input = document.getElementById('bookList');
    let word1 = prompt("Enter a word to replace");
    let word2 = prompt("Enter a new word ");
    const value = input.value.replace(word1, word2);

    if (value !== "") {
        document.getElementById('stuf').innerHTML = value
    }
    
}

function CountWords(){
    const values2 = document.getElementById('stuf').innerHTML.trim();
    if (values2 !== "") {
        const CharCount = values2.length
        document.getElementById('stuf').innerHTML = values2;
        document.getElementById('characount').innerHTML = `
        <div class="wordddd">The Amount of characters is: ${CharCount}</div>
        `;


}}


