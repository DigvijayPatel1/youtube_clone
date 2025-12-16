import React, { useEffect, useState } from 'react'
import "./Feed.css"
import thumbnail1 from "../../assets/thumbnail1.png"
import { Link } from 'react-router-dom'
import { API_KEY,value_convertor } from '../../data.js'
import moment from 'moment'

function Feed({ category }) {

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!API_KEY) {
                    console.error('Missing API key (VITE_API_KEY)')
                    return
                }
                const video_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN${category ? `&videoCategoryId=${category}` : ''}&key=${API_KEY}`
                const response = await fetch(video_url)
                if (!response.ok) throw new Error(`HTTP ${response.status}`)
                const json = await response.json()
                setVideos(json.items || [])
            } catch (err) {
                console.error('Failed to fetch videos', err)
                setVideos([])
            }
        }

        fetchData()
    }, [category])

  if (!API_KEY) {
    return (
      <div className='feed'>
        <div className='missing-key'>Missing API key. Set VITE_API_KEY in .env.local and restart the dev server.</div>
      </div>
    )
  }

  return (
    <div className='feed'>
        {videos.map((item, index) => {
            const id = item?.id
            const videoId = typeof id === 'object' && id?.videoId ? id.videoId : id
            const snippet = item?.snippet || {}
            const thumbnail = (snippet.thumbnails && (snippet.thumbnails.medium?.url || snippet.thumbnails.default?.url)) || thumbnail1
            return (
                <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="card" key={videoId || index}>
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <h2>{item.snippet.title || 'Untitled video'}</h2>
                    <h3>{item.snippet.channelTitle || 'Unknown channel'}</h3>
                    <p>{value_convertor(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                </Link>
            )
        })}

    </div>
  )
}

export default Feed