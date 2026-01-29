const menu = () => {
    const hamburgerBtn = document.querySelector("#hamburger-button")
    const mobileMenu = document.querySelector("#mobile-menu")



    const toggleMenu = () => {
       mobileMenu.classList.toggle("hidden")
       mobileMenu.classList.toggle("flex")
    }


    hamburgerBtn.addEventListener('click', toggleMenu)
    mobileMenu.addEventListener('click', toggleMenu )
}

document.addEventListener('DOMContentLoaded', menu)


const toggleBtn = document.querySelector("#themeToggle")
const icon = document.querySelector("#themeIcon")
const html = document.documentElement
const UserTheme = localStorage.getItem("theme")

if (html.classList.contains("dark")) {
    html.classList.add("dark")
    icon.classList.replace("fa-moon", "fa-sun")
}  else  {
    html.classList.remove("dark")
    icon.classList.replace("fa-sun", "fa-moon")
}

toggleBtn.addEventListener("click", () => {
    html.classList.toggle("dark")
    const isDark = html.classList.contains("dark")


   if (isDark) {
    icon.classList.replace("fa-moon", "fa-sun")
    localStorage.setItem("theme", "dark")
   } else { 
    icon.classList.replace("fa-sun", "fa-moon")
    localStorage.setItem("theme", "light")
   }
})


let lgons = document.querySelector("#login")

