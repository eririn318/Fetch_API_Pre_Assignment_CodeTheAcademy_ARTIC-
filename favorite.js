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
img.src= `https://www.artic.edu/iiif/2/${artData.image_id}/full/843,/0/default.jpg`

const title = document.createElement("p")
title.textContent = artData.title

const artistTitle = document.createElement("p")
artistTitle.textContent = artData.artist_title

const dateDisplay = document.createElement("p")
dateDisplay.textContent = artData.date_display


div.append(img, title, artistTitle, dateDisplay)
favorite.appendChild(div)

    }catch(error){
    console.error(error.message)
}
// })
//     })
    }

}
favPage()