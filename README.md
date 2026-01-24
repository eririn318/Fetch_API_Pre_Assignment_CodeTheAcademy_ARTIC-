# Art Institute Gallery Project

This project is a small web application that uses the Art Institute of Chicago API to display artworks in a gallery.  
Users can browse artworks, view details, and save their favorite pieces.

# project/
│
├─ index.html # Gallery page
├─ art.html # Art detail page
├─ favorite.html # Favorite artworks page
├─ script.js # JavaScript for gallery page
├─ art.js # JavaScript for art detail page
├─ favorite.js # JavaScript for favorite page
└─ style.css # Styling

# Features

- Browse artworks from the Art Institute of Chicago API.
- Search artworks.
- Click an image to view detailed information.
- Save artworks to favorites using LocalStorage.
- View and delete favorite artworks.

# Pages

- **index.html**  
  Displays the gallery of artworks. Click an image to see details. Search artworks.
- **art.html**  
  Displays a single artwork with its image and information.
- **favorite.html**  
  Displays saved favorite artworks and allows deletion.

# API Documentation
https://api.artic.edu/docs/#introduction

# API reference

- **Search**
https://api.artic.edu/api/v1/artworks/search?q=${searchText}&fields=id,image_id,title,date_display,artist_title&page=${page}&limit=10
- **Pagination**
https://api.artic.edu/api/v1/artworks?page=${page}&limit=10
- **Artwork by id**
https://api.artic.edu/api/v1/artworks/${id}


# How to run
1. Open `index.html` in your browser.
2. Browse, click, and save artworks.

# Technologies
- HTML
- CSS
- JavaScript
- Fetch API
- LocalStorage

