const categoryContainer = document.getElementById("categories-container");
const newsContainer = document.getElementById("newsContainer");

const loadCategory = () => {
  const url = "https://news-api-fs.vercel.app/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      showCategory(data.categories);
    })
    .catch((err) => {
      console.log(err);
    });
};

const showCategory = (categories) => {
  categories.forEach((cat) => {
    categoryContainer.innerHTML += `
            <li id=${cat.id} class="border-b-4 border-white hover:border-b-4
             hover:border-red-600 cursor-pointer">${cat.title}
            </li>
        `;
  });

  //   Toggling features
  categoryContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("border-red-600");
      li.classList.add("border-white");
    });

    if (e.target.localName === "li") {
      e.target.classList.remove("border-white");
      e.target.classList.add("border-red-600");
    }
    {
      loadNewsByCategory(e.target.id);
    }
  });
};

const loadNewsByCategory = (id) => {
  fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data.articles);
      showNewsByCategory(data.articles);
    })
    .catch((err) => {
      console.log(err);
    });
};

const showNewsByCategory = (articles) => {
  newsContainer.innerHTML = "";
  articles.forEach((article) => {
    newsContainer.innerHTML += `
        <div class="h-full py-5 space-y-3 flex flex-col justify-center items-center">
               <figure>
                    <img class="w-64 h-36" src="${
                      article.image.srcset[5].url
                    }"/>
               </figure>
                <div class="space-y-5 text-justify px-2">
                    <h1 class="w-64 text-lg over font-bold hover:underline">${
                      article.title
                    }</h1>
                    <p class="text-gray-600">${
                      article.time ? article.time : "সময় দেওয়া হয়নি"
                    }</p>
                </div>
        </div>
    `;
  });
};

loadCategory();
loadNewsByCategory("main");

// const loadCategory = () => {
//   const url = "https://news-api-fs.vercel.app/api/categories";
//   fetch(url)
//     .then((res) => res.json())
//     .then((data) => displayCategory(data.categories))
//     .catch((err) => console.log(err));
// };

// const displayCategory = (categories) => {
//   const categoryContainer = document.getElementById("categories-container");

//   categories.forEach((category) => {
//     console.log(category);

//     const li = document.createElement("li");
//     li.innerHTML = `
//     <li class="border-b-4 border-white hover:border-b-4 hover:border-red-600 cursor-pointer">${category.title}</li>
//     `;

//     categoryContainer.appendChild(li);
//   });
// };
