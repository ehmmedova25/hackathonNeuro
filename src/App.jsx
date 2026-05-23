import { useEffect, useState } from "react";

import Header from "./components/Header.jsx";
import SearchInput from "./components/SearchInput.jsx";
import NewsCard from "./components/NewsCard.jsx";
import LoadingSkeleton from "./components/LoadingSkeleton.jsx";
import EmptyState from "./components/EmptyState.jsx";

import {
  getNews,
  searchNews
} from "./services/api";

export default function App() {

  const [query,setQuery]=useState("");
  const [status,setStatus]=useState("idle");
  const [results,setResults]=useState([]);
  const [lastQuery,setLastQuery]=useState("");



  useEffect(()=>{

    loadNews();

  },[]);



  async function loadNews(){

    try{

      setStatus(
        "loading"
      );

      const data=
      await getNews();

      const articles=
      Array.isArray(data)
      ? data
      : [];

      setResults(
        articles
      );

      setStatus(
        articles.length
        ? "success"
        : "empty"
      );

    }

    catch(error){

      console.log(
        "Load Error:",
        error
      );

      setStatus(
        "error"
      );

    }

  }



  async function runSearch(text){

    const q=
    (text||"").trim();

    if(!q) return;

    try{

      setStatus(
        "loading"
      );

      setLastQuery(
        q
      );

      const data=
      await searchNews(q);

      const articles=
      Array.isArray(data)
      ? data
      : [];

      setResults(
        articles
      );

      setStatus(
        articles.length
        ? "success"
        : "empty"
      );

    }

    catch(error){

      console.log(
        "Search Error:",
        error
      );

      setStatus(
        "error"
      );

    }

  }



  return(

<div
className="
min-h-screen
bg-[#F5F7FC]
"
>

<Header/>

<main
className="
max-w-7xl
mx-auto
px-6
py-10
"
>

<section
className="
text-center
mb-12
"
>

<h1
className="
text-4xl
md:text-5xl
font-bold
text-gray-900
mb-4
"
>

Search and explore thousands of news articles intelligently

</h1>

<p
className="
text-gray-500
"
>

AI-powered multilingual news assistant

</p>


<div
className="
mt-8
max-w-3xl
mx-auto
"
>

<SearchInput
value={query}
onChange={setQuery}
onSend={runSearch}
loading={
status==="loading"
}
/>

</div>

</section>



<section>

{

status==="loading"

?

<LoadingSkeleton
count={6}
/>

:

status==="error"

?

<EmptyState
variant="error"
/>

:

status==="empty"

?

<EmptyState
variant="empty"
query={lastQuery}
/>

:

<>

<div
className="
mb-5
text-sm
text-gray-500
"
>

{results.length}
results found

</div>


<div
className="
grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-3
gap-6
"
>

{

results.map(
(
article,
index
)=>(

<NewsCard
key={
article.id
||
index
}
article={
article
}
/>

))

}

</div>

</>

}

</section>

</main>

</div>

);

}