import { Calendar } from "lucide-react";

export default function NewsCard({ article }) {

const {
title,
content,
source,
date,
category
}=article;


return(

<div
className="
bg-white
rounded-[24px]
p-6
shadow-sm
border
border-gray-100
hover:shadow-xl
transition-all
duration-300
hover:-translate-y-1
">

<div
className="
flex
gap-2
flex-wrap
mb-4
">

<span
className="
px-3
py-1
rounded-full
bg-blue-100
text-blue-600
text-xs
">

{source}

</span>


<span
className="
px-3
py-1
rounded-full
bg-purple-100
text-purple-600
text-xs
">

{category}

</span>

</div>


<h2
className="
font-bold
text-xl
text-gray-900
mb-3
">

{title}

</h2>


<p
className="
text-gray-500
leading-relaxed
mb-5
">

{content}

</p>


<div
className="
flex
items-center
gap-2
text-sm
text-gray-400
">

<Calendar
size={16}
/>

{date}

</div>

</div>

)

}