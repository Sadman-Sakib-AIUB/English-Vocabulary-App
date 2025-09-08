const createElement = (arr) => {
    const createElement = arr.map(el => `<span class="btn">${el}</span>`)
    joinedEL = createElement.join(" ");
    return joinedEL;
}


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
    if (status == true){
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('word-container').classList.add('hidden');
    }
    else{
        document.getElementById('word-container').classList.remove('hidden');
        document.getElementById('spinner').classList.add('hidden');
    }
}


const loadLessons = () => {
    const url =  'https://openapi.programming-hero.com/api/levels/all';

    fetch(url)
    .then(res => res.json())
    .then(jsondata => displayLessons(jsondata.data))
}

const removeActive=()=>{
    const lessonButtons = document.querySelectorAll(".lesson-btn");
    lessonButtons.forEach(btn =>btn.classList.remove('active'));
}

const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    
    fetch(url)
    .then(res => res.json())
    .then(jsondata => {

        removeActive(); //remove all active class
        const clickedBtn = document.getElementById(`lesson-btn-${id}`);
        // console.log(clickedBtn);
        clickedBtn.classList.add('active'); //add active class
        displayLevelWord(jsondata.data)
    })
}

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    // console.log(url);

    const response = await fetch(url);
    const details = await response.json();
    displayWordDetais(details.data);

}

const displayWordDetais = (word) => {

    const detailsBox = document.getElementById('details-container');
    detailsBox.innerHTML=`<div >
      <h2 class=" text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
    </div>
    <div >
      <h2 class=" font-bold">Meaning</h2>
      <p>${word.meaning}</p>
    </div>
    <div >
      <h2 class=" font-bold">Example</h2>
      <p>${word.sentence}</p>
    </div>
    <div >
      <h2 class=" font-bold">Synonyms</h2>
      <div>${createElement(word.synonyms)}</div>
    </div>`;
    document.getElementById('word_modal').showModal();
}

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerText='';


    if(words.length == 0){
        wordContainer.innerHTML=`
        <div class=" bg-white rounded-lg text-center font-bangla col-span-full space-y-5 py-10">
            <img class="mx-auto" src="./assets/alert-error.png">
            <p class="text-sm text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="text-4xl font-bold text-black" >নেক্সট Lesson এ যান</h1>
        </div>
        `;
        manageSpinner(false);
        return;
    }


    words.forEach(word=>{
        const wordCard = document.createElement('div');
        wordCard.innerHTML=`
        <div class=" word-card bg-white rounded-lg shadow-sm text-center py-10 px-5 ">
            <h2 class=" text-lg font-bold mb-5">${word.word ? word.word : "শব্দ পাওয়া যায় নি"}</h2>
            <p class=" text-sm mb-5">Meaning /Pronounciation</p>

            <div class="text-lg font-bangla font-bold mb-5 ">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারন পাওয়া যায় নি"}"</div>

            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `

        wordContainer.appendChild(wordCard);

        manageSpinner(false);
    })
}

const displayLessons = (lessons) => {
    // 1. get the container and then empty it
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerText='';
    // 2. get every lesson one by one

    lessons.forEach(lesson => {
        // 3. create element to show the lesson
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML=`
        <button id="lesson-btn-${lesson.level_no}" onclick='loadLevelWord(${lesson.level_no})' class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        `
        // 4. append the element to the container
        levelContainer.append(btnDiv);

    })
}

loadLessons()


document.getElementById('btn-search').addEventListener('click',()=>{
    removeActive();
    const input = document.getElementById('input-search');
    const searchValue = input.value.trim().toLowerCase();
    // console.log(searchValue);

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(data => {
        const allwords = data.data;

        const filteredWord = allwords.filter(word => word.word.toLowerCase().includes(searchValue))

        displayLevelWord(filteredWord);
        // console.log(filteredWord);
    })
})