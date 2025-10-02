const listAnimaux = {
            data:[
                {
                    nom:'Chat',
                    description:'petit animal poilu avec des moustache et qui fait "miaou" (ca veut souvent dire: jai faim...)',
                    picture:'https://static.vecteezy.com/ti/photos-gratuite/t2/39894662-ai-genere-une-mignonne-chat-avec-gros-yeux-detient-une-cadeau-boite-avec-une-arc-dans-le-sien-pattes-gratuit-photo.jpg'
                },
                {
                    nom:'Cheval',
                    description:'grand animal poilu avec des sabots et qui fait "huuuuu" (ca veut souvent dire: jai faim...)',
                    picture:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9xHryQpjhyIuoQo6BeH1EPvv2F8OVRbRPoQ&s'
                },
                {
                    nom:'Peroquet',
                    description:'petit animal à plumes avec un bec et qui fait "coco veut un gato" (ca veut souvent dire: jai faim...)',
                    picture:'https://media.istockphoto.com/id/1019619824/fr/photo/oiseau-main-perroquet-mignon-fond-color%C3%A9-animaux-soleil-beau-doigt-vert-animal-jaune-exotique.jpg?s=1024x1024&w=is&k=20&c=UI9MWDx3zMxJsOeRBhG3rzNQeVcLuq4vTpujtjtsguM='
                }
            ]
        }
        console.log(listAnimaux.data[2].nom)

for (const animal of listAnimaux.data) {
const modeleHTML = document.querySelector("#model");
const cloneHTML = modeleHTML.cloneNode(true);
document.querySelector("section").append(cloneHTML);

cloneHTML.querySelector("h2").innerHTML = animal.nom;
cloneHTML.querySelector("img").src = animal.picture;
cloneHTML.querySelector("p").innerHTML = animal.description;
}


