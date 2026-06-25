const urls = [
  "http://192.168.3.81:1337/api/nuestros-docentes",
  "http://192.168.3.81:1337/api/docentes-paginas",
  "http://192.168.3.81:1337/api/docentes-niveles",
  "http://192.168.3.81:1337/api/profesores",
];
const token = "9183173a0bb70d33340e7a2c3cee1fa905f41dc0602cdf042150119744498bfa16bd700f18ce5c81fa613bc433894ef792fff0b362c6ced1ca8b1d3148a8ccde8d4cce27914eec8f776d7858d0d30defe5f3d61ad1d4c5262bfc3510412e46553ad5b7cfffc539a5599ca50d95812695902e90d039d93c43554a0d0a1caefe68";

Promise.all(urls.map(url => 
  fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    .then(res => res.json().then(data => ({ url, status: res.status, data })))
    .catch(err => ({ url, error: err.message }))
))
.then(results => console.log(JSON.stringify(results, null, 2)));
