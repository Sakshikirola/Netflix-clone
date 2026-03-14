const API_KEY = "301c2f30a867425aa35bf7f462650fa6"; 

const requests = {   

  trending:
    `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`, 

  topRated:
    `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,

  action:
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`,

  comedy:
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`,

  horror:
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27`,
};
 
export default requests; 