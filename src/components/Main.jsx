import { useState } from "react"

export default function Main() {
  const [memeContent, setMemeContent] = useState({
    topText : 'One does not simply',
    bottomText : 'walk into mordor',
    imageUrl : 'http://i.imgflip.com/1bij.jpg'
  })

  function handleChange(event) {
    const { value, name } = event.currentTarget;

    setMemeContent(prevMemeContent => ({
      ...prevMemeContent,
      [name] : `${value}`
      })
    )
  }

  return (
    <main>
      <div className="form">
          <label>Top Text
              <input
                  type="text"
                  placeholder="One does not simply"
                  name="topText"
                  onChange={handleChange}
                  value={memeContent.topText}
              />
          </label>

          <label>Bottom Text
              <input
                  type="text"
                  placeholder="Walk into Mordor"
                  name="bottomText"
                  onChange={handleChange}
                  value={memeContent.bottomText}
              />
          </label>
          <button>Get a new meme image</button>
      </div>
      <div className="meme">
          <img src={memeContent.imageUrl} />
          <span className="top">{memeContent.topText}</span>
          <span className="bottom">{memeContent.bottomText}</span>
      </div>
  </main>

  )
}