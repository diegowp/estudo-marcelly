const API_URL = 'http://www.omdbapi.com/?apikey=c2905330&';
const formSearch = document.getElementById('main-search');

/**
 *
 * @param {SubmitEvent} e
 */
async function Search(e) {
  e.preventDefault();

  const formData = new FormData(formSearch);
  const req = await fetch(`${API_URL}s=${formData.get('field-name')}`);

  if (!req.ok) {
    throw Error('Request fail! :: ', req.status);
  }

  const result = await req.json();
  MountResponse(result);
}

/**
 *
 * @param {{
 * response: boolean,
 * Search:
 *  {
 *    Poster: string,
 *    Title: string,
 *    Type: 'movie' | 'series' | 'episode',
 *    Year: string,
 *    imdbID: string,
 *  }[],
 * totalResults: string
 * }} result
 */
function MountResponse(result) {
  const listWrapper = document.querySelector('.results-list');
  const cardModel = document.querySelector('.card-model');

  const count = document.getElementById('results-count__total');
  count.innerText = result.totalResults;

  result.Search.forEach((item) => {
    const createItem = document.createElement('div');
    createItem.className = 'col';
    const cloneModel = cardModel.cloneNode(true);
    createItem.appendChild(cloneModel);

    const img = createItem.querySelector('#item-img');
    img.src = item.Poster;
    img.alt = item.Title;

    createItem.querySelector('#item-title').innerText = item.Title;
    createItem.querySelector('#item-content').innerText = item.Year;
    createItem.querySelector('#item-type').innerText = item.Type;
    createItem.querySelector('#btn-details').onclick = () =>
      GetDetails(item.imdbID);

    listWrapper.appendChild(createItem);
  });
}

/**
 * @param {string} id
 */
async function GetDetails(id) {
  const req = await fetch(`${API_URL}i=${id}`);

  if (!req.ok) {
    throw Error('Request fail! :: ', req.status);
  }

  const result = await req.json();
  MountModalDetails(result);
}

/**
 *
 * @param {{
 *  Title: string
 *  Year: string
 *  Rated: string
 *  Released: string
 *  Runtime: string
 *  Genre: string
 *  Director: string
 *  Writer: string
 *  Actors: string
 *  Plot: string
 *  Language: string
 *  Country: string
 *  Awards: string
 *  Poster: string
 *  Ratings: {
 *    Source: string
 *    Value: string
 *  }[]
 *  Metascore: string
 *  imdbRating: string
 *  imdbVotes: string
 *  imdbID: string
 *  Type: string
 *  DVD: string
 *  BoxOffice: string
 *  Production: string
 *  Website: string
 *  Response: string
 *}} result
 */
function MountModalDetails(result) {
  const modal = document.getElementById('modalDetails');

  const img = modal.querySelector('#modal-img');
  img.src = result.Poster;
  img.alt = result.Title;

  modal.querySelector('#modal-title').innerText = result.Title;
  modal.querySelector('#item-rating').innerText = result.imdbRating;
  modal.querySelector('#item-type').innerText = result.Type;
  modal.querySelector('#item-year').innerText = result.Year;
  modal.querySelector('#item-runtime').innerText = result.Runtime;
  modal.querySelector('#item-genre').innerText = result.Genre;
  modal.querySelector('#modal-content').innerText = `
    ${result.Director}
    ${result.Actors}

    ${result.Plot}
  `;
}

formSearch?.addEventListener('submit', Search);
