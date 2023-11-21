const xhrMenu = new XMLHttpRequest();
const xhrHero = new XMLHttpRequest();
const xhrFooter = new XMLHttpRequest();
const xhrPostsMenu = new XMLHttpRequest();
const xhrPostsPromoted = new XMLHttpRequest();
const mainMenu = document.getElementById('navigation-load');
const mainHero = document.getElementById('hero-load');
const mainFooter = document.getElementById('footer-load');
const mainPostsMenu = document.getElementById('posts-navigation-load');
const mainPostsPromoted = document.getElementById('posts-promoted');

xhrMenu.onload = function () {
    if (this.status === 200) {
        mainMenu.innerHTML = xhrMenu.responseText;
        console.log('Menu loaded successfully');
    } else {
        console.warn('Error loading menu');
    }
};

xhrHero.onload = function () {
    if (this.status === 200) {
        mainHero.innerHTML = xhrHero.responseText;
        console.log('Hero loaded successfully');
    } else {
        console.warn('Error loading hero');
    }
};

xhrFooter.onload = function () {
    if (this.status === 200) {
        mainFooter.innerHTML = xhrFooter.responseText;
        console.log('Footer loaded successfully');
    } else {
        console.warn('Error loading footer')
    }
}

xhrPostsMenu.onload = function () {
    if (this.status === 200) {
        mainPostsMenu.innerHTML = xhrPostsMenu.responseText;
        console.log('Posts Menu loaded successfully');
    } else {
        console.warn('Error loading posts menu')
    }
}

xhrPostsPromoted.onload = function () {
    if (this.status === 200) {
        mainPostsPromoted.innerHTML = xhrPostsPromoted.responseText;
        console.log('Posts Menu loaded successfully');
    } else {
        console.warn('Error loading posts menu')
    }
}

xhrMenu.open('GET', '../elements/main-navigation.html');
xhrMenu.send();

xhrHero.open('GET', '../elements/main-hero.html');
xhrHero.send();

xhrFooter.open('GET', '../elements/main-footer.html');
xhrFooter.send();

xhrPostsMenu.open('GET', '../elements/posts-navigation.html');
xhrPostsMenu.send();

xhrPostsPromoted.open('GET', '../elements/posts-promoted.html');
xhrPostsPromoted.send();