import React from 'react'
import VideoCard from '../components/VideoCard'


const demoVideos = [
{ id: 'https://youtu.be/g7ZBEA1GXxo', title: '"एआई जिसने कभी कोई काम नहीं किया, वह दूसरों के अनुभव के आधार पर सबको नचा रहा है।" #AI #CHATGPT' },
{ id: 'https://youtu.be/Lm71VAlivFE', title: 'AI - The FuTure !!!  | I made the video by just typing and the Ai done that . Take a look 😉.' },
{ id: 'https://youtu.be/k6ybIWIYYgQ', title: 'छत (टैरेस) पर बंदरों की वजह से पानी की पाइप में टूट-फूट ,उस पाइप की स्वयं मरम्मत...' },
]


export default function Videos() {
return (
<section className="page container">
<h2>Latest Videos</h2>
<div className="videos-grid">
{demoVideos.map(v => (
<VideoCard key={v.id} videoId={v.id} title={v.title} />
))}
</div>
</section>
)
}