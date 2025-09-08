import React from 'react'


export default function VideoCard({ videoId, title }) {
return (
<div className="video-card">
<div className="iframe-wrap">
<iframe
title={title}
width="560"
height="315"
src={`https://www.youtube.com/embed/${videoId}`}
frameBorder="0"
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
allowFullScreen
/>
</div>
<h3>{title}</h3>
</div>
)
}