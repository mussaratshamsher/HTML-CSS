document.addEventListener("DOMContentLoaded", function () {  
    const hamburger = document.getElementById("hamburger") as HTMLButtonElement;  
    const menuList = document.getElementById("menu-list") as HTMLUListElement;  

    hamburger.addEventListener("click", function () {  
        menuList.classList.toggle("hidden"); // Toggle visibility of the menu  
        menuList.classList.toggle("flex"); // Use flex display instead of hidden  
    });  
});


