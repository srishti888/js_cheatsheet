// controllers → fetch logic

import fetch from "node-fetch"
import Weather from "../models/Weather.js"

export const getWeather = async (req, res) => {

    const city = req.query.city
    const apiKey = process.env.WEATHER_API_KEY

    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`

    const response = await fetch(url)
    const data = await response.json()

    const weatherRecord = new Weather({
        city: data.location.name,
        temperature: data.current.temp_c,
        condition: data.current.condition.text
    })

    await weatherRecord.save()

    // Save to MySQL
    await db.execute(
        "INSERT INTO weather (city, temperature, condition_text) VALUES (?, ?, ?)",
        [
            data.location.name,
            data.current.temp_c,
            data.current.condition.text
        ]
    )

    //Sending response to frontend
    res.json(data)

}