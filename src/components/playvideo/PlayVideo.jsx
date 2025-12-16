import React, { useEffect, useState } from 'react'
import "./PlayVideo.css"
import video1 from "../../assets/video.mp4"
import like from "../../assets/like.png"
import dislike from "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"
import { API_KEY, value_convertor } from '../../data.js'
import moment from 'moment'
import { useParams } from 'react-router-dom'


function PlayVideo() {

    const {videoId} = useParams()

    const [apiData, setApiData] = useState(null)
    const [channelData, setChannelData] = useState(null)
    const [commentData, setCommentData] = useState([])

    const fetchVideoData = async () => {
        try {
            if (!API_KEY) {
                console.warn('Missing API key (VITE_API_KEY)')
                return
            }

            const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`

            const response = await fetch(videoDetails_url)
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            const data = await response.json()
            setApiData(data.items && data.items[0] ? data.items[0] : null)
        } catch (error) {
            console.error('Failed to fetch video details', error)
        }
    }

    const fetchOtherData = async () => {
        try {
            if (!API_KEY) {
                console.warn("Missing API key");
                return;
            }

            if (!apiData?.snippet?.channelId) {
                return;
            }

            const channelData_url =
                `https://youtube.googleapis.com/youtube/v3/channels?` +
                `part=snippet,contentDetails,statistics` +
                `&id=${apiData.snippet.channelId}` +
                `&key=${API_KEY}`;

            const response = await fetch(channelData_url);
            const data = await response.json();

            setChannelData(data.items?.[0] || null);

        } catch (error) {
            console.error("Failed to fetch channel details", error);
        }
    };

    const fetchCommentData = async () => {
        try {
            const commentData_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`

            const response = await fetch(commentData_url)
            const data = await response.json()

            setCommentData(data.items)
            
        } catch (error) {
            console.error("Failed to fetch comment details", error);
        }
    }


    useEffect(() => {
        if (!videoId) return
        fetchVideoData()
    }, [videoId])

    useEffect(() => {
        fetchOtherData()
        fetchCommentData()
    }, [apiData])

  return (
    <div className='play-video'>
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>
        <div className="play-video-info">
            <p>{apiData ? value_convertor(apiData.statistics.viewCount) : "16K"} Views &bull;   {apiData?.snippet?.publishedAt ? moment(apiData.snippet.publishedAt).fromNow() : "—"}
            </p>
            <div>
                <span><img src={like} alt="" />{apiData ? value_convertor(apiData.statistics.likeCount) : "13K"}</span>
                <span><img src={dislike} alt="" />1</span>
                <span><img src={share} alt="" />Share</span>
                <span><img src={save} alt="" />Save</span>
            </div>
        </div>
        <hr />
        <div className="publisher">
            <img src={channelData ? channelData.snippet.thumbnails.default.url : null} alt="" />
            <div>
                <p>{apiData?apiData.snippet.channelTitle:"Channel Name"}</p>
                <span>{channelData ? value_convertor(channelData.statistics.subscriberCount) : "12K"}</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className="vid-description">
            <p>{apiData ? apiData.snippet.description.slice(0, 250) : "Description Here"}</p>
            <p>Subscribe this channel to watch more such video</p>
            <hr />
            <h4>{apiData ? value_convertor(apiData.statistics.commentCount) : "123"}</h4>
            {commentData.map((item, index) => {
                return (
                    <div key={index} className="comment">
                        <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                        <div>
                            <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                            <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                            <div className="comment-action">
                                <img src={like} alt="" />
                                <span>{value_convertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                <img src={dislike} alt="" />
                            </div>
                        </div>
                    </div>
                )
            })}
            
        </div>
        
    </div>
  )
}

export default PlayVideo