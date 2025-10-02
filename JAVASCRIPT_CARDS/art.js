const photosArray = [
  {
    name: "Red Bench",
    imgUrl: "images/pic-bench.png",
    bestSeller: true,
    price: "$133.89",
  },
  {
    name: "Egg Ballon",
    imgUrl: "images/pic-egg.png",
    bestSeller: false,
    price: "$43.89",
  },
  {
    name: "Apple",
    imgUrl: "images/pic-apple.png",
    bestSeller: false,
    price: "$23.89",
  },
  {
    name: "Window",
    imgUrl: "images/pic-window.png",
    bestSeller: false,
    price: "$13.89",
  },
  {
    name: "Man",
    imgUrl: "images/pic-man.png",
    bestSeller: false,
    price: "$233.89",
  },
  {
    name: "Architecture",
    imgUrl: "images/pic-archi.png",
    bestSeller: true,
    price: "$173.89",
  },
  {
    name: "Pool",
    imgUrl: "images/pic-pool.png",
    bestSeller: false,
    price: "$93.89",
  },
  {
    name: "Stand",
    imgUrl: "images/pic-stand.png",
    bestSeller: true,
    price: "$333.89",
  },
  {
    name: "Book",
    imgUrl: "images/pic-book.png",
    bestSeller: false,
    price: "$53.89",
  },
  {
    name: "Hotel",
    imgUrl: "images/pic-hotel.png",
    bestSeller: false,
    price: "$63.89",
  },
  {
    name: "Chair",
    imgUrl: "images/pic-chair.png",
    bestSeller: false,
    price: "$65.89",
  },
  {
    name: "Ocean",
    imgUrl: "images/pic-ocean.png",
    bestSeller: false,
    price: "$933.89",
  },
  {
    name: "Plain",
    imgUrl: "images/pic-plain.png",
    bestSeller: false,
    price: "$78.89",
  },
  {
    name: "Boat",
    imgUrl: "images/pic-boat.png",
    bestSeller: false,
    price: "$999.99",
  },
  {
    name: "Window",
    imgUrl: "images/pic-window-2.png",
    bestSeller: false,
    price: "$3.89",
  },
  {
    name: "Yellow",
    imgUrl: "images/pic-yellow.png",
    bestSeller: false,
    price: "$1.89",
  },
];
const commentsArray = [
  {
    user: "friend1",
    message: "Awesome !",
  },
  {
    user: "friend2",
    message: "Amazing ! I can’t wait to buy one !",
  },
  {
    user: "friend3",
    message: "Wow! so Inspiring ! like my front end teacher !",
  },
];

/* Mon code */

const modeleHTML = document.querySelector('article')

for (const photo of photosArray) {
    // 1 - Créer un clone
    const cloneHTML = modeleHTML.cloneNode(true)
    // 2 - Ajouter le clone à sa place
    document.querySelector('section').append(cloneHTML)
    // 3 - pimp my clone
    cloneHTML.querySelector('.pictureTitle').innerHTML = photo.name
    cloneHTML.querySelector('.picturePrice').innerHTML = photo.price
    cloneHTML.querySelector('img').src= photo.imgUrl
    // 4 Bonus compliqué du "best seller"
    //if(photo.bestSeller == false){
    if(!photo.bestSeller){
        cloneHTML.querySelector('.pictureSeller').remove()
        cloneHTML.classList.remove("bestSeller")
    }
}

// Suppression
modeleHTML.remove()


/*  Filtrage */
document.querySelector('#bestButton').addEventListener('click', function(){
  // Selection tous mes <article>
  for (const articleHTML of document.querySelectorAll('section#picSection article')) {
    // si l'article contient un class .bestSeller
    if(articleHTML.classList.contains('bestSeller')){
        // je l'affiche
        articleHTML.style.display="block"
      }else{  // sinon je le cache
        articleHTML.style.display="none"
    }
  }
})
document.querySelector('#allButton').addEventListener('click', function(){
  // Montrer tous les articles
  for (const articleHTML of document.querySelectorAll('section#picSection article')) {
    articleHTML.style.display='block'
  }
})

/* Partie commentaires */

const modeleComHTML = document.querySelector('#comSection article')

for (const com of commentsArray) {
    // 1 - Créer un clone
    const cloneHTML = modeleComHTML.cloneNode(true)
    // 2 - Ajouter le clone à sa place
    document.querySelector('#comSection').append(cloneHTML)
    // 3 - pimp my clone
    cloneHTML.querySelector('p').innerHTML = com.message
    cloneHTML.querySelector('Img').src= "images/" +com.user + ".png"
}

modeleComHTML.remove();


//refreshComs(commentsArray)

/* Appel fetch API */
fetch('https://simple-comments-api.onrender.com/comments')
  .then(res=>res.json())
  .then(data=>refreshComs(data))
  .catch(err=> console.log(err))



  //////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////

 
        // 1 - capture de la soumission du formulaire 
        document.querySelector('form').addEventListener('submit', function(event){
            event.preventDefault(); // on empèche la redirection vers la page d'action
            
            // 2 - récupération des inputs
            const lienValue = document.querySelector('#postComment').value
            // const passValue = document.querySelector('#pass').value
            // console.log(lienValue, descValue, passValue)
            // console.log(passValue.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/))        
            
            // 3 - Envoyer les info des input à l'API / Backend
            // Je créer ma lettre avec les champs que le serveur me demande
            const bodyData = {
                user: 'Philippe :-)',
                message: lienValue
            }
            // Je créer l'enveloppe avec le destinataire, la méthode et 
            // Je choisi quelle lettre mettre dans l'enveloppe
            fetch('https://simple-comments-api.onrender.com/comments', {
                method:'POST',
                body: JSON.stringify(bodyData)
            })  .then(res => res.json())
                .then(data => console.log(data))
                .catch(err=> console.error(err))
        })
  



