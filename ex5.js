function countWords(text) {
   
    text = text.trim();

   
    if (text === "") {
        return 0;
    }


    let words = text.split(/\s+/);

    return words.length;
}
console.log(countWords("hello world this is me"));