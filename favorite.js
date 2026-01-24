const favorite = document.getElementById("favorite")
// const favList = document.querySelectorAll(".favList")



async function favPage() {
    let fav = JSON.parse(localStorage.getItem("favoriteKey") || "[]") //get data from storage/Reads the string stored in the browser under "favoriteKey"./Converts the string back into a JavaScript object/array.
    if(fav.length === 0) {
        favorite.textContent = "No Favorite yet ❤️";
        return;
    }
  
//     favList.forEach(art => {

//   art.addEventListener("click", async ()=>{

    // const id = dataset.id //dataset is from html data-id
    //fetch API
   
    for (let id of fav){
        try{
    const res = await fetch(`https://api.artic.edu/api/v1/artworks/${id}`)
    if (!res.ok) throw new Error("Failed fetching")
    
    const data = await res.json()
    console.log(data)
    const artData = data.data


         
//create Element
const div = document.createElement("div")

const img = document.createElement("img")

img.src= artData.image_id ? `https://www.artic.edu/iiif/2/${artData.image_id}/full/843,/0/default.jpg` : "./images/no-image-icon-23485.png"
img.className = "image"

const div2 = document.createElement("div")
div2.className="div2"
const title = document.createElement("p")
title.innerHTML = `<span class="bold">Title: </span> ${artData.title}`

const artistTitle = document.createElement("p")
const artist = artData.artist_title ? artData.artist_title : "N/A"

artistTitle.innerHTML = `<span class="bold">Artist: </span> ${artist}`
const dateDisplay = document.createElement("p")
dateDisplay.innerHTML = `<span class="bold">Date: </span> ${artData.date_display}`
const deleteBtn = document.createElement("button")
deleteBtn.textContent = "Delete"

div.append(img)
div2.append(title, artistTitle, dateDisplay,deleteBtn)
favorite.appendChild(div)
favorite.appendChild(div2)

//when button is clicked, delete item
deleteBtn.addEventListener("click", ()=>{
    let fav = JSON.parse(localStorage.getItem("favoriteKey" || "[]"))//get item from storage

    fav = fav.filter(item => item !== id)

    localStorage.setItem("favoriteKey", JSON.stringify(fav))
    div.remove()
    div2.remove()

    
})

    }catch(error){
    console.error(error.message)
}
// })
//     })
    }

}
favPage()