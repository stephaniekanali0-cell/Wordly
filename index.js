const searchword =()=>{
    const word = document.querySelector('input').value.trim();

    //prevent request if input is empty
    if(word === ''){
        alert('Please enter a word to search');
        return;
    }
fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
.then(response => {
if(!response.ok){
    throw new Error('Word not found');
}
    return response.json();
})
.then(data =>{
    displayWordData(data)
})
  
.catch(error =>console.error(error.message));

}

document .querySelector('button').addEventListener('click', searchword);

//To prevent form submission and page reload
document.querySelector('form').addEventListener('submit', event =>{
    event.preventDefault();
    searchword();
});

//API to extract relevant data
function displayWordData(data){
    data.forEach(function(entry){
        let html = `<div>
        <div>definition: ${entry.meanings[0].definitions[0].definition}</div>
        <div>synonyms: ${entry.meanings[0].definitions[0].synonyms.join(', ')}</div>
        <div>pronunciation: ${entry.phonetic}</div>
        </div>`
const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML += html;
    });
}


