import React, { useEffect, useState } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList';

const News = (categories) => {

    const[articles,setArticle]=useState([]);
    useEffect(()=>
    {
      let url=`https://newsapi.org/v2/top-headlines?country=us&categories=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;
      fetch(url)//js to request url
      .then(response => response.json())
      .then(data=> setArticle(data.articles))
      .then(err=> console.error("error in fetching:",err))
    },[categories])
  return (
    <div>
      <h3 className="text-center mt-3"> 
        Latest <Badge bg='dark'>News</Badge>
      </h3>
      {/*  map function to pass all my data in a array*/}
      {articles.map((news,index)=>
      {
         return <NewsList key={index}
         title={news.title}
         description={news.description}
         src={news.urlToImage}
         url={news.url}
         />
      }
      )
    }
    </div>
  ) 
}
export default News 
