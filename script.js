
// let currentPage = 1
// let searchText = ""
// let totalPages = 0
// let total = 0

// async function getAll(page=1){//page=1 is default page, if you define getAll(currentPage), page will be 1
//     try{
//     const getAllInfo = document.getElementById("get-all")

//     let url

//     if(searchText !== "") {
//         url = `https://api.artic.edu/api/v1/artworks/search?q=${searchText}&fields=id,image_id,title,date_display,artist_title&page=${page}&limit=10`
//         // url=`https://api.artic.edu/api/v1/artworks/search?q=${searchText}&fields=id,title,image_id,artist_title,date_display`

//     }else{
//         url =`https://api.artic.edu/api/v1/artworks?page=${page}&limit=10`
//     }
    
//     const res = await fetch(url)
//     if(!res.ok) {
//         throw new Error ("Failed fetching")
//     }
//     const data = await res.json()
//     console.log(data)



//     getAllInfo.innerHTML = "" //delete previous list
   
//     // To display data
//     // const p = document.createElement("p") //create p inside div
//     // p.textContent = `${ data.data[0].image_id} ${data.data[0].api_link}`//contents inside p
//     // p.textContent = `${data.data[0].id} ${data.data[0].api_link}`//contents inside p
//     // getAllInfo.appendChild(p)// put p (created contents)  inside div

//     data.data.forEach(item =>{
//     const identifier = item.image_id
//     const imgUrl = identifier? `https://www.artic.edu/iiif/2/${identifier}/full/250,/0/default.jpg`: "./images/no-image-icon-23485.png"
//     // if (!identifier) return 

    

//     // console.log(identifier)
//     // const url = `https://www.artic.edu/iiif/2/${identifier}/full/250,/0/default.jpg`
//     // const img = document.createElement("img")
//     // img.src = url
//     console.log(imgUrl)
//     // getAllInfo.appendChild(img)
//     const info = document.createElement("div")  
//     info.className= "info"    
//     const img = document.createElement("img")
//     const h3 = document.createElement("h3")    
//     const p = document.createElement("p")
//     const btn = document.createElement("button")
//     img.src = imgUrl
//     img.title="Click to view details"
//     img.style="cursor:pointer;"
//     // console.log(url)
//     img.addEventListener("click", ()=>{
//         window.location.href = `art.html?id=${item.id}`
//     })

//     // const favButton = document.querySelectorAll(".favButton")
//     // btn.class=favButton
    
    
//     btn.textContent = "❤️"
//     btn.addEventListener("click", (e)=>{
//         e.stopPropagation()
//         //save id to local storage
//         const id = item.id.toString()
//         btn.dataset.id= id
//         let fav = JSON.parse(localStorage.getItem("favoriteKey") || "[]") //get data from storage/Reads the string stored in the browser under "favoriteKey"./Converts the string back into a JavaScript object/array.
//         if(!fav.includes(id)){
//             fav.push(id)
//             localStorage.setItem('favoriteKey', JSON.stringify(fav)) //save data in storage JSON to string/Converts your JS array/object into a string./Saves it in the browser under "favoriteKey".**local storage take only string**
//             alert("Added to favorite ❤️")
//         }else{
//             alert("Already in Favorite ❤️")
//         }
//         window.location.href = "favorite.html"

//         // window.location.href = `favorite.html?id=${item.id}`
//     })


//     h3.textContent = `${item.title} , ${item.date_display}`
//     h3.className = "h3"
//     p.textContent = item.artist_title
//     p.className = "p"


    
//     // <button class="favButton" data-id ="art.id">❤️</button> 


//     info.append(img, h3, p, btn)
//     getAllInfo.appendChild(info)
    
//     })

//     totalPages = data.pagination?.total_pages || 13049
//     total = data.pagination?.total || 13049

//     const pages = document.getElementById("page")
//     pages.textContent = `Page ${currentPage} of ${totalPages} (${total} result)`


// }catch(error){
//     console.error(error.message)
// }
// }

// const searchInput = document.getElementById("searchInput")

// searchInput.addEventListener("input", ()=>{
//     searchText = searchInput.value.trim()
//     currentPage = 1
//     getAll(currentPage)

// })


// const backBtn = document.getElementById("backBtn")
// const nextBtn = document.getElementById("nextBtn")
// // const page = document.getElementById("page")


// backBtn.addEventListener("click", ()=>{
//     if(currentPage > 1) currentPage --
//     // console.log(`Page ${currentPage} of 13049`)
//     // // page.innerHTML = ""
//     // const p = document.createElement("p")
//     // page.textContent = `Page ${currentPage} of 13049`
//     // page.appendChild(p)
// //    page.textContent = `Page ${currentPage} of ${data.pagination.total_pages} (${data.pagination.total} result)`
//     getAll(currentPage)
// }
// )

// nextBtn.addEventListener("click", ()=>{
//     if(currentPage <  totalPages)
//         currentPage++
//     // console.log(`Page ${currentPage} of 13049`) 
//     // //  page.innerHTML = ""
//     // const p = document.createElement("p")
//     // page.textContent = `Page ${currentPage} of 13049`
//     // page.appendChild(p)
//     // page.textContent = `Page ${currentPage} of ${data.pagination.total_pages} (${pagination.total} result)`
//     getAll(currentPage)
// })

// console.log(currentPage)
// getAll(currentPage)

// //get url (https://api.artic.edu/api/v1/artworks/28560) and browser

// // To get data of this page -> copy&paste this in console 
// // fetch("https://api.artic.edu/api/v1/artworks/28560")
// //   .then(res => res.json())
// //   .then(d => console.log(JSON.stringify(d, null, 2)));

// // To get keys--> copy&paste this in console 
// // fetch("https://api.artic.edu/api/v1/artworks/28560")
// //   .then(res => res.json())
// //   .then(d => {
// //     console.log(Object.keys(d.data));
// //   });


let currentPage = 1
let searchText = ""
let totalPages = 0
let total = 0

async function getAll(page=1){//page=1 is default page, if you define getAll(currentPage), page will be 1
    try{
    const getAllInfo = document.getElementById("get-all")

    let url

    if(searchText !== "") {
        url = `https://api.artic.edu/api/v1/artworks/search?q=${searchText}&fields=id,image_id,title,date_display,artist_title&page=${page}&limit=10`
        // url=`https://api.artic.edu/api/v1/artworks/search?q=${searchText}&fields=id,title,image_id,artist_title,date_display`

    }else{
        url =`https://api.artic.edu/api/v1/artworks?page=${page}&limit=10`
    }
    
    const res = await fetch(url)
    if(!res.ok) {
        throw new Error ("Failed fetching")
    }
    const data = await res.json()
    console.log(data)



    getAllInfo.innerHTML = "" //delete previous list
   
    // To display data
    // const p = document.createElement("p") //create p inside div
    // p.textContent = `${ data.data[0].image_id} ${data.data[0].api_link}`//contents inside p
    // p.textContent = `${data.data[0].id} ${data.data[0].api_link}`//contents inside p
    // getAllInfo.appendChild(p)// put p (created contents)  inside div

    data.data.forEach(item =>{
    const identifier = item.image_id
    const imgUrl = identifier? `https://www.artic.edu/iiif/2/${identifier}/full/250,/0/default.jpg`: "./images/no-image-icon-23485.png"
    // if (!identifier) return 

    

    // console.log(identifier)
    // const url = `https://www.artic.edu/iiif/2/${identifier}/full/250,/0/default.jpg`
    // const img = document.createElement("img")
    // img.src = url
    console.log(imgUrl)
    // getAllInfo.appendChild(img)
    const info = document.createElement("div")  
    info.className= "info"    
    const img = document.createElement("img")
    const h3 = document.createElement("h3") 
    const like = document.createElement("div") 
    like.className = "like"  
    const p = document.createElement("p")
    const btn = document.createElement("button")
    img.src = imgUrl
    img.title="Click to view details"
    img.style="cursor:pointer;"
    // console.log(url)
    img.addEventListener("click", ()=>{
        window.location.href = `art.html?id=${item.id}`
    })

    // const favButton = document.querySelectorAll(".favButton")
    // btn.class=favButton
    
    //when button is clicked save id to storage
    btn.addEventListener("click", (e)=>{
        e.stopPropagation()
        //save id to local storage
        const id = item.id.toString()
        btn.dataset.id= id
     
    //get data from storage 
    let fav;
    try {
        const stored = localStorage.getItem("favoriteKey");
        fav = stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.warn("Invalid JSON in localStorage, resetting to empty array.", e);
        fav = [];
    }


        // let fav = JSON.parse(localStorage.getItem("favoriteKey") || "[]") //get data from storage/Reads the string stored in the browser under "favoriteKey"./Converts the string back into a JavaScript object/array.
        if(!fav.includes(id)){
            fav.push(id)
            localStorage.setItem('favoriteKey', JSON.stringify(fav)) //save data in storage JSON to string/Converts your JS array/object into a string./Saves it in the browser under "favoriteKey".**local storage take only string**
            alert("Added to favorite ❤️")
        }else{
            alert("Already in Favorite ❤️")
        }
        window.location.href = "favorite.html"

        // window.location.href = `favorite.html?id=${item.id}`
    })


    h3.textContent = `${item.title} , ${item.date_display}`
    h3.className = "h3"
    const artistTitle = item.artist_title ? item.artist_title : "N/A"
    p.textContent = `Artist: ${artistTitle}`
    p.className = "p"
    btn.textContent = "❤️"
    btn.className = "btn"
    

    // <button class="favButton" data-id ="art.id">❤️</button> 

    info.append(img, h3,p, btn)
    getAllInfo.appendChild(info)

    
    })

    totalPages = data.pagination?.total_pages || 13049
    total = data.pagination?.total || 13049

    const pages = document.getElementById("page")
    pages.textContent = `Page ${currentPage} of ${totalPages} (${total} result)`


}catch(error){
    console.error(error.message)
}
}

// search bar
const searchInput = document.getElementById("searchInput")

searchInput.addEventListener("input", ()=>{
    searchText = searchInput.value.trim()
    currentPage = 1
    getAll(currentPage)

})

// next and back button
const backBtn = document.getElementById("backBtn")
const nextBtn = document.getElementById("nextBtn")
// const page = document.getElementById("page")


backBtn.addEventListener("click", ()=>{
    if(currentPage > 1) currentPage --
    // console.log(`Page ${currentPage} of 13049`)
    // // page.innerHTML = ""
    // const p = document.createElement("p")
    // page.textContent = `Page ${currentPage} of 13049`
    // page.appendChild(p)
//    page.textContent = `Page ${currentPage} of ${data.pagination.total_pages} (${data.pagination.total} result)`
    getAll(currentPage)
}
)

nextBtn.addEventListener("click", ()=>{
    if(currentPage <  totalPages)
        currentPage++
    // console.log(`Page ${currentPage} of 13049`) 
    // //  page.innerHTML = ""
    // const p = document.createElement("p")
    // page.textContent = `Page ${currentPage} of 13049`
    // page.appendChild(p)
    // page.textContent = `Page ${currentPage} of ${data.pagination.total_pages} (${pagination.total} result)`
    getAll(currentPage)
})

console.log(currentPage)
getAll(currentPage)

//get url (https://api.artic.edu/api/v1/artworks/28560) and browser

// To get data of this page -> copy&paste this in console 
// fetch("https://api.artic.edu/api/v1/artworks/28560")
//   .then(res => res.json())
//   .then(d => console.log(JSON.stringify(d, null, 2)));

// To get keys--> copy&paste this in console 
// fetch("https://api.artic.edu/api/v1/artworks/28560")
//   .then(res => res.json())
//   .then(d => {
//     console.log(Object.keys(d.data));
//   });