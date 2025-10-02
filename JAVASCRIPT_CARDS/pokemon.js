const actorsArray = [
        {
            category: 'male',
            name: 'magnus jensen',
            picture: 'https://randomuser.me/api/portraits/men/29.jpg'
        },
        {
            category: 'male',
            name: 'richard bradley',
            picture: 'https://randomuser.me/api/portraits/men/95.jpg'
        },
        {
            category: 'male',
            name: 'eduardo martin',
            picture: 'https://randomuser.me/api/portraits/men/7.jpg'
        },
        {
            category: 'female',
            name: 'norah faure',
            picture: 'https://randomuser.me/api/portraits/women/11.jpg'
        },
        {
            category: 'female',
            name: 'rose clarke',
            picture: 'https://randomuser.me/api/portraits/women/28.jpg'
        },
        {
            category: 'female',
            name: 'adeline mathieu',
            picture: 'https://randomuser.me/api/portraits/women/6.jpg'
        },
        {
            category: 'baby',
            name: 'joe edwards',
            picture: 'https://randomuser.me/api/portraits/lego/5.jpg'
        },
        {
            category: 'baby',
            name: 'bob kelley',
            picture: 'https://randomuser.me/api/portraits/lego/2.jpg'
        },
        {
            category: 'baby',
            name: 'john doe',
            picture: 'https://randomuser.me/api/portraits/lego/1.jpg'
        }
        ];
        // On prend un modele 
        const modeleHTML = document.querySelector("article")
        // mode slomo
        debugger;
        for (const acteur of actorsArray) {
            // 1 création d'un clone
            const cloneHMTL = modeleHTML.cloneNode(true);
            // 2 ajout du clone dans le document
            document.querySelector("section").append(cloneHMTL)
            // 3 customisation
            cloneHMTL.querySelector('img').src= acteur.picture
            cloneHMTL.querySelector('p').innerHTML = acteur.name
            // 3bis customisation des class CSS
            cloneHMTL.classList.add(acteur.category)
        }
        // On tue l'original
        modeleHTML.remove()

// Le cours

        document.querySelector('#btn-female').addEventListener('click', function(){
            // Cache les autres (male + baby) -> ajouter la class .dnone
            for (const elements of document.querySelectorAll('article')) {
                elements.classList.add('dnone')
            }
            // montrer uniquement les actrices -> retirer la class .dnone
            for (const elements of document.querySelectorAll('.female')) {
                elements.classList.remove('dnone')
            } 
        })
        document.querySelector('#btn-male').addEventListener('click', function(){
            // Cache les autres (male + baby) -> ajouter la class .dnone
            for (const elements of document.querySelectorAll('article')) {
                elements.classList.add('dnone')
            }
            // montrer uniquement les actrices -> retirer la class .dnone
            for (const elements of document.querySelectorAll('.male')) {
                elements.classList.remove('dnone')
            } 
        })
        document.querySelector('#btn-baby').addEventListener('click', function(){
            // Cache les autres (male + baby) -> ajouter la class .dnone
            for (const elements of document.querySelectorAll('article')) {
                elements.classList.add('dnone')
            }
            // montrer uniquement les actrices -> retirer la class .dnone
            for (const elements of document.querySelectorAll('.baby')) {
                elements.classList.remove('dnone')
            } 
        })
        document.querySelector('#btn-all').addEventListener('click', function(){
            // montrer uniquement les actrices -> retirer la class .dnone
            for (const elements of document.querySelectorAll('article')) {
                elements.classList.remove('dnone')
            } 
        })