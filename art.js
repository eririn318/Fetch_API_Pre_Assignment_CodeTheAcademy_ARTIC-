async function artDetail(){
    const params = new URLSearchParams(window.location.search);
    const artId = params.get("id");
    console.log(artId)
    try{
        const artDetail = document.getElementById("art-detail") 
        const res = await fetch(`https://api.artic.edu/api/v1/artworks/${artId}`);
        if(!res.ok) {
            throw new Error("Failed fetching")
        }
        const data = await res.json()
        console.log(data)
       


        const art = document.createElement("div")
        const img = document.createElement("img")
        img.className = "image"
        const divLeft = document.createElement("div")
        divLeft.className = "divLeft"
        const h1 = document.createElement("h1")
        const p = document.createElement("p")
        const p1 = document.createElement("p")  
        const p2 = document.createElement("p")
        const p3 = document.createElement("p")
        const p4 = document.createElement("p")
        const p5 = document.createElement("p")
        const p6 = document.createElement("p")
        const p7 = document.createElement("p")
        const p8 = document.createElement("p")
        const p9 = document.createElement("p")
        const p10 = document.createElement("p")
        const p11 = document.createElement("p")


        const artWorks = data.data
        const identifier = artWorks.image_id
        const imgUrl = identifier ? `https://www.artic.edu/iiif/2/${identifier}/full/843,/0/default.jpg` : "./images/no-image-icon-23485.png"

        img.src = imgUrl
        h1.textContent = artWorks.title
        p1.textContent = artWorks.artist_title
        p2.textContent = artWorks.date_display
        p3.textContent = artWorks.description
        p4.innerHTML = `<span class="bold">Artist: </span>${artWorks.artist_title}`
        p5.innerHTML = `<span class="bold">Title: </span> ${artWorks.title}`
        p6.innerHTML = `<span class="bold">Date:</span> ${artWorks.date_display}`
        p7.innerHTML = `<span class="bold">Medium: </span>${artWorks.medium_display}`
        p8.innerHTML = `<span class="bold">Dimension: </span>${artWorks.dimensions}`
        p9.innerHTML = `<span class="bold">Credit line: </span>${artWorks.credit_line}`
        // p10.textContent = `Reference Number: ${artWorks.}`
        // p11.textContent = `Copyright: ${artWorks.}`




        art.append(img)
        divLeft.append(h1,p,p2,p3,p4,p5,p6,p7,p8,p9)
        artDetail.appendChild(art)
        artDetail.appendChild(divLeft)

    }catch(error){
        console.error(error.message)
    }
}
artDetail()