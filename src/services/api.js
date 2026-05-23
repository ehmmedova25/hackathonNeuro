const API_BASE="http://10.140.161.111:8000";

export const getNews=async()=>{

const response=
await fetch(
`${API_BASE}/news?limit=20`
);

return await response.json();

};


export const searchNews=async(query)=>{

const response=
await fetch(
`${API_BASE}/search?query=${encodeURIComponent(query)}`
);

return await response.json();

};